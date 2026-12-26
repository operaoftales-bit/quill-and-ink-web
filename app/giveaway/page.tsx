
import Link from "next/link";
import type { Metadata } from "next";

import { getSession } from "@/lib/auth/session";
import { getDatabasePool } from "@/lib/db/pool";
import GiveawayDashboard from "./giveaway-dashboard";
import GiveawayManager from "./giveaway-manager";
import GiveawayFlipCard from "./giveaway-flip-card";

const SITE_URL = "https://quill-and-ink-web.vercel.app";
const DISCORD_SUPPORT_URL = "https://discord.gg/3qbKqxBJDa";
const DISCORD_LOGIN_URL = "/api/auth/discord?returnTo=%2Fgiveaway";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
    title: "Community Giveaway | Quill & Ink",
    description:
        "Discover community giveaways from Quill & Ink. Register your Discord server and take part in our community events.",
    alternates: { canonical: `${SITE_URL}/giveaway` },
    openGraph: {
        type: "website",
        url: `${SITE_URL}/giveaway`,
        siteName: "Quill & Ink",
        title: "Community Giveaway | Quill & Ink",
        description: "Discover community giveaways from Quill & Ink.",
        images: [`${SITE_URL}/og-preview-v2.gif`],
    },
    twitter: {
        card: "summary_large_image",
        title: "Community Giveaway | Quill & Ink",
        description: "Discover community giveaways from Quill & Ink.",
        images: [`${SITE_URL}/og-preview-v2.gif`],
    },
};

type ActiveGiveaway = {
    id: string;
    name: string;
    description: string | null;
    prize: string;
    startsAt: Date | null;
    endsAt: Date | null;
};

type WinnerAnnouncement = {
    name: string;
    prize: string;
    winnerGuildName: string;
    winnerEntries: number;
    winnerDrawnAt: Date;
};

async function getActiveGiveaway(): Promise<{
    giveaway: ActiveGiveaway | null;
    unavailable: boolean;
}> {
    try {
        const pool = getDatabasePool();

        const result = await pool.query<ActiveGiveaway>(
            `
                SELECT
                    "id",
                    "name",
                    "description",
                    "prize",
                    "startsAt",
                    "endsAt"
                FROM public."WebsiteGiveaway"
                WHERE "status" = 'ACTIVE'
                  AND ("startsAt" IS NULL OR "startsAt" <= NOW())
                  AND ("endsAt" IS NULL OR "endsAt" > NOW())
                ORDER BY "createdAt" DESC
                LIMIT 1
            `
        );

        return {
            giveaway: result.rows[0] ?? null,
            unavailable: false,
        };
    } catch (error) {
        console.error(
            "[Giveaway] Public campaign query failed:",
            error instanceof Error ? error.message : "Unknown error"
        );

        return { giveaway: null, unavailable: true };
    }
}

async function getLatestWinner(): Promise<WinnerAnnouncement | null> {
    try {
        const pool = getDatabasePool();

        const result = await pool.query<WinnerAnnouncement>(
            `
                SELECT
                    "name",
                    "prize",
                    "winnerGuildName",
                    "winnerEntries",
                    "winnerDrawnAt"
                FROM public."WebsiteGiveaway"
                WHERE "winnerDrawnAt" IS NOT NULL
                  AND "winnerGuildName" IS NOT NULL
                  AND "winnerEntries" IS NOT NULL
                ORDER BY "winnerDrawnAt" DESC
                LIMIT 1
            `
        );

        return result.rows[0] ?? null;
    } catch (error) {
        console.error(
            "[Giveaway] Winner announcement query failed:",
            error instanceof Error ? error.message : "Unknown error"
        );

        return null;
    }
}

async function isGlobalOwner(userId: string | undefined): Promise<boolean> {
    if (!userId) return false;

    try {
        const pool = getDatabasePool();
        const result = await pool.query(
            `
                SELECT EXISTS (
                    SELECT 1
                    FROM public."GlobalOwner"
                    WHERE "discordUserId" = $1
                ) AS "isGlobalOwner"
            `,
            [userId]
        );

        return result.rows[0]?.isGlobalOwner === true;
    } catch (error) {
        console.error("[Giveaway] Owner verification failed:", error);
        return false;
    }
}

function formatDate(date: Date | null): string | null {
    if (!date) return null;

    return new Intl.DateTimeFormat("en-IN", {
        dateStyle: "long",
        timeStyle: "short",
        timeZone: "Asia/Kolkata",
    }).format(new Date(date));
}

const buttonStyle =
    "inline-flex min-h-12 items-center justify-center border px-6 py-3 text-sm font-semibold transition-[transform,background-color,border-color,color] duration-700 ease-in-out hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#081827]";

export default async function GiveawayPage() {
    const session = await getSession();
    const displayName = session?.globalName || session?.username;

    const [globalOwner, campaignResult, latestWinner] = await Promise.all([
        isGlobalOwner(session?.userId),
        getActiveGiveaway(),
        getLatestWinner(),
    ]);

    const giveaway = campaignResult.giveaway;
    const startsAt = giveaway ? formatDate(giveaway.startsAt) : null;
    const endsAt = giveaway ? formatDate(giveaway.endsAt) : null;
    const winnerDrawnAt = latestWinner
        ? formatDate(latestWinner.winnerDrawnAt)
        : null;

    return (
        <main className="min-h-screen text-white">
            <header className="border-b border-white/[0.07]">
                <nav
                    aria-label="Main navigation"
                    className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-5 sm:px-8 lg:px-10"
                >
                    <Link
                        href="/"
                        className="shrink-0 font-serif text-xl text-white transition-colors duration-700 hover:text-cyan-200"
                    >
                        Quill <span className="text-cyan-300">&amp;</span> Ink
                    </Link>

                    <div className="hidden items-center gap-7 text-sm text-slate-400 md:flex">
                        <Link href="/" className="transition-colors duration-700 hover:text-white">
                            Home
                        </Link>
                        <Link href="/explore" className="transition-colors duration-700 hover:text-white">
                            Explore
                        </Link>
                        <Link href="/pricing" className="transition-colors duration-700 hover:text-white">
                            Pricing
                        </Link>
                        <Link href="/giveaway" aria-current="page" className="text-amber-200">
                            Giveaway
                        </Link>
                        <Link href="/community" className="transition-colors duration-700 hover:text-white">
                            Community
                        </Link>
                    </div>

                    {session ? (
                        <span className="max-w-40 truncate text-sm text-cyan-200 sm:max-w-none">
                            {displayName}
                        </span>
                    ) : (
                        <a
                            href={DISCORD_LOGIN_URL}
                            className={`${buttonStyle} min-h-11 shrink-0 border-cyan-300/40 bg-cyan-300/[0.07] px-4 py-2.5 text-xs text-cyan-100 hover:border-cyan-200 hover:bg-cyan-300/[0.13] sm:px-5 sm:text-sm`}
                        >
                            Log in with Discord
                        </a>
                    )}
                </nav>
            </header>

            <section className="px-5 pb-20 pt-20 sm:px-8 sm:pb-28 sm:pt-28 lg:px-10">
                <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
                    <div>
                        <p className="text-sm font-medium text-amber-200">
                            Quill &amp; Ink community events
                        </p>

                        <h1 className="mt-7 max-w-3xl font-serif text-5xl leading-[1.12] text-white sm:text-6xl lg:text-7xl">
                            A story worth
                            <span className="block text-amber-200">
                                sharing together.
                            </span>
                        </h1>

                        <p className="mt-7 max-w-xl text-base leading-8 text-slate-400 sm:text-lg">
                            Discover community giveaways from Quill &amp; Ink.
                            Bring your Discord community along and take part
                            in something together.
                        </p>

                        {giveaway && (
                            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                                <a
                                    href={session ? "#giveaway-details" : DISCORD_LOGIN_URL}
                                    className={`${buttonStyle} border-[#d0b16b]/60 bg-[#d0b16b] text-[#17120a] hover:border-[#ead5a2] hover:bg-[#e2c98d] focus-visible:ring-[#d0b16b]`}
                                >
                                    {session ? "Explore the giveaway" : "Enter with Discord"}
                                </a>

                                <a
                                    href={DISCORD_SUPPORT_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={`${buttonStyle} border-[#7391a2]/40 bg-[#091a2a]/50 font-medium text-[#e0ebef] hover:border-[#8bdce9]/65 hover:bg-[#67d8eb]/[0.07] hover:text-white focus-visible:ring-[#79d9e9]`}
                                >
                                    Visit our Discord
                                </a>
                            </div>
                        )}

                        {session && (
                            <p className="mt-5 text-sm text-slate-400">
                                Signed in as{" "}
                                <span className="text-cyan-200">{displayName}</span>
                            </p>
                        )}
                    </div>

                    {campaignResult.unavailable ? (
                        <div className="mx-auto w-full max-w-md border-y border-[#8a754d]/40 py-10 text-center">
                            <h2 className="font-serif text-3xl text-white">
                                Giveaway details unavailable
                            </h2>
                            <p className="mt-4 text-sm leading-7 text-slate-400">
                                We couldn't load the campaign details.
                                Please try again later.
                            </p>
                        </div>
                    ) : giveaway ? (
                        <GiveawayFlipCard
                            name={giveaway.name}
                            description={giveaway.description}
                            prize={giveaway.prize}
                            startsAt={startsAt}
                            endsAt={endsAt}
                        />
                    ) : (
                        <div className="mx-auto w-full max-w-md border-y border-[#8a754d]/40 py-10 text-center">
                            <p className="text-sm font-medium text-amber-200">
                                No active campaign
                            </p>
                            <h2 className="mt-5 font-serif text-3xl text-white">
                                Something new is on its way.
                            </h2>
                            <p className="mt-4 text-sm leading-7 text-slate-400">
                                There isn't a giveaway running right now.
                                Check back for the next community event.
                            </p>
                        </div>
                    )}
                </div>
            </section>

            {latestWinner && (
                <section className="border-y border-[#8a754d]/30 bg-[#081827]/65 px-5 py-14 sm:px-8 sm:py-16 lg:px-10">
                    <div className="mx-auto max-w-7xl">
                        <div className="max-w-2xl">
                            <p className="text-sm font-medium text-amber-200">
                                Giveaway results
                            </p>
                            <h2 className="mt-4 font-serif text-3xl text-white sm:text-4xl">
                                Congratulations to our winner.
                            </h2>
                            <p className="mt-4 text-sm leading-7 text-slate-400">
                                The winning community has been drawn for{" "}
                                {latestWinner.name}.
                            </p>
                        </div>

                        <div className="mt-9 grid gap-8 border-t border-white/[0.09] pt-8 sm:grid-cols-3">
                            <div>
                                <p className="text-xs text-slate-500">
                                    WINNING COMMUNITY
                                </p>
                                <p className="mt-3 font-serif text-2xl text-amber-200">
                                    {latestWinner.winnerGuildName}
                                </p>
                            </div>

                            <div>
                                <p className="text-xs text-slate-500">PRIZE</p>
                                <p className="mt-3 font-serif text-2xl text-white">
                                    {latestWinner.prize}
                                </p>
                            </div>

                            <div>
                                <p className="text-xs text-slate-500">
                                    WINNING ENTRIES
                                </p>
                                <p className="mt-3 font-serif text-2xl text-white">
                                    {latestWinner.winnerEntries}
                                </p>
                                {winnerDrawnAt && (
                                    <p className="mt-2 text-sm text-slate-500">
                                        Drawn {winnerDrawnAt} IST
                                    </p>
                                )}
                            </div>
                        </div>
                    </div>
                </section>
            )}

            {giveaway && !campaignResult.unavailable && (
                <section
                    id="giveaway-details"
                    className="border-y border-white/[0.07] bg-[#081827]/65 px-5 py-16 sm:px-8 sm:py-20 lg:px-10"
                >
                    <div className="mx-auto max-w-7xl">
                        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
                            <div>
                                <p className="text-sm font-medium text-cyan-300">
                                    Join the giveaway
                                </p>
                                <h2 className="mt-4 font-serif text-3xl leading-tight text-white sm:text-4xl">
                                    Bring your community along.
                                </h2>
                            </div>

                            <div>
                                <p className="text-sm leading-8 text-slate-400 sm:text-base">
                                    Register an eligible Discord server and
                                    represent your community. Your server can
                                    have up to three representatives, with
                                    entries pooled together for the draw.
                                </p>
                            </div>
                        </div>

                        {session ? (
                            <div className="mt-12 border-t border-white/[0.09] pt-12">
                                <GiveawayDashboard
                                    guilds={session.communityGuilds ?? []}
                                    supportServerMember={
                                        session.supportServerMember === true
                                    }
                                />
                            </div>
                        ) : (
                            <div className="mt-12 border-t border-white/[0.09] pt-10">
                                <p className="max-w-xl text-sm leading-7 text-slate-400">
                                    Sign in with Discord to choose an eligible
                                    server and register as its representative.
                                </p>
                                <a
                                    href={DISCORD_LOGIN_URL}
                                    className={`${buttonStyle} mt-6 border-cyan-300/40 bg-cyan-300/[0.08] text-cyan-100 hover:border-cyan-200 hover:bg-cyan-300/[0.15] focus-visible:ring-cyan-300`}
                                >
                                    Log in with Discord
                                </a>
                            </div>
                        )}
                    </div>
                </section>
            )}

            {globalOwner && (
                <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
                    <div className="border-t border-amber-200/20 pt-10">
                        <GiveawayManager />
                    </div>
                </section>
            )}

            <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
                <div className="flex flex-col justify-between gap-7 border-t border-white/[0.09] pt-9 sm:flex-row sm:items-center">
                    <div>
                        <h2 className="font-serif text-2xl text-white">
                            Have questions?
                        </h2>
                        <p className="mt-3 max-w-xl text-sm leading-7 text-slate-400">
                            Visit the Quill &amp; Ink support server for
                            announcements and updates.
                        </p>
                    </div>

                    <a
                        href={DISCORD_SUPPORT_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`${buttonStyle} shrink-0 border-[#7391a2]/40 bg-[#091a2a]/50 text-[#e0ebef] hover:border-[#8bdce9]/65 hover:bg-[#67d8eb]/[0.07] hover:text-white focus-visible:ring-[#79d9e9]`}
                    >
                        Join support server
                    </a>
                </div>
            </section>
        </main>
    );
}
