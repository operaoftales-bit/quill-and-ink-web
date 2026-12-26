
import type { PoolClient } from "pg";

import { getDatabasePool } from "@/lib/db/pool";
import type { AuthSession } from "@/lib/auth/session";

type RedeemCodeResult =
    | {
          success: true;
          creatorServerEntries: number;
          redeemerServerEntries: number;
      }
    | {
          success: false;
          reason:
              | "NO_ACTIVE_GIVEAWAY"
              | "INVALID_CODE"
              | "ALREADY_REDEEMED"
              | "CODE_EXPIRED"
              | "NOT_REGISTERED"
              | "SELF_REDEMPTION"
              | "SAME_SERVER"
              | "REDEMPTION_FAILED";
      };

export async function redeemGiveawayCode(
    session: AuthSession,
    submittedCode: string
): Promise<RedeemCodeResult> {
    const code = submittedCode.trim().toUpperCase();

    if (!/^QI-[A-F0-9]{24}$/.test(code)) {
        return { success: false, reason: "INVALID_CODE" };
    }

    let client: PoolClient | undefined;

    try {
        client = await getDatabasePool().connect();
        await client.query("BEGIN");

        const campaign = await client.query<{ id: string }>(
            `SELECT "id"
             FROM "WebsiteGiveaway"
             WHERE "status" = 'ACTIVE'
               AND ("startsAt" IS NULL OR "startsAt" <= NOW())
               AND ("endsAt" IS NULL OR "endsAt" > NOW())
             ORDER BY "createdAt" DESC
             LIMIT 1`
        );

        const giveawayId = campaign.rows[0]?.id;

        if (!giveawayId) {
            await client.query("ROLLBACK");
            return { success: false, reason: "NO_ACTIVE_GIVEAWAY" };
        }

        const codeResult = await client.query<{
            id: string;
            creatorId: string;
            creatorServerId: string;
            redeemedAt: Date | null;
            expiresAt: Date | null;
        }>(
            `SELECT
                c."id",
                c."creatorId",
                c."creatorServerId",
                c."redeemedAt",
                c."expiresAt"
             FROM "WebsiteGiveawayRedeemCode" c
             JOIN "WebsiteGiveawayRepresentative" creator
               ON creator."id" = c."creatorId"
              AND creator."serverId" = c."creatorServerId"
              AND creator."giveawayId" = c."giveawayId"
             WHERE c."giveawayId" = $1
               AND c."code" = $2
             FOR UPDATE OF c`,
            [giveawayId, code]
        );

        const redeemCode = codeResult.rows[0];

        if (!redeemCode) {
            await client.query("ROLLBACK");
            return { success: false, reason: "INVALID_CODE" };
        }

        if (redeemCode.redeemedAt) {
            await client.query("ROLLBACK");
            return { success: false, reason: "ALREADY_REDEEMED" };
        }

        if (
            redeemCode.expiresAt &&
            redeemCode.expiresAt.getTime() <= Date.now()
        ) {
            await client.query("ROLLBACK");
            return { success: false, reason: "CODE_EXPIRED" };
        }

        const redeemerResult = await client.query<{
            id: string;
            serverId: string;
        }>(
            `SELECT "id", "serverId"
             FROM "WebsiteGiveawayRepresentative"
             WHERE "giveawayId" = $1
               AND "discordUserId" = $2
             FOR UPDATE`,
            [giveawayId, session.userId]
        );

        const redeemer = redeemerResult.rows[0];

        if (!redeemer) {
            await client.query("ROLLBACK");
            return { success: false, reason: "NOT_REGISTERED" };
        }

        if (redeemer.id === redeemCode.creatorId) {
            await client.query("ROLLBACK");
            return { success: false, reason: "SELF_REDEMPTION" };
        }

        if (redeemer.serverId === redeemCode.creatorServerId) {
            await client.query("ROLLBACK");
            return { success: false, reason: "SAME_SERVER" };
        }

        const serverIds = [
            redeemCode.creatorServerId,
            redeemer.serverId,
        ].sort();

        const lockedServers = await client.query<{ id: string }>(
            `SELECT "id"
             FROM "WebsiteGiveawayServer"
             WHERE "giveawayId" = $1
               AND "id" = ANY($2::text[])
             ORDER BY "id"
             FOR UPDATE`,
            [giveawayId, serverIds]
        );

        if (lockedServers.rowCount !== 2) {
            throw new Error("Both giveaway servers must exist.");
        }

        const bonuses = await client.query(
            `INSERT INTO "WebsiteGiveawayBonus"
                ("id", "giveawayId", "serverId", "representativeId",
                 "type", "sourceId", "entries")
             VALUES
                (gen_random_uuid()::text, $1, $2, $3, 'REDEEM_CODE', $4, 1),
                (gen_random_uuid()::text, $1, $5, $6, 'REDEEM_CODE', $4, 1)
             ON CONFLICT ("giveawayId", "type", "sourceId", "serverId")
             DO NOTHING
             RETURNING "id"`,
            [
                giveawayId,
                redeemCode.creatorServerId,
                redeemCode.creatorId,
                redeemCode.id,
                redeemer.serverId,
                redeemer.id,
            ]
        );

        if (bonuses.rowCount !== 2) {
            throw new Error("The two redemption bonuses could not be recorded.");
        }

        const updatedServers = await client.query<{
            id: string;
            totalEntries: number;
        }>(
            `UPDATE "WebsiteGiveawayServer"
             SET "totalEntries" = "totalEntries" + 1
             WHERE "giveawayId" = $1
               AND "id" = ANY($2::text[])
             RETURNING "id", "totalEntries"`,
            [giveawayId, serverIds]
        );

        if (updatedServers.rowCount !== 2) {
            throw new Error("Both server entry totals could not be updated.");
        }

        await client.query(
            `UPDATE "WebsiteGiveawayRedeemCode"
             SET "redeemerId" = $1,
                 "redeemerServerId" = $2,
                 "redeemedAt" = NOW()
             WHERE "id" = $3 AND "redeemedAt" IS NULL`,
            [redeemer.id, redeemer.serverId, redeemCode.id]
        );

        const totals = new Map(
            updatedServers.rows.map((server) => [
                server.id,
                server.totalEntries,
            ])
        );

        await client.query("COMMIT");

        return {
            success: true,
            creatorServerEntries: totals.get(redeemCode.creatorServerId)!,
            redeemerServerEntries: totals.get(redeemer.serverId)!,
        };
    } catch (error) {
        if (client) {
            await client.query("ROLLBACK").catch(() => undefined);
        }

        console.error(
            "[giveaway] Code redemption failed:",
            error instanceof Error ? error.message : "Unknown database error"
        );

        return { success: false, reason: "REDEMPTION_FAILED" };
    } finally {
        client?.release();
    }
}
