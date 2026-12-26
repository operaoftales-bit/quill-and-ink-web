
"use client";

import { useCallback, useEffect, useState } from "react";

type Giveaway = {
    id: string;
    name: string;
    description: string | null;
    prize: string;
    status: "DRAFT" | "ACTIVE" | "ENDED" | "CANCELLED";
    startsAt: string | null;
    endsAt: string | null;
    createdAt: string;
    winnerServerId: string | null;
    winnerGuildId: string | null;
    winnerGuildName: string | null;
    winnerEntries: number | null;
    winnerDrawnAt: string | null;
    winnerDrawnBy: string | null;
};

const inputStyle =
    "w-full rounded-lg border border-white/10 bg-[#091a2a] px-4 py-3 text-sm text-white outline-none transition-colors duration-500 focus:border-cyan-300/60";

const buttonStyle =
    "inline-flex min-h-10 items-center justify-center rounded-lg border px-4 py-2 text-sm font-medium transition-all duration-700 ease-in-out hover:-translate-y-0.5 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-50";

export default function GiveawayManager() {
    const [giveaways, setGiveaways] = useState<Giveaway[]>([]);
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [prize, setPrize] = useState("");
    const [duration, setDuration] = useState("7");
    const [loading, setLoading] = useState(true);
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    const loadGiveaways = useCallback(async () => {
        try {
            setError("");

            const response = await fetch("/api/giveaway/manage", {
                cache: "no-store",
            });
            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || "Unable to load campaigns.");
            }

            setGiveaways(data.giveaways);
        } catch (err) {
            setError(
                err instanceof Error ? err.message : "Unable to load campaigns."
            );
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        void loadGiveaways();
    }, [loadGiveaways]);

    useEffect(() => {
        const activeGiveaway = giveaways.find(
            (giveaway) => giveaway.status === "ACTIVE" && giveaway.endsAt
        );

        if (!activeGiveaway?.endsAt) return;

        const endTime = new Date(activeGiveaway.endsAt).getTime();

        if (!Number.isFinite(endTime)) return;

        const timeout = window.setTimeout(
            () => void loadGiveaways(),
            Math.max(0, endTime - Date.now() + 1000)
        );

        return () => window.clearTimeout(timeout);
    }, [giveaways, loadGiveaways]);

    useEffect(() => {
        function refreshWhenVisible() {
            if (document.visibilityState === "visible") {
                void loadGiveaways();
            }
        }

        window.addEventListener("focus", refreshWhenVisible);
        document.addEventListener("visibilitychange", refreshWhenVisible);

        return () => {
            window.removeEventListener("focus", refreshWhenVisible);
            document.removeEventListener(
                "visibilitychange",
                refreshWhenVisible
            );
        };
    }, [loadGiveaways]);

    async function performAction(
        action: "create" | "activate" | "end" | "draw",
        giveawayId?: string
    ) {
        if (action === "end") {
            if (
                !window.confirm(
                    "End this giveaway now? Participants will no longer be able to earn entries or register."
                )
            ) return;
        }

        if (action === "draw") {
            const giveaway = giveaways.find((item) => item.id === giveawayId);

            if (
                !giveaway ||
                giveaway.status !== "ENDED" ||
                giveaway.winnerDrawnAt
            ) return;

            if (
                !window.confirm(
                    `Draw the winner for "${giveaway.name}" now? This is permanent and cannot be repeated.`
                )
            ) return;
        }

        const durationDays = Number(duration);

        if (
            action === "create" &&
            (!Number.isInteger(durationDays) ||
                durationDays < 1 ||
                durationDays > 90)
        ) {
            setError("Campaign duration must be between 1 and 90 days.");
            return;
        }

        setBusy(true);
        setError("");
        setMessage("");

        try {
            const response = await fetch("/api/giveaway/manage", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    action,
                    giveawayId,
                    name,
                    description,
                    prize,
                    durationDays,
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.error || "The action could not be completed."
                );
            }

            setMessage(
                action === "draw" && data.winner
                    ? `Winner drawn: ${data.winner.guildName} with ${data.winner.entries} entries.`
                    : data.message || "Campaign updated."
            );

            await loadGiveaways();
        } catch (err) {
            setError(
                err instanceof Error ? err.message : "Something went wrong."
            );
        } finally {
            setBusy(false);
        }
    }

    return (
        <div className="space-y-10">
            <div>
                <h2 className="font-serif text-2xl text-amber-100">
                    Giveaway Manager
                </h2>
                <p className="mt-2 text-sm leading-7 text-slate-400">
                    Create campaigns, manage entries, and select winners.
                </p>
            </div>

            <form
                className="max-w-2xl space-y-5"
                onSubmit={(event) => {
                    event.preventDefault();
                    void performAction("create");
                }}
            >
                <h3 className="font-serif text-xl text-white">
                    Create a campaign
                </h3>

                <div>
                    <label className="mb-2 block text-sm text-slate-300">
                        Campaign name
                    </label>
                    <input
                        className={inputStyle}
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                        maxLength={100}
                        required
                    />
                </div>

                <div>
                    <label className="mb-2 block text-sm text-slate-300">
                        Description
                    </label>
                    <textarea
                        className={inputStyle}
                        value={description}
                        onChange={(event) => setDescription(event.target.value)}
                        maxLength={1000}
                        rows={3}
                    />
                </div>

                <div>
                    <label className="mb-2 block text-sm text-slate-300">
                        Prize
                    </label>
                    <input
                        className={inputStyle}
                        value={prize}
                        onChange={(event) => setPrize(event.target.value)}
                        maxLength={200}
                        required
                    />
                </div>

                <div>
                    <label className="mb-2 block text-sm text-slate-300">
                        Campaign duration in days
                    </label>
                    <input
                        className={inputStyle}
                        type="number"
                        min={1}
                        max={90}
                        step={1}
                        value={duration}
                        onChange={(event) => setDuration(event.target.value)}
                        required
                    />
                </div>

                <button
                    type="submit"
                    disabled={
                        busy ||
                        !name.trim() ||
                        !prize.trim() ||
                        !Number.isInteger(Number(duration)) ||
                        Number(duration) < 1 ||
                        Number(duration) > 90
                    }
                    className={`${buttonStyle} border-cyan-300/40 bg-cyan-300/[0.08] text-cyan-100 hover:border-cyan-200 hover:bg-cyan-300/[0.15]`}
                >
                    {busy ? "Please wait..." : "Create draft"}
                </button>
            </form>

            {error && (
                <p role="alert" className="text-sm text-red-300">
                    {error}
                </p>
            )}

            {message && (
                <p role="status" className="text-sm text-cyan-200">
                    {message}
                </p>
            )}

            <div className="border-t border-white/[0.09] pt-8">
                <h3 className="font-serif text-xl text-white">
                    Campaign history
                </h3>

                {loading ? (
                    <p className="mt-5 text-sm text-slate-400">
                        Loading campaigns...
                    </p>
                ) : giveaways.length === 0 ? (
                    <p className="mt-5 text-sm text-slate-400">
                        No campaigns have been created yet.
                    </p>
                ) : (
                    <div className="mt-6 space-y-5">
                        {giveaways.map((giveaway) => (
                            <article
                                key={giveaway.id}
                                className="border-b border-white/[0.08] pb-5"
                            >
                                <div className="flex flex-wrap items-start justify-between gap-4">
                                    <div>
                                        <h4 className="text-base font-medium text-white">
                                            {giveaway.name}
                                        </h4>

                                        <p className="mt-1 text-sm text-slate-400">
                                            {giveaway.prize}
                                        </p>

                                        <p className="mt-2 text-xs text-slate-500">
                                            {giveaway.status}
                                            {giveaway.endsAt
                                                ? ` · Ends ${new Date(
                                                    giveaway.endsAt
                                                ).toLocaleString()}`
                                                : ""}
                                        </p>
                                    </div>

                                    <div className="flex flex-wrap gap-2">
                                        {giveaway.status === "DRAFT" && (
                                            <button
                                                type="button"
                                                disabled={busy}
                                                onClick={() =>
                                                    void performAction(
                                                        "activate",
                                                        giveaway.id
                                                    )
                                                }
                                                className={`${buttonStyle} border-amber-200/40 bg-amber-200/[0.08] text-amber-100 hover:bg-amber-200/[0.15]`}
                                            >
                                                Start giveaway
                                            </button>
                                        )}

                                        {giveaway.status === "ACTIVE" && (
                                            <button
                                                type="button"
                                                disabled={busy}
                                                onClick={() =>
                                                    void performAction(
                                                        "end",
                                                        giveaway.id
                                                    )
                                                }
                                                className={`${buttonStyle} border-red-300/30 text-red-200 hover:bg-red-300/[0.08]`}
                                            >
                                                End giveaway
                                            </button>
                                        )}

                                        {giveaway.status === "ENDED" &&
                                            !giveaway.winnerDrawnAt && (
                                                <button
                                                    type="button"
                                                    disabled={busy}
                                                    onClick={() =>
                                                        void performAction(
                                                            "draw",
                                                            giveaway.id
                                                        )
                                                    }
                                                    className={`${buttonStyle} border-amber-200/50 bg-amber-200/[0.09] text-amber-100 hover:border-amber-100 hover:bg-amber-200/[0.16]`}
                                                >
                                                    {busy
                                                        ? "Please wait..."
                                                        : "Draw winner"}
                                                </button>
                                            )}
                                    </div>
                                </div>

                                {giveaway.winnerDrawnAt && (
                                    <div className="mt-5 border-l-2 border-amber-200/60 pl-4">
                                        <p className="text-sm font-medium text-amber-200">
                                            Winning community
                                        </p>

                                        <h5 className="mt-2 font-serif text-2xl text-white">
                                            {giveaway.winnerGuildName}
                                        </h5>

                                        <p className="mt-2 text-sm text-slate-400">
                                            {giveaway.winnerEntries} winning
                                            entries
                                        </p>

                                        <p className="mt-1 text-xs text-slate-500">
                                            Drawn{" "}
                                            {new Date(
                                                giveaway.winnerDrawnAt
                                            ).toLocaleString()}
                                        </p>
                                    </div>
                                )}
                            </article>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
