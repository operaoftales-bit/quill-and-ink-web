
import { NextRequest, NextResponse } from "next/server";
import { getDatabasePool } from "@/lib/db/pool";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const DEFAULT_LIMIT = 12;
const MAX_LIMIT = 30;
const MAX_SEARCH_LENGTH = 100;

function escapeLike(value: string): string {
    return value.replace(/[\\%_]/g, "\\$&");
}

export async function GET(
    request: NextRequest
): Promise<NextResponse> {
    try {
        const parameters = request.nextUrl.searchParams;
        const rawSearch = parameters.get("q")?.trim() ?? "";

        if (rawSearch.length > MAX_SEARCH_LENGTH) {
            return NextResponse.json(
                { error: "Search query is too long." },
                { status: 400 }
            );
        }

        const search = rawSearch;

        const requestedPage = Number(
            parameters.get("page") ?? "1"
        );

        const requestedLimit = Number(
            parameters.get("limit") ?? DEFAULT_LIMIT
        );

        const page =
            Number.isSafeInteger(requestedPage) &&
            requestedPage > 0
                ? requestedPage
                : 1;

        const limit =
            Number.isSafeInteger(requestedLimit) &&
            requestedLimit > 0
                ? Math.min(requestedLimit, MAX_LIMIT)
                : DEFAULT_LIMIT;

        const offset = (page - 1) * limit;

        if (!Number.isSafeInteger(offset)) {
            return NextResponse.json(
                { error: "Invalid pagination parameters." },
                { status: 400 }
            );
        }

        const pool = getDatabasePool();

        const filter = search
            ? `WHERE "guildName" ILIKE $1 ESCAPE '\\'
               OR COALESCE("description", '') ILIKE $1 ESCAPE '\\'`
            : "";

        const values = search
            ? [`%${escapeLike(search)}%`]
            : [];

        const countResult = await pool.query(
            `
                SELECT COUNT(*)::int AS "total"
                FROM public."CommunityListing"
                ${filter}
            `,
            values
        );

        const listingResult = await pool.query(
            `
                SELECT
                    "id",
                    "guildId",
                    "guildName",
                    "guildIconUrl",
                    "guildBannerUrl",
                    "description",
                    "memberCount",
                    "inviteUrl",
                    "approvedAt"
                FROM public."CommunityListing"
                ${filter}
                ORDER BY "approvedAt" DESC, "id" DESC
                LIMIT $${values.length + 1}
                OFFSET $${values.length + 2}
            `,
            [...values, limit, offset]
        );

        const total = countResult.rows[0]?.total ?? 0;

        return NextResponse.json(
            {
                listings: listingResult.rows,
                pagination: {
                    page,
                    limit,
                    total,
                    totalPages: Math.ceil(total / limit)
                }
            },
            {
                headers: {
                    "Cache-Control": "no-store, no-cache, must-revalidate"
                }
            }
        );
    } catch (error) {
        console.error(
            "[Community API] Failed to fetch listings:",
            error
        );

        return NextResponse.json(
            {
                error: "Community listings are temporarily unavailable."
            },
            { status: 503 }
        );
    }
}
