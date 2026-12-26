
import { randomBytes } from "node:crypto";
import type { PoolClient } from "pg";

import { getDatabasePool } from "@/lib/db/pool";
import type { AuthSession } from "@/lib/auth/session";

type GenerateCodeResult =
    | { success: true; code: string; createdAt: Date }
    | {
          success: false;
          reason:
              | "NO_ACTIVE_GIVEAWAY"
              | "NOT_REGISTERED"
              | "COOLDOWN";
          retryAt?: Date;
      }
    | { success: false; reason: "GENERATION_FAILED" };

export async function generateGiveawayRedeemCode(
    session: AuthSession
): Promise<GenerateCodeResult> {
    let client: PoolClient | undefined;

    try {
        client = await getDatabasePool().connect();
        await client.query("BEGIN");

        const campaign = await client.query<{ id: string }>(
            `SELECT "id" FROM "WebsiteGiveaway"
             WHERE "status" = 'ACTIVE'
               AND ("startsAt" IS NULL OR "startsAt" <= NOW())
               AND ("endsAt" IS NULL OR "endsAt" > NOW())
             ORDER BY "createdAt" DESC LIMIT 1`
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
             WHERE "giveawayId" = $1 AND "discordUserId" = $2
             FOR UPDATE`,
            [giveawayId, session.userId]
        );

        const member = representative.rows[0];

        if (!member) {
            await client.query("ROLLBACK");
            return { success: false, reason: "NOT_REGISTERED" };
        }

        const recentCode = await client.query<{ retryAt: Date }>(
            `SELECT "createdAt" + INTERVAL '5 hours' AS "retryAt"
             FROM "WebsiteGiveawayRedeemCode"
             WHERE "giveawayId" = $1 AND "creatorId" = $2
               AND "createdAt" > NOW() - INTERVAL '5 hours'
             ORDER BY "createdAt" DESC LIMIT 1`,
            [giveawayId, member.id]
        );

        if (recentCode.rows[0]) {
            await client.query("ROLLBACK");
            return {
                success: false,
                reason: "COOLDOWN",
                retryAt: recentCode.rows[0].retryAt,
            };
        }

        const code = `QI-${randomBytes(12).toString("hex").toUpperCase()}`;

        const inserted = await client.query<{ createdAt: Date }>(
            `INSERT INTO "WebsiteGiveawayRedeemCode"
                ("id", "giveawayId", "creatorId", "creatorServerId", "code")
             VALUES (gen_random_uuid()::text, $1, $2, $3, $4)
             RETURNING "createdAt"`,
            [giveawayId, member.id, member.serverId, code]
        );

        await client.query("COMMIT");

        return {
            success: true,
            code,
            createdAt: inserted.rows[0].createdAt,
        };
    } catch (error) {
        if (client) {
            await client.query("ROLLBACK").catch(() => undefined);
        }

        console.error(
            "[giveaway] Redeem code generation failed:",
            error instanceof Error ? error.message : "Unknown database error"
        );

        return { success: false, reason: "GENERATION_FAILED" };
    } finally {
        client?.release();
    }
}
