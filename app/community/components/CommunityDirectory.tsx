
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface CommunityListing {
    id: string;
    guildId: string;
    guildName: string;
    guildIconUrl: string | null;
    guildBannerUrl: string | null;
    description: string | null;
    memberCount: number;
    inviteUrl: string | null;
    approvedAt: string;
}

interface CommunityResponse {
    listings: CommunityListing[];
    pagination: {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
    };
}

export default function CommunityDirectory() {
    const [search, setSearch] = useState("");
    const [page, setPage] = useState(1);
    const [retry, setRetry] = useState(0);
    const [data, setData] = useState<CommunityResponse | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const controller = new AbortController();

        const timer = setTimeout(async () => {
            setLoading(true);
            setError("");

            try {
                const parameters = new URLSearchParams({
                    page: String(page),
                    limit: "12"
                });

                if (search.trim()) {
                    parameters.set("q", search.trim());
                }

                const response = await fetch(
                    `/api/community?${parameters.toString()}`,
                    { signal: controller.signal }
                );

                if (!response.ok) {
                    throw new Error("Unable to load communities.");
                }

                const result =
                    await response.json() as CommunityResponse;

                setData(result);
            } catch (err) {
                if (err instanceof Error && err.name === "AbortError") {
                    return;
                }

                setError(
                    "We couldn't load the community directory. Please try again."
                );
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }, 250);

        return () => {
            clearTimeout(timer);
            controller.abort();
        };
    }, [search, page, retry]);

    const listings = data?.listings ?? [];
    const pagination = data?.pagination;

    return (
        <div>
            <div className="mx-auto max-w-2xl">
                <label
                    htmlFor="community-search"
                    className="mb-2 block text-xs font-medium uppercase tracking-[0.18em] text-[#8fa9b9]"
                >
                    Find your next community
                </label>

                <div className="relative">
                    <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-lg text-[#79d9e9]">
                        ⌕
                    </span>

                    <input
                        id="community-search"
                        type="search"
                        value={search}
                        onChange={(event) => {
                            setSearch(event.target.value);
                            setPage(1);
                        }}
                        placeholder="Search server names or descriptions..."
                        maxLength={100}
                        className="min-h-14 w-full rounded-2xl border border-[#55778a]/35 bg-[#091a2a]/90 py-3 pl-12 pr-5 text-sm text-[#edf4f5] outline-none transition placeholder:text-[#71899a] focus:border-[#79d9e9]/65 focus:ring-2 focus:ring-[#79d9e9]/10"
                    />
                </div>

                <div className="mt-4 flex items-center justify-between text-xs text-[#819bab]">
                    <span>
                        {pagination
                            ? `${pagination.total} communities`
                            : "Discover communities"}
                    </span>

                    {search && (
                        <button
                            type="button"
                            onClick={() => {
                                setSearch("");
                                setPage(1);
                            }}
                            className="text-[#91dce9] transition hover:text-white"
                        >
                            Clear search
                        </button>
                    )}
                </div>
            </div>

            {error && (
                <div
                    role="alert"
                    className="mt-8 rounded-2xl border border-red-400/20 bg-red-400/5 p-5 text-center text-sm text-red-200"
                >
                    {error}
                    <button
                        type="button"
                        onClick={() => setRetry((current) => current + 1)}
                        className="ml-2 underline underline-offset-4"
                    >
                        Retry
                    </button>
                </div>
            )}

            {loading && (
                <div
                    role="status"
                    className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
                >
                    {Array.from({ length: 6 }).map((_, index) => (
                        <div
                            key={index}
                            className="h-64 animate-pulse rounded-2xl border border-[#55778a]/20 bg-[#102538]/60"
                        />
                    ))}
                </div>
            )}

            {!loading && !error && listings.length === 0 && (
                <div className="mt-10 rounded-2xl border border-dashed border-[#55778a]/35 bg-[#091a2a]/50 px-5 py-14 text-center">
                    <p className="text-3xl text-[#d0b16b]">✦</p>
                    <h2 className="mt-4 font-serif text-2xl text-[#edf4f5]">
                        No communities found
                    </h2>
                    <p className="mt-2 text-sm text-[#91a8b7]">
                        Try another search. Your next community might be waiting.
                    </p>
                </div>
            )}

            {!loading && !error && listings.length > 0 && (
                <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {listings.map((listing) => (
                        <Link
                            key={listing.id}
                            href={`/community/${encodeURIComponent(listing.guildId)}`}
                            aria-label={`View ${listing.guildName} community`}
                            className="group block overflow-hidden rounded-2xl border border-[#55778a]/30 bg-[#091a2a]/90 transition duration-300 hover:-translate-y-1 hover:border-[#79d9e9]/50 hover:shadow-xl hover:shadow-black/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#79d9e9]"
                        >
                            <div className="relative aspect-[16/5] overflow-hidden bg-gradient-to-br from-[#173b50] via-[#102b40] to-[#091a2a]">
                                {listing.guildBannerUrl ? (
                                    <img
                                        src={listing.guildBannerUrl}
                                        alt=""
                                        loading="lazy"
                                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                                    />
                                ) : (
                                    <>
                                        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(121,217,233,0.2),_transparent_65%)]" />
                                        <div className="absolute inset-0 flex items-center justify-center">
                                            <span className="font-serif text-4xl text-[#d0b16b]/30">
                                                ✦
                                            </span>
                                        </div>
                                    </>
                                )}

                                <div className="absolute inset-0 bg-gradient-to-t from-[#091a2a]/80 via-transparent to-black/10" />
                            </div>

                            <div className="relative px-5 pb-5">
                                <div className="-mt-9 flex items-end gap-3">
                                    {listing.guildIconUrl ? (
                                        <img
                                            src={listing.guildIconUrl}
                                            alt={`${listing.guildName} icon`}
                                            loading="lazy"
                                            className="h-[4.5rem] w-[4.5rem] shrink-0 rounded-2xl border-4 border-[#091a2a] bg-[#142c3e] object-cover shadow-lg"
                                        />
                                    ) : (
                                        <div className="flex h-[4.5rem] w-[4.5rem] shrink-0 items-center justify-center rounded-2xl border-4 border-[#091a2a] bg-[#142c3e] font-serif text-2xl text-[#d0b16b] shadow-lg">
                                            {listing.guildName.charAt(0).toUpperCase()}
                                        </div>
                                    )}

                                    <div className="min-w-0 flex-1 pb-1">
                                        <h2 className="truncate font-serif text-xl text-[#edf4f5]">
                                            {listing.guildName}
                                        </h2>
                                        <p className="mt-1 text-xs text-[#8fa9b9]">
                                            {listing.memberCount.toLocaleString()} members
                                        </p>
                                    </div>
                                </div>

                                <p className="mt-5 min-h-[4.5rem] text-sm leading-6 text-[#a5b8c4]">
                                    {listing.description ||
                                        "This community hasn't added a description yet."}
                                </p>

                                <div className="mt-5 flex items-center justify-between border-t border-[#55778a]/20 pt-4">
                                    <span className="text-[9px] uppercase tracking-[0.2em] text-[#79d9e9]">
                                        Quill &amp; Ink Network
                                    </span>
                                    <span className="text-xs text-[#d0b16b] transition group-hover:text-[#79d9e9]">
                                        Explore Community →
                                    </span>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            )}

            {!loading && !error && pagination && pagination.totalPages > 1 && (
                <nav
                    aria-label="Community pages"
                    className="mt-10 flex items-center justify-center gap-5"
                >
                    <button
                        type="button"
                        disabled={page <= 1}
                        onClick={() => setPage((current) => current - 1)}
                        className="rounded-full border border-[#55778a]/35 px-5 py-2.5 text-sm text-[#dce9ed] transition hover:border-[#79d9e9]/60 disabled:cursor-not-allowed disabled:opacity-35"
                    >
                        Previous
                    </button>

                    <span className="text-xs tabular-nums text-[#91a8b7]">
                        {page} / {pagination.totalPages}
                    </span>

                    <button
                        type="button"
                        disabled={page >= pagination.totalPages}
                        onClick={() => setPage((current) => current + 1)}
                        className="rounded-full border border-[#55778a]/35 px-5 py-2.5 text-sm text-[#dce9ed] transition hover:border-[#79d9e9]/60 disabled:cursor-not-allowed disabled:opacity-35"
                    >
                        Next
                    </button>
                </nav>
            )}
        </div>
    );
}
