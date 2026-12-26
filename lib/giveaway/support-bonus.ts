
import type { AuthSession } from "@/lib/auth/session";
import { getDatabasePool } from "@/lib/db/pool";

type SupportBonusResult =
    | { success: true; totalEntries: number }
    | {
          success: false;
          reason:
              | "NOT_A_MEMBER"
              | "NO_ACTIVE_GIVEAWAY"
              | "NOT_REGISTERED"
              | "ALREADY_CLAIMED"
              | "CLAIM_FAILED";
      };

export async function claimSupportServerBonus(
    session: AuthSession
): Promise<SupportBonusResult> {
    if (session.supportServerMember !== true) {
        return { success: false, reason: "NOT_A_MEMBER" };
    }

    let client;

    try {
        const pool = getDatabasePool();
        client = await pool.connect();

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

        const representative = await client.query<{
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

        const member = representative.rows[0];

        if (!member) {
            await client.query("ROLLBACK");
            return { success: false, reason: "NOT_REGISTERED" };
        }

        const bonus = await client.query<{ id: string }>(
            `INSERT INTO "WebsiteGiveawayBonus"
                ("id", "giveawayId", "serverId", "representativeId",
                 "type", "sourceId", "entries")
             VALUES (
                gen_random_uuid()::text, $1, $2, $3,
                'SUPPORT_SERVER', $3, 1
             )
             ON CONFLICT ("giveawayId", "type", "sourceId", "serverId")
             DO NOTHING
             RETURNING "id"`,
            [giveawayId, member.serverId, member.id]
        );

        if (bonus.rowCount === 0) {
            await client.query("ROLLBACK");
            return { success: false, reason: "ALREADY_CLAIMED" };
        }

        const updated = await client.query<{ totalEntries: number }>(
            `UPDATE "WebsiteGiveawayServer"
             SET "totalEntries" = "totalEntries" + 1
             WHERE "id" = $1 AND "giveawayId" = $2
             RETURNING "totalEntries"`,
            [member.serverId, giveawayId]
        );

        if (!updated.rows[0]) {
            throw new Error("Giveaway server could not be updated.");
        }

        await client.query("COMMIT");

        return {
            success: true,
            totalEntries: updated.rows[0].totalEntries,
        };
    } catch (error) {
        if (client) {
            await client.query("ROLLBACK").catch(() => undefined);
        }

        console.error(
            "[giveaway] Support bonus claim failed:",
            error instanceof Error ? error.message : "Unknown database error"
        );

        return { success: false, reason: "CLAIM_FAILED" };
    } finally {
        client?.release();
    }
}
