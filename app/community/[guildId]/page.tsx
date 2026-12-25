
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
                    className="group inline-flex items-center gap-2 text-sm text-[#a7bdca] transition-colors duration-700 hover:text-[#83dce9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#83dce9]"
                >
                    <span
                        aria-hidden="true"
                        className="transition-transform duration-700 group-hover:-translate-x-1"
                    >
                        ←
                    </span>
                    Back to Community Network
                </Link>

                <article className="mt-9">
                    <div className="relative h-48 overflow-hidden bg-[#10273a] sm:h-64">
                        {community.guildBannerUrl ? (
                            <img
                                src={community.guildBannerUrl}
                                alt={`${community.guildName} banner`}
                                className="h-full w-full object-cover"
                            />
                        ) : (
                            <div className="h-full w-full bg-[#10273a]" />
                        )}
                    </div>

                    <div className="relative border-b border-white/[0.08] pb-8">
                        <div className="-mt-12 flex flex-col gap-5 sm:-mt-14 sm:flex-row sm:items-end sm:gap-6">
                            <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden border-4 border-[#061525] bg-[#17394c] sm:h-28 sm:w-28">
                                {community.guildIconUrl ? (
                                    <img
                                        src={community.guildIconUrl}
                                        alt={`${community.guildName} icon`}
                                        className="h-full w-full object-cover"
                                    />
                                ) : (
                                    <span className="font-serif text-4xl text-[#83dce9]">
                                        {community.guildName.charAt(0).toUpperCase()}
                                    </span>
                                )}
                            </div>

                            <div className="min-w-0 flex-1 pb-1">
                                <h1 className="break-words font-serif text-3xl leading-tight text-white sm:text-4xl">
                                    {community.guildName}
                                </h1>

                                <p className="mt-2 text-sm text-[#b5c5d0]">
                                    {community.memberCount.toLocaleString("en-US")} members
                                    <span className="mx-2 text-white/25">·</span>
                                    Listed{" "}
                                    {new Intl.DateTimeFormat("en-US", {
                                        month: "long",
                                        year: "numeric"
                                    }).format(new Date(community.approvedAt))}
                                </p>
                            </div>

                            {community.inviteUrl && (
                                <a
                                    href={community.inviteUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group inline-flex min-h-11 shrink-0 items-center justify-center gap-3 bg-[#83dce9] px-6 py-3 text-sm font-semibold text-[#061525] transition-[transform,background-color] duration-700 ease-in-out hover:-translate-y-0.5 hover:bg-[#a1e8f0] active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a1e8f0]"
                                >
                                    Join Community
                                    <span
                                        aria-hidden="true"
                                        className="transition-transform duration-700 group-hover:translate-x-1"
                                    >
                                        ↗
                                    </span>
                                </a>
                            )}
                        </div>
                    </div>

                    <section className="mt-9 max-w-3xl">
                        <h2 className="font-serif text-2xl text-white">
                            About this community
                        </h2>

                        <p className="mt-4 whitespace-pre-wrap text-sm leading-8 text-[#b5c5d0] sm:text-base">
                            {community.description ||
                                "This community has not added a description yet."}
                        </p>
                    </section>

                    {!community.inviteUrl && (
                        <p className="mt-8 border-l-2 border-amber-200/60 pl-4 text-sm leading-7 text-[#d7c69e]">
                            An invitation link is currently unavailable for this community.
                        </p>
                    )}
                </article>
            </div>
        </main>
    );
}
