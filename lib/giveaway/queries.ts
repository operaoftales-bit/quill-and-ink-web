
import { getDatabasePool } from "@/lib/db/pool";

export interface GiveawayCampaign {
    id: string;
    name: string;
    description: string | null;
    prize: string;
    status: "DRAFT" | "ACTIVE" | "ENDED" | "CANCELLED";
    startsAt: Date | null;
    endsAt: Date | null;
    createdAt: Date;
    updatedAt: Date;
}

export async function getActiveGiveaway(): Promise<GiveawayCampaign | null> {
    try {
        const pool = getDatabasePool();

        const result = await pool.query<GiveawayCampaign>(`
            SELECT
                "id",
                "name",
                "description",
                "prize",
                "status",
                "startsAt",
                "endsAt",
                "createdAt",
                "updatedAt"
            FROM "WebsiteGiveaway"
            WHERE "status" = 'ACTIVE'
              AND ("startsAt" IS NULL OR "startsAt" <= NOW())
              AND ("endsAt" IS NULL OR "endsAt" > NOW())
            ORDER BY "createdAt" DESC
            LIMIT 1
        `);

        return result.rows[0] ?? null;
    } catch (error) {
        console.error(
            "[giveaway] Failed to retrieve active campaign:",
            error instanceof Error ? error.message : "Unknown database error"
        );

        throw new Error("Unable to retrieve the active giveaway.");
    }
}
