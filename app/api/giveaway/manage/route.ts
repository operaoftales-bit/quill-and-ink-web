
import { randomInt } from "node:crypto";
import { NextResponse } from "next/server";

import { getSession } from "@/lib/auth/session";
import { getDatabasePool } from "@/lib/db/pool";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Action = "create" | "activate" | "end" | "draw";

async function authorizeOwner() {
    const session = await getSession();

    if (!session) {
        return { error: "Authentication required.", status: 401 };
    }

    const pool = getDatabasePool();
    const result = await pool.query(
        `SELECT EXISTS (
            SELECT 1 FROM public."GlobalOwner"
            WHERE "discordUserId" = $1
        ) AS "isGlobalOwner"`,
        [session.userId]
    );

    if (result.rows[0]?.isGlobalOwner !== true) {
        return { error: "Global Owner access required.", status: 403 };
    }

    return { pool, userId: session.userId };
}

export async function GET(): Promise<NextResponse> {
    try {
        const auth = await authorizeOwner();

        if ("error" in auth) {
            return NextResponse.json(
                { error: auth.error },
                { status: auth.status }
            );
        }

        await auth.pool.query(
            `UPDATE public."WebsiteGiveaway"
             SET "status" = 'ENDED', "updatedAt" = NOW()
             WHERE "status" = 'ACTIVE'
               AND "endsAt" IS NOT NULL
               AND "endsAt" <= NOW()`
        );

        const result = await auth.pool.query(`
            SELECT
                "id", "name", "description", "prize", "status",
                "startsAt", "endsAt", "createdAt",
                "winnerServerId", "winnerGuildId",
                "winnerGuildName", "winnerEntries",
                "winnerDrawnAt", "winnerDrawnBy"
            FROM public."WebsiteGiveaway"
            ORDER BY "createdAt" DESC
        `);

        return NextResponse.json(
            { giveaways: result.rows },
            { headers: { "Cache-Control": "no-store" } }
        );
    } catch (error) {
        console.error("[Giveaway Manager] Load failed:", error);

        return NextResponse.json(
            { error: "Unable to load giveaway campaigns." },
            { status: 500 }
        );
    }
}

export async function POST(request: Request): Promise<NextResponse> {
    const origin = request.headers.get("origin");

    if (!origin || origin !== new URL(request.url).origin) {
        return NextResponse.json(
            { error: "Invalid request origin." },
            { status: 403 }
        );
    }

    if (!request.headers.get("content-type")?.includes("application/json")) {
        return NextResponse.json(
            { error: "JSON content type required." },
            { status: 415 }
        );
    }

    const auth = await authorizeOwner().catch(() => ({
        error: "Unable to verify authorization.",
        status: 500,
    }));

    if ("error" in auth) {
        return NextResponse.json(
            { error: auth.error },
            { status: auth.status }
        );
    }

    const body = await request.json().catch(() => null);

    if (!body || typeof body !== "object" || Array.isArray(body)) {
        return NextResponse.json(
            { error: "Invalid request body." },
            { status: 400 }
        );
    }

    const action = body.action as Action;

    if (!["create", "activate", "end", "draw"].includes(action)) {
        return NextResponse.json(
            { error: "Invalid campaign action." },
            { status: 400 }
        );
    }

    const client = await auth.pool.connect();

    try {
        await client.query("BEGIN");

        if (action === "create") {
            const name =
                typeof body.name === "string" ? body.name.trim() : "";
            const description =
                typeof body.description === "string"
                    ? body.description.trim()
                    : "";
            const prize =
                typeof body.prize === "string" ? body.prize.trim() : "";

            if (
                !name ||
                name.length > 100 ||
                !prize ||
                prize.length > 200 ||
                description.length > 1000
            ) {
                await client.query("ROLLBACK");

                return NextResponse.json(
                    { error: "Check the campaign name, description, and prize." },
                    { status: 400 }
                );
            }

            await client.query(
                `INSERT INTO public."WebsiteGiveaway"
                    ("id", "name", "description", "prize", "status", "updatedAt")
                 VALUES (gen_random_uuid()::text, $1, $2, $3, 'DRAFT', NOW())`,
                [name, description || null, prize]
            );

            await client.query("COMMIT");

            return NextResponse.json({
                success: true,
                message: "Draft campaign created.",
            });
        }

        const giveawayId =
            typeof body.giveawayId === "string" ? body.giveawayId : "";

        if (!giveawayId || giveawayId.length > 100) {
            await client.query("ROLLBACK");

            return NextResponse.json(
                { error: "A valid campaign ID is required." },
                { status: 400 }
            );
        }

        if (action === "activate") {
            const duration = Number(body.durationDays);

            if (!Number.isInteger(duration) || duration < 1 || duration > 90) {
                await client.query("ROLLBACK");

                return NextResponse.json(
                    { error: "Duration must be between 1 and 90 days." },
                    { status: 400 }
                );
            }

            await client.query("SELECT pg_advisory_xact_lock(72419031)");

            await client.query(
                `UPDATE public."WebsiteGiveaway"
                 SET "status" = 'ENDED', "updatedAt" = NOW()
                 WHERE "status" = 'ACTIVE'
                   AND "endsAt" IS NOT NULL
                   AND "endsAt" <= NOW()`
            );

            const active = await client.query(`
                SELECT "id"
                FROM public."WebsiteGiveaway"
                WHERE "status" = 'ACTIVE'
                LIMIT 1
            `);

            if (active.rowCount) {
                await client.query("ROLLBACK");

                return NextResponse.json(
                    { error: "Another giveaway is already active. End it first." },
                    { status: 409 }
                );
            }

            const result = await client.query(
                `UPDATE public."WebsiteGiveaway"
                 SET "status" = 'ACTIVE',
                     "startsAt" = NOW(),
                     "endsAt" = NOW() + ($2 * INTERVAL '1 day'),
                     "updatedAt" = NOW()
                 WHERE "id" = $1 AND "status" = 'DRAFT'
                 RETURNING "id"`,
                [giveawayId, duration]
            );

            if (!result.rowCount) {
                await client.query("ROLLBACK");

                return NextResponse.json(
                    { error: "Draft campaign not found or already started." },
                    { status: 404 }
                );
            }
        } else if (action === "end") {
            const result = await client.query(
                `UPDATE public."WebsiteGiveaway"
                 SET "status" = 'ENDED', "updatedAt" = NOW()
                 WHERE "id" = $1 AND "status" = 'ACTIVE'
                 RETURNING "id"`,
                [giveawayId]
            );

            if (!result.rowCount) {
                await client.query("ROLLBACK");

                return NextResponse.json(
                    { error: "Active campaign not found." },
                    { status: 404 }
                );
            }
        } else {
            const campaign = await client.query<{
                status: string;
                winnerDrawnAt: Date | null;
            }>(
                `SELECT "status", "winnerDrawnAt"
                 FROM public."WebsiteGiveaway"
                 WHERE "id" = $1
                 FOR UPDATE`,
                [giveawayId]
            );

            const current = campaign.rows[0];

            if (!current) {
                await client.query("ROLLBACK");

                return NextResponse.json(
                    { error: "Giveaway campaign not found." },
                    { status: 404 }
                );
            }

            if (current.status !== "ENDED") {
                await client.query("ROLLBACK");

                return NextResponse.json(
                    { error: "The giveaway must end before drawing a winner." },
                    { status: 409 }
                );
            }

            if (current.winnerDrawnAt) {
                await client.query("ROLLBACK");

                return NextResponse.json(
                    { error: "A winner has already been drawn for this giveaway." },
                    { status: 409 }
                );
            }

            const servers = await client.query<{
                id: string;
                guildId: string;
                guildName: string;
                totalEntries: number;
            }>(
                `SELECT "id", "guildId", "guildName", "totalEntries"
                 FROM public."WebsiteGiveawayServer"
                 WHERE "giveawayId" = $1 AND "totalEntries" > 0
                 ORDER BY "id"`,
                [giveawayId]
            );

            const totalEntries = servers.rows.reduce(
                (sum, server) => sum + Number(server.totalEntries),
                0
            );

            if (
                !Number.isSafeInteger(totalEntries) ||
                totalEntries <= 0 ||
                totalEntries > 2 ** 48 - 1
            ) {
                await client.query("ROLLBACK");

                return NextResponse.json(
                    { error: "There are no eligible entries to draw from." },
                    { status: 400 }
                );
            }

            let winningTicket = randomInt(totalEntries);
            let winner = servers.rows[0];

            for (const server of servers.rows) {
                winningTicket -= Number(server.totalEntries);

                if (winningTicket < 0) {
                    winner = server;
                    break;
                }
            }

            await client.query(
                `UPDATE public."WebsiteGiveaway"
                 SET "winnerServerId" = $2,
                     "winnerGuildId" = $3,
                     "winnerGuildName" = $4,
                     "winnerEntries" = $5,
                     "winnerDrawnAt" = NOW(),
                     "winnerDrawnBy" = $6,
                     "updatedAt" = NOW()
                 WHERE "id" = $1 AND "winnerDrawnAt" IS NULL`,
                [
                    giveawayId,
                    winner.id,
                    winner.guildId,
                    winner.guildName,
                    winner.totalEntries,
                    auth.userId,
                ]
            );

            await client.query("COMMIT");

            return NextResponse.json({
                success: true,
                message: "Winner drawn successfully.",
                winner: {
                    guildId: winner.guildId,
                    guildName: winner.guildName,
                    entries: winner.totalEntries,
                },
            });
        }

        await client.query("COMMIT");

        return NextResponse.json({
            success: true,
            message:
                action === "activate"
                    ? "Giveaway activated."
                    : "Giveaway ended.",
        });
    } catch (error) {
        await client.query("ROLLBACK").catch(() => undefined);

        console.error("[Giveaway Manager] Action failed:", error);

        return NextResponse.json(
            { error: "Unable to complete the campaign action." },
            { status: 500 }
        );
    } finally {
        client.release();
    }
}
