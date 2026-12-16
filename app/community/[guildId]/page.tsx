
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { getCommunityListing } from "./community";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const SITE_URL = "https://quill-and-ink-web.vercel.app";

interface PageProps {
    params: Promise<{ guildId: string }>;
}

export async function generateMetadata({
    params
}: PageProps): Promise<Metadata> {
    const { guildId } = await params;

    try {
        const community = await getCommunityListing(guildId);

        if (!community) {
            return { title: "Community Not Found | Quill & Ink" };
        }

        return {
            title: `${community.guildName} | Quill & Ink Community Network`,
            description:
                community.description ||
                `Discover ${community.guildName} on the Quill & Ink Community Network.`,
            alternates: {
                canonical: `${SITE_URL}/community/${guildId}`
            },
            openGraph: {
                title: `${community.guildName} | Quill & Ink`,
                description:
                    community.description ||
                    `Discover ${community.guildName} on Quill & Ink.`,
                images: community.guildBannerUrl
                    ? [community.guildBannerUrl]
                    : community.guildIconUrl
                        ? [community.guildIconUrl]
                        : [],
                type: "website"
            }
        };
    } catch {
        return { title: "Community | Quill & Ink" };
    }
}

export default async function CommunityDetailPage({
    params
}: PageProps) {
    const { guildId } = await params;
    const community = await getCommunityListing(guildId);

    if (!community) notFound();

    return (
        <main className="min-h-screen px-5 pb-20 pt-24 text-[#f5f7f8] sm:px-8 sm:pt-32">
            <div className="mx-auto max-w-5xl">
                <Link
                    href="/community"
                    className="inline-flex items-center gap-2 text-sm text-[#91b5c5] transition hover:text-[#79d9e9]"
                >
                    <span aria-hidden="true">←</span>
                    Back to Community Network
                </Link>

                <article className="mt-7 overflow-hidden rounded-3xl border border-[#64869b]/25 bg-[#0b1d2c]/80 shadow-2xl shadow-black/20">
                    <div className="relative h-48 bg-gradient-to-br from-[#17394c] to-[#101b2b] sm:h-64">
                        {community.guildBannerUrl && (
                            <img
                                src={community.guildBannerUrl}
                                alt={`${community.guildName} banner`}
                                className="h-full w-full object-cover"
                            />
                        )}

                        <div className="absolute inset-0 bg-gradient-to-t from-[#0b1d2c] via-transparent to-black/10" />
                    </div>

                    <div className="relative px-6 pb-8 sm:px-10 sm:pb-10">
                        <div className="-mt-14 flex flex-col gap-5 sm:-mt-16 sm:flex-row sm:items-end">
                            <div className="flex h-28 w-28 shrink-0 items-center justify-center overflow-hidden rounded-3xl border-4 border-[#0b1d2c] bg-[#17394c] shadow-xl sm:h-32 sm:w-32">
                                {community.guildIconUrl ? (
                                    <img
                                        src={community.guildIconUrl}
                                        alt={`${community.guildName} icon`}
                                        className="h-full w-full object-cover"
                                    />
                                ) : (
                                    <span className="font-serif text-4xl text-[#d0b16b]">
                                        {community.guildName.charAt(0).toUpperCase()}
                                    </span>
                                )}
                            </div>

                            <div className="min-w-0 flex-1 pb-1">
                                <p className="text-[10px] uppercase tracking-[0.25em] text-[#79d9e9]">
                                    Quill &amp; Ink Community Network
                                </p>

                                <h1 className="mt-2 break-words font-serif text-3xl text-[#f3f4f0] sm:text-4xl">
                                    {community.guildName}
                                </h1>
                            </div>

                            {community.inviteUrl && (
                                <a
                                    href={community.inviteUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-[#d0b16b] px-7 py-3 text-sm font-semibold text-[#101a22] transition hover:-translate-y-0.5 hover:bg-[#e3cc91] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e3cc91]"
                                >
                                    Join Community
                                    <span aria-hidden="true">↗</span>
                                </a>
                            )}
                        </div>

                        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-y border-[#64869b]/20 py-5 text-sm text-[#a7bdca]">
                            <div className="flex items-center gap-2">
                                <span className="text-[#d0b16b]">✦</span>
                                <span>
                                    {community.memberCount.toLocaleString("en-US")} members
                                </span>
                            </div>

                            <div>
                                Listed{" "}
                                {new Intl.DateTimeFormat("en-US", {
                                    month: "long",
                                    year: "numeric"
                                }).format(new Date(community.approvedAt))}
                            </div>
                        </div>

                        <section className="mt-8">
                            <h2 className="font-serif text-xl text-[#f3f4f0]">
                                About this community
                            </h2>

                            <p className="mt-4 whitespace-pre-wrap text-sm leading-8 text-[#b5c6cf]">
                                {community.description ||
                                    "This community has not added a description yet."}
                            </p>
                        </section>

                        {!community.inviteUrl && (
                            <p className="mt-8 rounded-2xl border border-[#d0b16b]/20 bg-[#d0b16b]/5 px-5 py-4 text-sm text-[#d7c69e]">
                                An invitation link is currently unavailable for this community.
                            </p>
                        )}
                    </div>
                </article>

                <p className="mt-8 text-center text-xs tracking-wide text-[#718b9a]">
                    Discover your next community with Quill &amp; Ink.
                </p>
            </div>
        </main>
    );
}
