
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
            setMessage(error instanceof Error ? error.message : "Submission failed.");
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
            setMessage(error instanceof Error ? error.message : "Review failed.");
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
            setMessage(error instanceof Error ? error.message : "Deletion failed.");
        } finally {
            setBusy("");
        }
    }

    if (loading) {
        return <p className="mt-8 text-sm text-[#91a8b7]">Loading community management...</p>;
    }

    if (!data) {
        if (!unauthenticated) return null;

        return (
            <section className="mt-10 text-center">
                <a
                    href="/api/auth/login?returnTo=%2Fcommunity"
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#5865F2] px-7 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#4752c4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#91a8ff]"
                >
                    Login with Discord
                    <span aria-hidden="true">↗</span>
                </a>
                <p className="mt-3 text-xs text-[#91a8b7]">
                    Sign in to manage your community listing.
                </p>
            </section>
        );
    }

    const panel = "rounded-2xl border border-[#55778a]/30 bg-[#091a2a]/85 p-5";
    const field = "mt-3 w-full rounded-xl border border-[#55778a]/35 bg-[#102538] p-3 text-sm text-[#edf4f5] outline-none focus:border-[#79d9e9]/60";
    const button = "rounded-full border border-[#55778a]/40 px-4 py-2 text-xs text-[#dce9ed] hover:border-[#79d9e9]/60 disabled:opacity-40";

    return (
        <section className="mt-14 space-y-8">
            <div>
                <p className="text-xs uppercase tracking-[0.2em] text-[#79d9e9]">Network access</p>
                <h2 className="mt-2 font-serif text-3xl text-[#edf4f5]">Community Management</h2>
                <p className="mt-2 text-sm text-[#91a8b7]">
                    Manage your server's community listing and review status.
                </p>
            </div>

            {message && <p role="status" className="text-sm text-[#91dce9]">{message}</p>}

            {data.guilds.length === 0 && (
                <p className={panel}>No community applications or listings were found.</p>
            )}

            {data.guilds.map((guild) => {
                const application = data.applications.find((item) => item.guildId === guild.id);
                const listing = data.listings.find((item) => item.guildId === guild.id);

                return (
                    <article key={guild.id} className={panel}>
                        <h3 className="font-serif text-xl text-[#edf4f5]">{guild.name}</h3>

                        {application && (
                            <p className="mt-2 text-xs text-[#d0b16b]">
                                Application: {application.status}
                            </p>
                        )}

                        {listing ? (
                            <>
                                <p className="mt-3 text-sm text-[#a5b8c4]">
                                    {listing.description || "No description currently published."}
                                </p>

                                <label className="mt-5 block text-xs text-[#8fa9b9]">
                                    Propose a new description
                                </label>

                                <textarea
                                    maxLength={1000}
                                    rows={3}
                                    value={descriptions[guild.id] ?? ""}
                                    onChange={(event) => setDescriptions((current) => ({
                                        ...current,
                                        [guild.id]: event.target.value
                                    }))}
                                    placeholder="Describe your community..."
                                    className={field}
                                />

                                <button
                                    className={`${button} mt-3`}
                                    disabled={!!busy || (descriptions[guild.id] ?? "").trim().length === 0}
                                    onClick={() => void submitRevision(guild.id)}
                                >
                                    {busy === guild.id ? "Submitting..." : "Submit revision"}
                                </button>

                                {listing.revisions.some((revision) => revision.status === "PENDING") && (
                                    <p className="mt-3 text-xs text-[#d0b16b]">
                                        A description revision is awaiting review.
                                    </p>
                                )}

                                {data.isGlobalOwner && (
                                    <div className="mt-5 border-t border-[#55778a]/25 pt-4">
                                        <p className="text-xs text-[#91a8b7]">
                                            Global Owner controls
                                        </p>
                                        <button
                                            className="mt-3 rounded-full border border-red-400/40 px-4 py-2 text-xs text-red-300 transition hover:border-red-400 hover:bg-red-400/10 disabled:opacity-40"
                                            disabled={!!busy}
                                            onClick={() => void deleteListing(guild)}
                                        >
                                            {busy === guild.id ? "Removing..." : "Remove listing"}
                                        </button>
                                    </div>
                                )}
                            </>
                        ) : (
                            <p className="mt-3 text-sm text-[#91a8b7]">
                                This server does not have an approved public listing yet.
                            </p>
                        )}
                    </article>
                );
            })}

            {data.isGlobalOwner && (
                <div className="space-y-6 border-t border-[#55778a]/25 pt-8">
                    <h2 className="font-serif text-2xl text-[#edf4f5]">Global Owner Review</h2>

                    <textarea
                        rows={2}
                        maxLength={500}
                        value={note}
                        onChange={(event) => setNote(event.target.value)}
                        placeholder="Optional review note..."
                        className={field}
                    />

                    {[
                        ...data.pendingApplications.map((item) => ({
                            ...item,
                            type: "application" as const
                        })),
                        ...data.pendingRevisions.map((item) => ({
                            ...item,
                            type: "revision" as const
                        }))
                    ].map((item) => (
                        <article key={`${item.type}-${item.id}`} className={panel}>
                            <p className="text-xs uppercase tracking-wider text-[#79d9e9]">
                                {item.type}
                            </p>
                            <h3 className="mt-2 font-serif text-xl text-[#edf4f5]">
                                {item.guildName}
                            </h3>

                            {"proposedDescription" in item && (
                                <p className="mt-2 text-sm text-[#a5b8c4]">
                                    Proposed: {item.proposedDescription || "No description"}
                                </p>
                            )}

                            <div className="mt-4 flex flex-wrap gap-3">
                                <button
                                    className={button}
                                    disabled={!!busy}
                                    onClick={() => void review(item.type, item.id, "APPROVED")}
                                >
                                    Approve
                                </button>
                                <button
                                    className={button}
                                    disabled={!!busy}
                                    onClick={() => void review(item.type, item.id, "REJECTED")}
                                >
                                    Reject
                                </button>
                            </div>
                        </article>
                    ))}

                    {data.pendingApplications.length + data.pendingRevisions.length === 0 && (
                        <p className="text-sm text-[#91a8b7]">There are no pending reviews.</p>
                    )}
                </div>
            )}
        </section>
    );
}
