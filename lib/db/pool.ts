
import { Pool } from "pg";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const globalForDatabase = globalThis as typeof globalThis & {
    communityPool?: Pool;
};

export function getDatabasePool(): Pool {
    const isProduction = process.env.NODE_ENV === "production";

    const databaseUrl = isProduction
        ? process.env.DATABASE_URL
        : process.env.LOCAL_DATABASE_URL;

    if (!databaseUrl) {
        throw new Error(
            isProduction
                ? "DATABASE_URL is not configured."
                : "LOCAL_DATABASE_URL is not configured."
        );
    }

    if (!globalForDatabase.communityPool) {
        if (isProduction) {
            const caPath = resolve(
                process.cwd(),
                "certs",
                "ca.pem"
            );

            const ca = readFileSync(caPath, "utf8");
            const connectionUrl = new URL(databaseUrl);

            connectionUrl.searchParams.delete("sslmode");
            connectionUrl.searchParams.delete("sslrootcert");

            globalForDatabase.communityPool = new Pool({
                connectionString: connectionUrl.toString(),
                ssl: {
                    ca,
                    rejectUnauthorized: true
                },
                max: 2,
                connectionTimeoutMillis: 5000,
                idleTimeoutMillis: 10000
            });
        } else {
            globalForDatabase.communityPool = new Pool({
                connectionString: databaseUrl,
                ssl: false,
                max: 2,
                connectionTimeoutMillis: 5000,
                idleTimeoutMillis: 10000
            });
        }
    }

    return globalForDatabase.communityPool;
}
