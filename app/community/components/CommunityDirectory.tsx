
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
                    className="mb-3 block text-sm font-medium text-white"
                >
                    Search communities
                </label>

                <input
                    id="community-search"
                    type="search"
                    value={search}
                    onChange={(event) => {
                        setSearch(event.target.value);
                        setPage(1);
                    }}
                    placeholder="Search by server name or description"
                    maxLength={100}
                    className="min-h-12 w-full border border-white/15 bg-[#091a2a] px-4 py-3 text-sm text-white outline-none transition-[border-color,background-color] duration-700 placeholder:text-[#8299a9] focus:border-[#83dce9]/65 focus:bg-[#0b2032] focus-visible:ring-2 focus-visible:ring-[#83dce9]/30"
                />

                <div className="mt-4 flex items-center justify-between gap-4 text-sm text-[#a7bdca]">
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
                            className="text-[#83dce9] transition-colors duration-700 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#83dce9]"
                        >
                            Clear search
                        </button>
                    )}
                </div>
            </div>

            {error && (
                <div
                    role="alert"
                    className="mt-8 border-l-2 border-red-300/70 bg-red-400/[0.06] p-5 text-sm text-red-200"
                >
                    <p>{error}</p>
                    <button
                        type="button"
                        onClick={() => setRetry((current) => current + 1)}
                        className="mt-3 underline underline-offset-4 transition-colors hover:text-white"
                    >
                        Try again
                    </button>
                </div>
            )}

            {loading && (
                <div
                    role="status"
                    aria-label="Loading communities"
                    className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
                >
                    {Array.from({ length: 6 }).map((_, index) => (
                        <div
                            key={index}
                            className="overflow-hidden border border-white/10 bg-[#091a2a]"
                        >
                            <div className="h-28 animate-pulse bg-[#102538]" />
                            <div className="space-y-4 p-5">
                                <div className="h-5 w-2/3 animate-pulse bg-[#183247]" />
                                <div className="h-3 w-1/3 animate-pulse bg-[#183247]" />
                                <div className="h-12 animate-pulse bg-[#102538]" />
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {!loading && !error && listings.length === 0 && (
                <div className="mt-10 border-y border-white/10 px-5 py-16 text-center">
                    <h2 className="font-serif text-2xl text-white">
                        No communities found
                    </h2>
                    <p className="mt-3 text-sm leading-7 text-[#a7bdca]">
                        Try a different search to find other communities.
                    </p>
                </div>
            )}

            {!loading && !error && listings.length > 0 && (
                <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {listings.map((listing) => (
                        <Link
                            key={listing.id}
                            href={`/community/${encodeURIComponent(listing.guildId)}`}
                            aria-label={`View ${listing.guildName} community`}
                            className="group flex min-w-0 flex-col overflow-hidden rounded-lg border border-white/10 bg-[#091a2a] transition-[transform,border-color,background-color] duration-700 ease-in-out hover:-translate-y-1 hover:border-[#83dce9]/40 hover:bg-[#0b2032] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#83dce9]"
                        >
                            <div className="relative aspect-[16/6] overflow-hidden bg-[#102538]">
                                {listing.guildBannerUrl && (
                                    <img
                                        src={listing.guildBannerUrl}
                                        alt=""
                                        loading="lazy"
                                        className="h-full w-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-[1.03]"
                                    />
                                )}
                            </div>

                            <div className="flex flex-1 flex-col p-5">
                                <div className="flex items-start gap-4">
                                    {listing.guildIconUrl ? (
                                        <img
                                            src={listing.guildIconUrl}
                                            alt=""
                                            loading="lazy"
                                            className="h-14 w-14 shrink-0 bg-[#142c3e] object-cover"
                                        />
                                    ) : (
                                        <div className="flex h-14 w-14 shrink-0 items-center justify-center bg-[#142c3e] font-serif text-2xl text-[#83dce9]">
                                            {listing.guildName.charAt(0).toUpperCase()}
                                        </div>
                                    )}

                                    <div className="min-w-0 flex-1">
                                        <h2 className="break-words font-serif text-xl text-white transition-colors duration-700 group-hover:text-[#a1e8f0]">
                                            {listing.guildName}
                                        </h2>
                                        <p className="mt-1 text-xs text-[#a7bdca]">
                                            {listing.memberCount.toLocaleString()} members
                                        </p>
                                    </div>
                                </div>

                                <p className="mt-5 min-h-[4.5rem] line-clamp-3 text-sm leading-6 text-[#b5c5d0]">
                                    {listing.description ||
                                        "This community hasn't added a description yet."}
                                </p>

                                <span className="mt-5 inline-flex items-center gap-2 border-t border-white/10 pt-4 text-sm font-medium text-[#83dce9] transition-colors duration-700 group-hover:text-white">
                                    View community
                                    <span
                                        aria-hidden="true"
                                        className="transition-transform duration-700 group-hover:translate-x-1"
                                    >
                                        →
                                    </span>
                                </span>
                            </div>
                        </Link>
                    ))}
                </div>
            )}

            {!loading && !error && pagination && pagination.totalPages > 1 && (
                <nav
                    aria-label="Community pages"
                    className="mt-12 flex items-center justify-center gap-6"
                >
                    <button
                        type="button"
                        disabled={page <= 1}
                        onClick={() => setPage((current) => current - 1)}
                        className="min-h-10 px-3 text-sm text-[#dce9ed] transition-colors duration-700 hover:text-[#83dce9] disabled:cursor-not-allowed disabled:opacity-35"
                    >
                        ← Previous
                    </button>

                    <span className="text-sm tabular-nums text-[#a7bdca]">
                        {page} / {pagination.totalPages}
                    </span>

                    <button
                        type="button"
                        disabled={page >= pagination.totalPages}
                        onClick={() => setPage((current) => current + 1)}
                        className="min-h-10 px-3 text-sm text-[#dce9ed] transition-colors duration-700 hover:text-[#83dce9] disabled:cursor-not-allowed disabled:opacity-35"
                    >
                        Next →
                    </button>
                </nav>
            )}
        </div>
    );
}
