
import { getDatabasePool } from "@/lib/db/pool";

export interface GiveawayDashboard {
    giveaway: {
        id: string;
        name: string;
        prize: string;
        endsAt: Date | null;
    };
    server: {
        id: string;
        guildId: string;
        guildName: string;
        guildIcon: string | null;
        totalEntries: number;
    };
    representative: {
        id: string;
        discordUserId: string;
        username: string;
        avatar: string | null;
        baseEntries: number;
        joinedAt: Date;
    };
    representatives: {
        discordUserId: string;
        username: string;
        avatar: string | null;
        baseEntries: number;
    }[];
}

export async function getGiveawayDashboard(
    discordUserId: string
): Promise<GiveawayDashboard | null> {
    try {
        const pool = getDatabasePool();

        const result = await pool.query<{
            giveawayId: string;
            giveawayName: string;
            prize: string;
            endsAt: Date | null;
            serverId: string;
            guildId: string;
            guildName: string;
            guildIcon: string | null;
            totalEntries: number;
            representativeId: string;
            discordUserId: string;
            username: string;
            avatar: string | null;
            baseEntries: number;
            joinedAt: Date;
        }>(
            `SELECT
                g."id" AS "giveawayId",
                g."name" AS "giveawayName",
                g."prize",
                g."endsAt",
                s."id" AS "serverId",
                s."guildId",
                s."guildName",
                s."guildIcon",
                s."totalEntries",
                r."id" AS "representativeId",
                r."discordUserId",
                r."username",
                r."avatar",
                r."baseEntries",
                r."joinedAt"
             FROM "WebsiteGiveawayRepresentative" r
             JOIN "WebsiteGiveawayServer" s
               ON s."id" = r."serverId"
             JOIN "WebsiteGiveaway" g
               ON g."id" = r."giveawayId"
             WHERE r."discordUserId" = $1
               AND g."status" = 'ACTIVE'
               AND (g."startsAt" IS NULL OR g."startsAt" <= NOW())
               AND (g."endsAt" IS NULL OR g."endsAt" > NOW())
             ORDER BY g."createdAt" DESC
             LIMIT 1`,
            [discordUserId]
        );

        const row = result.rows[0];

        if (!row) return null;

        const members = await pool.query<{
            discordUserId: string;
            username: string;
            avatar: string | null;
            baseEntries: number;
        }>(
            `SELECT
                "discordUserId",
                "username",
                "avatar",
                "baseEntries"
             FROM "WebsiteGiveawayRepresentative"
             WHERE "giveawayId" = $1 AND "serverId" = $2
             ORDER BY "joinedAt" ASC`,
            [row.giveawayId, row.serverId]
        );

        return {
            giveaway: {
                id: row.giveawayId,
                name: row.giveawayName,
                prize: row.prize,
                endsAt: row.endsAt,
            },
            server: {
                id: row.serverId,
                guildId: row.guildId,
                guildName: row.guildName,
                guildIcon: row.guildIcon,
                totalEntries: row.totalEntries,
            },
            representative: {
                id: row.representativeId,
                discordUserId: row.discordUserId,
                username: row.username,
                avatar: row.avatar,
                baseEntries: row.baseEntries,
                joinedAt: row.joinedAt,
            },
            representatives: members.rows,
        };
    } catch (error) {
        console.error(
            "[giveaway] Dashboard query failed:",
            error instanceof Error ? error.message : "Unknown database error"
        );

        throw new Error("Unable to retrieve your giveaway dashboard.");
    }
}
