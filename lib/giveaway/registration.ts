
import type { AuthSession } from "@/lib/auth/session";
import { getDatabasePool } from "@/lib/db/pool";

const BASE_ENTRIES = 2;
const MAX_REPRESENTATIVES = 3;

type RegistrationResult =
    | {
          success: true;
          serverId: string;
          representativeId: string;
          totalEntries: number;
      }
    | {
          success: false;
          reason:
              | "INELIGIBLE_SERVER"
              | "NO_ACTIVE_GIVEAWAY"
              | "ALREADY_REGISTERED"
              | "SERVER_FULL"
              | "REGISTRATION_FAILED";
      };

export async function registerGiveawayRepresentative(
    session: AuthSession,
    guildId: string
): Promise<RegistrationResult> {
    const guild = session.communityGuilds?.find(
        (item) => item.id === guildId
    );

    if (!guild) {
        return { success: false, reason: "INELIGIBLE_SERVER" };
    }

    const pool = getDatabasePool();
    const client = await pool.connect();

    try {
        await client.query("BEGIN");

        const campaign = await client.query<{ id: string }>(
            `SELECT "id"
             FROM "WebsiteGiveaway"
             WHERE "status" = 'ACTIVE'
               AND ("startsAt" IS NULL OR "startsAt" <= NOW())
               AND ("endsAt" IS NULL OR "endsAt" > NOW())
             ORDER BY "createdAt" DESC
             LIMIT 1
             FOR SHARE`
        );

        const giveawayId = campaign.rows[0]?.id;

        if (!giveawayId) {
            await client.query("ROLLBACK");
            return { success: false, reason: "NO_ACTIVE_GIVEAWAY" };
        }

        const existing = await client.query(
            `SELECT "id"
             FROM "WebsiteGiveawayRepresentative"
             WHERE "giveawayId" = $1 AND "discordUserId" = $2`,
            [giveawayId, session.userId]
        );

        if (existing.rowCount) {
            await client.query("ROLLBACK");
            return { success: false, reason: "ALREADY_REGISTERED" };
        }

        await client.query(
            `INSERT INTO "WebsiteGiveawayServer"
                ("id", "giveawayId", "guildId", "guildName", "guildIcon")
             VALUES (gen_random_uuid()::text, $1, $2, $3, $4)
             ON CONFLICT ("giveawayId", "guildId") DO NOTHING`,
            [giveawayId, guild.id, guild.name, guild.icon ?? null]
        );

        const server = await client.query<{ id: string }>(
            `SELECT "id"
             FROM "WebsiteGiveawayServer"
             WHERE "giveawayId" = $1 AND "guildId" = $2
             FOR UPDATE`,
            [giveawayId, guildId]
        );

        const serverId = server.rows[0]?.id;

        if (!serverId) {
            throw new Error("Could not create or retrieve giveaway server.");
        }

        const count = await client.query<{ count: number }>(
            `SELECT COUNT(*)::int AS "count"
             FROM "WebsiteGiveawayRepresentative"
             WHERE "giveawayId" = $1 AND "serverId" = $2`,
            [giveawayId, serverId]
        );

        if (count.rows[0].count >= MAX_REPRESENTATIVES) {
            await client.query("ROLLBACK");
            return { success: false, reason: "SERVER_FULL" };
        }

        const representative = await client.query<{ id: string }>(
            `INSERT INTO "WebsiteGiveawayRepresentative"
                ("id", "giveawayId", "serverId", "discordUserId",
                 "username", "avatar", "baseEntries")
             VALUES (gen_random_uuid()::text, $1, $2, $3, $4, $5, $6)
             RETURNING "id"`,
            [
                giveawayId,
                serverId,
                session.userId,
                session.username,
                session.avatar,
                BASE_ENTRIES,
            ]
        );

        await client.query(
            `UPDATE "WebsiteGiveawayServer"
             SET "totalEntries" = "totalEntries" + $1
             WHERE "id" = $2`,
            [BASE_ENTRIES, serverId]
        );

        const total = await client.query<{ totalEntries: number }>(
            `SELECT "totalEntries"
             FROM "WebsiteGiveawayServer"
             WHERE "id" = $1`,
            [serverId]
        );

        await client.query("COMMIT");

        return {
            success: true,
            serverId,
            representativeId: representative.rows[0].id,
            totalEntries: total.rows[0].totalEntries,
        };
    } catch (error) {
        await client.query("ROLLBACK").catch(() => undefined);

        if (
            typeof error === "object" &&
            error !== null &&
            "code" in error &&
            error.code === "23505"
        ) {
            return { success: false, reason: "ALREADY_REGISTERED" };
        }

        console.error(
            "[giveaway] Registration failed:",
            error instanceof Error ? error.message : "Unknown error"
        );

        return { success: false, reason: "REGISTRATION_FAILED" };
    } finally {
        client.release();
    }
}
