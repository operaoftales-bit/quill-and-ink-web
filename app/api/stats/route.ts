
import { NextResponse } from "next/server";
import { Pool } from "pg";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

export const runtime = "nodejs";
export const revalidate = 300;

const globalForStats = globalThis as typeof globalThis & {
    statsPool?: Pool;
};

function getPool(): Pool {
    const databaseUrl = process.env.DATABASE_URL;

    if (!databaseUrl) {
        throw new Error("DATABASE_URL is not configured.");
    }

    if (!globalForStats.statsPool) {
        const caPath = resolve(
            process.cwd(),
            "certs",
            "ca.pem"
        );

        const ca = readFileSync(caPath, "utf8");

        // Use the downloaded CA explicitly instead of relying
        // on the SSL settings embedded in the connection URL.
        const connectionUrl = new URL(databaseUrl);

        connectionUrl.searchParams.delete("sslmode");
        connectionUrl.searchParams.delete("sslrootcert");

        globalForStats.statsPool = new Pool({
            connectionString: connectionUrl.toString(),
            ssl: {
                ca,
                rejectUnauthorized: true,
            },
            max: 2,
            connectionTimeoutMillis: 5000,
            idleTimeoutMillis: 10000,
        });
    }

    return globalForStats.statsPool;
}

export async function GET() {
    try {
        const pool = getPool();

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
                stats: result.rows[0] ?? null,
            },
            {
                headers: {
                    "Cache-Control":
                        "public, max-age=60, s-maxage=300, stale-while-revalidate=600",
                },
            }
        );
    } catch (error) {
        console.error(
            "[Stats API] Failed to fetch statistics:",
            error
        );

        return NextResponse.json(
            {
                error: "Statistics are temporarily unavailable.",
            },
            { status: 503 }
        );
    }
}
