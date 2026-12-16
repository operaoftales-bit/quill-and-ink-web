
import { randomUUID } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";

import { getSession } from "@/lib/auth/session";
import { getDatabasePool } from "@/lib/db/pool";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_DESCRIPTION_LENGTH = 1000;

interface RevisionRequest {
    guildId: string;
    description: string;
}

function isRevisionRequest(value: unknown): value is RevisionRequest {
    if (typeof value !== "object" || value === null) {
        return false;
    }

    const body = value as Record<string, unknown>;

    return (
        typeof body.guildId === "string" &&
        /^\d{17,20}$/.test(body.guildId) &&
        typeof body.description === "string" &&
        body.description.trim().length > 0 &&
        body.description.length <= MAX_DESCRIPTION_LENGTH
    );
}

export async function POST(
    request: NextRequest
): Promise<NextResponse> {
    const session = await getSession();

    if (!session) {
        return NextResponse.json(
            { error: "Authentication required." },
            { status: 401 }
        );
    }

    let body: unknown;

    try {
        body = await request.json();
    } catch {
        return NextResponse.json(
            { error: "Invalid JSON body." },
            { status: 400 }
        );
    }

    if (!isRevisionRequest(body)) {
        return NextResponse.json(
            { error: "Provide a valid server and description (maximum 1000 characters)." },
            { status: 400 }
        );
    }

    const managedGuildIds = new Set(
        (session.communityGuilds ?? []).map((guild) => guild.id)
    );

    if (!managedGuildIds.has(body.guildId)) {
        return NextResponse.json(
            { error: "You do not have permission to manage this server." },
            { status: 403 }
        );
    }

    const pool = getDatabasePool();
    const client = await pool.connect();

    let transactionStarted = false;

    try {
        await client.query("BEGIN");
        transactionStarted = true;

        const listingResult = await client.query(
            `
                SELECT "id"
                FROM public."CommunityListing"
                WHERE "guildId" = $1
                FOR UPDATE
            `,
            [body.guildId]
        );

        const listing = listingResult.rows[0];

        if (!listing) {
            await client.query("ROLLBACK");
            transactionStarted = false;

            return NextResponse.json(
                { error: "This server does not have an approved community listing." },
                { status: 404 }
            );
        }

        const pendingResult = await client.query(
            `
                SELECT 1
                FROM public."CommunityRevision"
                WHERE "listingId" = $1
                    AND "status" = 'PENDING'
                LIMIT 1
            `,
            [listing.id]
        );

        if (pendingResult.rowCount) {
            await client.query("ROLLBACK");
            transactionStarted = false;

            return NextResponse.json(
                { error: "A description revision is already awaiting review." },
                { status: 409 }
            );
        }

        const revisionId = randomUUID();

        await client.query(
            `
                INSERT INTO public."CommunityRevision" (
                    "id",
                    "listingId",
                    "proposedDescription",
                    "submittedByDiscordId",
                    "status",
                    "submittedAt",
                    "createdAt",
                    "updatedAt"
                )
                VALUES ($1, $2, $3, $4, 'PENDING', NOW(), NOW(), NOW())
            `,
            [
                revisionId,
                listing.id,
                body.description.trim(),
                session.userId
            ]
        );

        await client.query("COMMIT");
        transactionStarted = false;

        return NextResponse.json({
            success: true,
            message: "Description submitted for review.",
            revisionId
        });
    } catch (error) {
        if (transactionStarted) {
            await client.query("ROLLBACK").catch(() => undefined);
        }

        console.error(
            "[Community Revisions API] Submission failed:",
            error
        );

        return NextResponse.json(
            { error: "Unable to submit this revision right now." },
            { status: 503 }
        );
    } finally {
        client.release();
    }
}
