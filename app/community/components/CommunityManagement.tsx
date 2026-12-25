
"use client";

import { useCallback, useEffect, useState } from "react";

interface Guild {
    id: string;
    name: string;
}

interface Application {
    id: string;
    guildId: string;
    guildName: string;
    status: string;
    reviewNote: string | null;
}

interface Revision {
    id: string;
    proposedDescription: string | null;
    status: string;
    reviewNote: string | null;
}

interface Listing {
    id: string;
    guildId: string;
    guildName: string;
    description: string | null;
    revisions: Revision[];
}

interface ManagementData {
    guilds: Guild[];
    applications: Application[];
    listings: Listing[];
    isGlobalOwner: boolean;
    pendingApplications: Application[];
    pendingRevisions: (Revision & {
        guildId: string;
        guildName: string;
        currentDescription: string | null;
    })[];
}

export default function CommunityManagement() {
    const [data, setData] = useState<ManagementData | null>(null);
    const [unauthenticated, setUnauthenticated] = useState(false);
    const [descriptions, setDescriptions] = useState<Record<string, string>>({});
    const [note, setNote] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(true);
    const [busy, setBusy] = useState("");

    const refresh = useCallback(async () => {
        try {
            const response = await fetch("/api/community/manage", {
                cache: "no-store"
            });

            if (response.status === 401) {
                setData(null);
                setUnauthenticated(true);
                return;
            }

            if (!response.ok) throw new Error();

            setData(await response.json() as ManagementData);
            setUnauthenticated(false);
        } catch {
            setMessage("Unable to load community management.");
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        void refresh();
    }, [refresh]);

    async function submitRevision(guildId: string) {
        setBusy(guildId);
        setMessage("");

        try {
            const response = await fetch("/api/community/manage/revisions", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    guildId,
                    description: descriptions[guildId] ?? ""
                })
            });

            const result = await response.json();

            if (!response.ok) throw new Error(result.error);

            setMessage("Description submitted for review.");
            setDescriptions((current) => ({ ...current, [guildId]: "" }));
            await refresh();
        } catch (error) {
            setMessage(
                error instanceof Error ? error.message : "Submission failed."
            );
        } finally {
            setBusy("");
        }
    }

    async function review(
        type: "application" | "revision",
        id: string,
        decision: "APPROVED" | "REJECTED"
    ) {
        setBusy(id);
        setMessage("");

        try {
            const response = await fetch("/api/community/manage/review", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ type, id, decision, note })
            });

            const result = await response.json();

            if (!response.ok) throw new Error(result.error);

            setMessage(result.message);
            setNote("");
            await refresh();
        } catch (error) {
            setMessage(
                error instanceof Error ? error.message : "Review failed."
            );
        } finally {
            setBusy("");
        }
    }

    async function deleteListing(guild: Guild) {
        const confirmed = window.confirm(
            `Remove "${guild.name}" from the Community Network?\n\n` +
            "This will permanently delete its listing, application, " +
            "and application review history. The server can apply again later."
        );

        if (!confirmed) return;

        setBusy(guild.id);
        setMessage("");

        try {
            const response = await fetch("/api/community/manage/delete", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ guildId: guild.id })
            });

            const result = await response.json();

            if (!response.ok) throw new Error(result.error);

            setMessage(result.message);
            await refresh();
        } catch (error) {
            setMessage(
                error instanceof Error ? error.message : "Deletion failed."
            );
        } finally {
            setBusy("");
        }
    }

    if (loading) {
        return (
            <p className="mt-10 text-sm text-[#a7bdca]" role="status">
                Loading community management...
            </p>
        );
    }

    if (!data) {
        if (!unauthenticated) return null;

        return (
            <section className="mt-16 border-t border-white/10 pt-10 text-center">
                <h2 className="font-serif text-2xl text-white">
                    Manage your community
                </h2>
                <p className="mt-3 text-sm text-[#a7bdca]">
                    Sign in with Discord to manage your server listing.
                </p>

                <a
                    href="/api/auth/login?returnTo=%2Fcommunity"
                    className="group mt-6 inline-flex min-h-11 items-center justify-center gap-3 rounded-lg bg-[#5865F2] px-6 py-3 text-sm font-semibold text-white transition-[transform,background-color] duration-700 ease-in-out hover:-translate-y-0.5 hover:bg-[#4752c4] active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#91a8ff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#061525]"
                >
                    Login with Discord
                    <span
                        aria-hidden="true"
                        className="transition-transform duration-700 group-hover:translate-x-1"
                    >
                        ↗
                    </span>
                </a>
            </section>
        );
    }

    const field =
        "mt-3 w-full border border-white/15 bg-[#091a2a] p-3 text-sm text-white outline-none transition-colors duration-700 placeholder:text-[#8299a9] focus:border-[#83dce9]/60 focus-visible:ring-2 focus-visible:ring-[#83dce9]/20";

    const button =
        "min-h-10 rounded-md border border-[#376b7b]/60 bg-[#102b3b] px-4 py-2 text-sm font-medium text-[#dce9ed] transition-[transform,background-color,border-color,color] duration-700 ease-in-out hover:-translate-y-0.5 hover:border-[#528b99] hover:bg-[#16394a] hover:text-white active:translate-y-0 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#83dce9]/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#061525]";

    const reviewItems = [
        ...data.pendingApplications.map((item) => ({
            ...item,
            type: "application" as const
        })),
        ...data.pendingRevisions.map((item) => ({
            ...item,
            type: "revision" as const
        }))
    ];

    return (
        <section className="mt-16 border-t border-white/10 pt-10">
            <div>
                <h2 className="font-serif text-3xl text-white">
                    Community Management
                </h2>
                <p className="mt-3 text-sm leading-7 text-[#a7bdca]">
                    Manage your server listings and submitted descriptions.
                </p>
            </div>

            {message && (
                <p
                    role="status"
                    className="mt-6 border-l-2 border-[#83dce9]/60 bg-[#83dce9]/[0.05] px-4 py-3 text-sm text-[#a1e8f0]"
                >
                    {message}
                </p>
            )}

            {data.guilds.length === 0 && (
                <p className="mt-8 border-y border-white/10 py-6 text-sm text-[#a7bdca]">
                    No community applications or listings were found.
                </p>
            )}

            <div className="mt-8 space-y-10">
                {data.guilds.map((guild) => {
                    const application = data.applications.find(
                        (item) => item.guildId === guild.id
                    );
                    const listing = data.listings.find(
                        (item) => item.guildId === guild.id
                    );

                    return (
                        <article
                            key={guild.id}
                            className="border-b border-white/10 pb-9"
                        >
                            <div className="flex flex-wrap items-start justify-between gap-3">
                                <h3 className="font-serif text-xl text-white">
                                    {guild.name}
                                </h3>

                                {application && (
                                    <span className="text-sm text-[#d0b16b]">
                                        Application: {application.status}
                                    </span>
                                )}
                            </div>

                            {listing ? (
                                <>
                                    <div className="mt-5">
                                        <p className="text-xs font-medium text-[#a7bdca]">
                                            Published description
                                        </p>
                                        <p className="mt-2 whitespace-pre-wrap text-sm leading-7 text-[#c0cdd5]">
                                            {listing.description ||
                                                "No description currently published."}
                                        </p>
                                    </div>

                                    <div className="mt-7 max-w-2xl">
                                        <label
                                            htmlFor={`description-${guild.id}`}
                                            className="text-sm font-medium text-white"
                                        >
                                            Suggest a description update
                                        </label>

                                        <textarea
                                            id={`description-${guild.id}`}
                                            maxLength={1000}
                                            rows={4}
                                            value={descriptions[guild.id] ?? ""}
                                            onChange={(event) =>
                                                setDescriptions((current) => ({
                                                    ...current,
                                                    [guild.id]: event.target.value
                                                }))
                                            }
                                            placeholder="Describe your community..."
                                            className={field}
                                        />

                                        <button
                                            type="button"
                                            className={`${button} mt-3`}
                                            disabled={
                                                !!busy ||
                                                (descriptions[guild.id] ?? "").trim().length === 0
                                            }
                                            onClick={() => void submitRevision(guild.id)}
                                        >
                                            {busy === guild.id
                                                ? "Submitting..."
                                                : "Submit for review"}
                                        </button>
                                    </div>

                                    {listing.revisions.some(
                                        (revision) => revision.status === "PENDING"
                                    ) && (
                                        <p className="mt-4 text-sm text-[#d0b16b]">
                                            A description update is awaiting review.
                                        </p>
                                    )}

                                    {data.isGlobalOwner && (
                                        <div className="mt-7 border-t border-white/10 pt-5">
                                            <p className="text-sm text-[#a7bdca]">
                                                Global Owner controls
                                            </p>
                                            <button
                                                type="button"
                                                className="mt-3 min-h-10 rounded-md px-3 text-sm text-red-300 transition-colors duration-700 hover:bg-red-400/[0.06] hover:text-red-200 disabled:opacity-40"
                                                disabled={!!busy}
                                                onClick={() => void deleteListing(guild)}
                                            >
                                                {busy === guild.id
                                                    ? "Removing..."
                                                    : "Remove community listing"}
                                            </button>
                                        </div>
                                    )}
                                </>
                            ) : (
                                <p className="mt-4 text-sm text-[#a7bdca]">
                                    This server does not have an approved public listing yet.
                                </p>
                            )}
                        </article>
                    );
                })}
            </div>

            {data.isGlobalOwner && (
                <div className="mt-16 border-t border-white/10 pt-10">
                    <h2 className="font-serif text-2xl text-white">
                        Review submissions
                    </h2>
                    <p className="mt-3 text-sm text-[#a7bdca]">
                        Approve or reject pending community applications and description updates.
                    </p>

                    <div className="mt-7 max-w-2xl">
                        <label
                            htmlFor="review-note"
                            className="text-sm font-medium text-white"
                        >
                            Review note
                            <span className="ml-2 font-normal text-[#8299a9]">
                                Optional
                            </span>
                        </label>
                        <textarea
                            id="review-note"
                            rows={3}
                            maxLength={500}
                            value={note}
                            onChange={(event) => setNote(event.target.value)}
                            placeholder="Add a note for this review..."
                            className={field}
                        />
                    </div>

                    <div className="mt-8 space-y-8">
                        {reviewItems.map((item) => (
                            <article
                                key={`${item.type}-${item.id}`}
                                className="border-b border-white/10 pb-7"
                            >
                                <p className="text-xs text-[#83dce9]">
                                    {item.type === "application"
                                        ? "Community application"
                                        : "Description revision"}
                                </p>

                                <h3 className="mt-2 font-serif text-xl text-white">
                                    {item.guildName}
                                </h3>

                                {"proposedDescription" in item && (
                                    <div className="mt-4">
                                        <p className="text-xs text-[#a7bdca]">
                                            Proposed description
                                        </p>
                                        <p className="mt-2 whitespace-pre-wrap text-sm leading-7 text-[#c0cdd5]">
                                            {item.proposedDescription ||
                                                "No description provided."}
                                        </p>
                                    </div>
                                )}

                                <div className="mt-5 flex flex-wrap gap-3">
                                    <button
                                        type="button"
                                        className={button}
                                        disabled={!!busy}
                                        onClick={() =>
                                            void review(item.type, item.id, "APPROVED")
                                        }
                                    >
                                        {busy === item.id ? "Processing..." : "Approve"}
                                    </button>

                                    <button
                                        type="button"
                                        className="min-h-10 rounded-md border border-red-300/30 px-4 py-2 text-sm text-red-200 transition-colors duration-700 hover:border-red-300/60 hover:bg-red-400/[0.06] hover:text-white disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-300/60"
                                        disabled={!!busy}
                                        onClick={() =>
                                            void review(item.type, item.id, "REJECTED")
                                        }
                                    >
                                        Reject
                                    </button>
                                </div>
                            </article>
                        ))}

                        {reviewItems.length === 0 && (
                            <p className="text-sm text-[#a7bdca]">
                                There are no pending reviews.
                            </p>
                        )}
                    </div>
                </div>
            )}
        </section>
    );
}
