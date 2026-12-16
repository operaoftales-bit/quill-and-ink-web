
import { getDatabasePool } from "@/lib/db/pool";

export interface CommunityListing {
    guildId: string;
    guildName: string;
    guildIconUrl: string | null;
    guildBannerUrl: string | null;
    description: string | null;
    memberCount: number;
    inviteUrl: string | null;
    approvedAt: Date;
}

export function isValidCommunityInvite(value: string | null): boolean {
    if (!value) return false;

    try {
        const url = new URL(value);
        const host = url.hostname.toLowerCase();

        if (url.protocol !== "https:") return false;

        if (host === "discord.gg") {
            return /^\/[A-Za-z0-9-]+\/?$/.test(url.pathname);
        }

        if (host === "discord.com" || host === "www.discord.com") {
            return /^\/invite\/[A-Za-z0-9-]+\/?$/.test(url.pathname);
        }

        return false;
    } catch {
        return false;
    }
}

export async function getCommunityListing(
    guildId: string
): Promise<CommunityListing | null> {
    if (!/^\d{17,20}$/.test(guildId)) return null;

    const pool = getDatabasePool();

    const result = await pool.query<CommunityListing>(
        `SELECT
            "guildId",
            "guildName",
            "guildIconUrl",
            "guildBannerUrl",
            "description",
            "memberCount",
            "inviteUrl",
            "approvedAt"
        FROM public."CommunityListing"
        WHERE "guildId" = $1
        LIMIT 1`,
        [guildId]
    );

    const listing = result.rows[0] ?? null;

    if (!listing) return null;

    return {
        ...listing,
        inviteUrl: isValidCommunityInvite(listing.inviteUrl)
            ? listing.inviteUrl
            : null
    };
}
