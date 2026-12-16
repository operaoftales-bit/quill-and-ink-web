
import { NextResponse } from "next/server";
import { getDatabasePool } from "@/lib/db/pool";

export const runtime = "nodejs";
export const revalidate = 300;

export async function GET() {
    try {
        const pool = getDatabasePool();

        const result = await pool.query(`
            SELECT
                "serverCount",
                "totalMembers",
                "uptimeSeconds",
                ("recordedAt" AT TIME ZONE 'UTC') AS "recordedAt"
            FROM public."SiteStatsSnapshot"
            ORDER BY "recordedAt" DESC
            LIMIT 1
        `);

        return NextResponse.json(
            {
                stats: result.rows[0] ?? null
            },
            {
                headers: {
                    "Cache-Control":
                        "public, max-age=60, s-maxage=300, stale-while-revalidate=600"
                }
            }
        );
    } catch (error) {
        console.error(
            "[Stats API] Failed to fetch statistics:",
            error
        );

        return NextResponse.json(
            {
                error: "Statistics are temporarily unavailable."
            },
            { status: 503 }
        );
    }
}
