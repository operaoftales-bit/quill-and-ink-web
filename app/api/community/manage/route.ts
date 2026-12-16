
import { NextResponse } from "next/server";

import { getSession } from "@/lib/auth/session";
import { getDatabasePool } from "@/lib/db/pool";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(): Promise<NextResponse> {
    try {
        const session = await getSession();

        if (!session) {
            return NextResponse.json(
                { error: "Authentication required." },
                { status: 401 }
            );
        }

        const pool = getDatabasePool();

        const ownerResult = await pool.query(
            `
                SELECT EXISTS (
                    SELECT 1
                    FROM public."GlobalOwner"
                    WHERE "discordUserId" = $1
                ) AS "isGlobalOwner"
            `,
            [session.userId]
        );

        const isGlobalOwner =
            ownerResult.rows[0]?.isGlobalOwner === true;

        const guildIds = [
            ...new Set(
                (session.communityGuilds ?? []).map(
                    (guild) => guild.id
                )
            )
        ];

        const [applicationResult, listingResult] =
            await Promise.all([
                pool.query(
                    `
                        SELECT *
                        FROM public."CommunityApplication"
                        WHERE (
                            $1::boolean = TRUE
                            OR "guildId" = ANY($2::text[])
                        )
                        ORDER BY "updatedAt" DESC
                    `,
                    [isGlobalOwner, guildIds]
                ),
                pool.query(
                    `
                        SELECT
                            listing.*,
                            COALESCE(
                                json_agg(revision)
                                FILTER (
                                    WHERE revision."id" IS NOT NULL
                                ),
                                '[]'::json
                            ) AS "revisions"
                        FROM public."CommunityListing" listing
                        LEFT JOIN public."CommunityRevision" revision
                            ON revision."listingId" = listing."id"
                        WHERE (
                            $1::boolean = TRUE
                            OR listing."guildId" = ANY($2::text[])
                        )
                        GROUP BY listing."id"
                        ORDER BY listing."approvedAt" DESC
                    `,
                    [isGlobalOwner, guildIds]
                )
            ]);

        const applications = applicationResult.rows;
        const listings = listingResult.rows;

        const guildMap = new Map<
            string,
            { id: string; name: string }
        >();

        for (const application of applications) {
            guildMap.set(application.guildId, {
                id: application.guildId,
                name: application.guildName
            });
        }

        for (const listing of listings) {
            guildMap.set(listing.guildId, {
                id: listing.guildId,
                name: listing.guildName
            });
        }

        let pendingApplications: unknown[] = [];
        let pendingRevisions: unknown[] = [];

        if (isGlobalOwner) {
            const [pendingApplicationResult, pendingRevisionResult] =
                await Promise.all([
                    pool.query(`
                        SELECT *
                        FROM public."CommunityApplication"
                        WHERE "status" = 'PENDING'
                        ORDER BY "submittedAt" ASC
                    `),
                    pool.query(`
                        SELECT
                            revision.*,
                            listing."guildId",
                            listing."guildName",
                            listing."description" AS "currentDescription"
                        FROM public."CommunityRevision" revision
                        INNER JOIN public."CommunityListing" listing
                            ON listing."id" = revision."listingId"
                        WHERE revision."status" = 'PENDING'
                        ORDER BY revision."submittedAt" ASC
                    `)
                ]);

            pendingApplications = pendingApplicationResult.rows;
            pendingRevisions = pendingRevisionResult.rows;
        }

        return NextResponse.json({
            guilds: Array.from(guildMap.values()),
            applications,
            listings,
            isGlobalOwner,
            pendingApplications,
            pendingRevisions
        });
    } catch (error) {
        console.error(
            "[Community Manage API] Failed to load management data:",
            error
        );

        return NextResponse.json(
            {
                error:
                    "Community management is temporarily unavailable."
            },
            { status: 503 }
        );
    }
}
