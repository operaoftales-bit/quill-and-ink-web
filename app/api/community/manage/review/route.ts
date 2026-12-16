
import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth/session";
import { getDatabasePool } from "@/lib/db/pool";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type ReviewType = "application" | "revision";
type Decision = "APPROVED" | "REJECTED";

export async function POST(request: Request): Promise<Response> {
    const session = await getSession();

    if (!session) {
        return NextResponse.json(
            { error: "Authentication required." },
            { status: 401 }
        );
    }

    let body: {
        type?: ReviewType;
        id?: string;
        decision?: Decision;
        note?: string;
    };

    try {
        body = await request.json();
    } catch {
        return NextResponse.json(
            { error: "Invalid request body." },
            { status: 400 }
        );
    }

    const { type, id, decision } = body;
    const note = typeof body.note === "string"
        ? body.note.trim()
        : "";

    if (
        !["application", "revision"].includes(type ?? "") ||
        !id ||
        id.length > 100 ||
        !["APPROVED", "REJECTED"].includes(decision ?? "") ||
        note.length > 500
    ) {
        return NextResponse.json(
            { error: "Invalid review details." },
            { status: 400 }
        );
    }

    const validDecision = decision as Decision;
    const validType = type as ReviewType;

    let client;

    try {
        const pool = getDatabasePool();
        client = await pool.connect();

        await client.query("BEGIN");

        const owner = await client.query(
            `SELECT EXISTS (
                SELECT 1
                FROM public."GlobalOwner"
                WHERE "discordUserId" = $1
            ) AS "isOwner"`,
            [session.userId]
        );

        if (!owner.rows[0]?.isOwner) {
            await client.query("ROLLBACK");

            return NextResponse.json(
                { error: "Global Owner access required." },
                { status: 403 }
            );
        }

        if (validType === "application") {
            const result = await client.query(
                `SELECT *
                 FROM public."CommunityApplication"
                 WHERE id = $1
                 FOR UPDATE`,
                [id]
            );

            const application = result.rows[0];

            if (!application || application.status !== "PENDING") {
                await client.query("ROLLBACK");

                return NextResponse.json(
                    { error: "Application not found or already reviewed." },
                    { status: 409 }
                );
            }

            if (validDecision === "APPROVED") {
                await client.query(
                    `INSERT INTO public."CommunityListing"
                    (id, "guildId", "guildName", "guildIconUrl",
                     "guildBannerUrl", "inviteUrl", description,
                     "memberCount", "approvedAt", "createdAt", "updatedAt")
                    VALUES ($1, $2, $3, $4, $5, $6, $7, $8, NOW(), NOW(), NOW())
                    ON CONFLICT ("guildId") DO UPDATE SET
                        "guildName" = EXCLUDED."guildName",
                        "guildIconUrl" = EXCLUDED."guildIconUrl",
                        "guildBannerUrl" = EXCLUDED."guildBannerUrl",
                        "inviteUrl" = EXCLUDED."inviteUrl",
                        description = EXCLUDED.description,
                        "memberCount" = EXCLUDED."memberCount",
                        "approvedAt" = NOW(),
                        "updatedAt" = NOW()`,
                    [
                        randomUUID(),
                        application.guildId,
                        application.guildName,
                        application.guildIconUrl,
                        application.guildBannerUrl,
                        application.inviteUrl ?? null,
                        application.guildDescription,
                        application.memberCount
                    ]
                );
            }

            await client.query(
                `UPDATE public."CommunityApplication"
                 SET status = $1,
                     "reviewedAt" = NOW(),
                     "reviewedByDiscordId" = $2,
                     "reviewNote" = $3,
                     "updatedAt" = NOW()
                 WHERE id = $4`,
                [validDecision, session.userId, note || null, id]
            );

            await client.query(
                `INSERT INTO public."CommunityApplicationReview"
                (id, "applicationId", decision, "reviewedByDiscordId", note)
                VALUES ($1, $2, $3, $4, $5)`,
                [
                    randomUUID(),
                    id,
                    validDecision,
                    session.userId,
                    note || null
                ]
            );
        } else {
            const result = await client.query(
                `SELECT *
                 FROM public."CommunityRevision"
                 WHERE id = $1
                 FOR UPDATE`,
                [id]
            );

            const revision = result.rows[0];

            if (!revision || revision.status !== "PENDING") {
                await client.query("ROLLBACK");

                return NextResponse.json(
                    { error: "Revision not found or already reviewed." },
                    { status: 409 }
                );
            }

            if (validDecision === "APPROVED") {
                const listing = await client.query(
                    `UPDATE public."CommunityListing"
                     SET description = $1, "updatedAt" = NOW()
                     WHERE id = $2`,
                    [revision.proposedDescription, revision.listingId]
                );

                if (listing.rowCount === 0) {
                    await client.query("ROLLBACK");

                    return NextResponse.json(
                        { error: "Community listing no longer exists." },
                        { status: 409 }
                    );
                }
            }

            await client.query(
                `UPDATE public."CommunityRevision"
                 SET status = $1,
                     "reviewedAt" = NOW(),
                     "reviewedByDiscordId" = $2,
                     "reviewNote" = $3,
                     "updatedAt" = NOW()
                 WHERE id = $4`,
                [validDecision, session.userId, note || null, id]
            );
        }

        await client.query("COMMIT");

        return NextResponse.json({
            success: true,
            message: validType === "application"
                ? `Community application ${validDecision.toLowerCase()}.`
                : `Description revision ${validDecision.toLowerCase()}.`
        });
    } catch (error) {
        if (client) {
            try {
                await client.query("ROLLBACK");
            } catch {
                // Transaction may already be closed.
            }
        }

        console.error("[Community Review] Failed:", error);

        return NextResponse.json(
            { error: "Unable to process review." },
            { status: 500 }
        );
    } finally {
        client?.release();
    }
}
