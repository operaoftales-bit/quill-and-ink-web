
import { NextResponse } from "next/server";

import { getSession } from "@/lib/auth/session";
import { getDatabasePool } from "@/lib/db/pool";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request): Promise<NextResponse> {
    const session = await getSession();

    if (!session) {
        return NextResponse.json(
            { error: "Authentication required." },
            { status: 401 }
        );
    }

    const pool = getDatabasePool();
    const client = await pool.connect();

    try {
        await client.query("BEGIN");

        const ownerResult = await client.query(
            `
                SELECT EXISTS (
                    SELECT 1
                    FROM public."GlobalOwner"
                    WHERE "discordUserId" = $1
                ) AS "isGlobalOwner"
            `,
            [session.userId]
        );

        if (ownerResult.rows[0]?.isGlobalOwner !== true) {
            await client.query("ROLLBACK");

            return NextResponse.json(
                { error: "You are not authorized to remove listings." },
                { status: 403 }
            );
        }

        const body = await request.json().catch(() => null);
        const guildId = body?.guildId;

        if (
            typeof guildId !== "string" ||
            !/^\d{17,20}$/.test(guildId)
        ) {
            await client.query("ROLLBACK");

            return NextResponse.json(
                { error: "A valid server ID is required." },
                { status: 400 }
            );
        }

        const listingResult = await client.query(
            `
                SELECT "id"
                FROM public."CommunityListing"
                WHERE "guildId" = $1
                FOR UPDATE
            `,
            [guildId]
        );

        if (listingResult.rowCount === 0) {
            await client.query("ROLLBACK");

            return NextResponse.json(
                { error: "This community listing does not exist." },
                { status: 404 }
            );
        }

        const applicationResult = await client.query(
            `
                SELECT "id"
                FROM public."CommunityApplication"
                WHERE "guildId" = $1
                FOR UPDATE
            `,
            [guildId]
        );

        const applicationIds = applicationResult.rows.map(
            (application) => application.id
        );

        if (applicationIds.length > 0) {
            await client.query(
                `
                    DELETE FROM public."CommunityApplicationReview"
                    WHERE "applicationId" = ANY($1::text[])
                `,
                [applicationIds]
            );
        }

        await client.query(
            `
                DELETE FROM public."CommunityApplication"
                WHERE "guildId" = $1
            `,
            [guildId]
        );

        await client.query(
            `
                DELETE FROM public."CommunityListing"
                WHERE "guildId" = $1
            `,
            [guildId]
        );

        await client.query("COMMIT");

        return NextResponse.json({
            success: true,
            message:
                "Community listing and application history removed."
        });
    } catch (error) {
        await client.query("ROLLBACK").catch(() => undefined);

        console.error(
            "[Community Delete API] Failed to remove listing:",
            error
        );

        return NextResponse.json(
            { error: "Unable to remove this community listing." },
            { status: 500 }
        );
    } finally {
        client.release();
    }
}
