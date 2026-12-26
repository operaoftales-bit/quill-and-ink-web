
"use client";

import { useCallback, useEffect, useState } from "react";

type Guild = {
    id: string;
    name: string;
    icon: string | null;
};

type Dashboard = {
    giveaway: {
        id: string;
        name: string;
        prize: string;
        endsAt: string | null;
    };
    server: {
        id: string;
        guildId: string;
        guildName: string;
        guildIcon: string | null;
        totalEntries: number;
    };
    representative: {
        id: string;
        discordUserId: string;
        username: string;
        avatar: string | null;
        baseEntries: number;
        joinedAt: string;
    };
    representatives: {
        discordUserId: string;
        username: string;
        avatar: string | null;
        baseEntries: number;
    }[];
};

type Props = {
    guilds: Guild[];
    supportServerMember: boolean;
};

async function apiRequest(
    url: string,
    method: "GET" | "POST",
    body?: Record<string, string>
) {
    const response = await fetch(url, {
        method,
        credentials: "same-origin",
        cache: "no-store",
        headers: body
            ? { "Content-Type": "application/json" }
            : undefined,
        body: body ? JSON.stringify(body) : undefined,
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
        throw new Error(data.error || "Something went wrong. Please try again.");
    }

    return data;
}

export default function GiveawayDashboard({
    guilds,
    supportServerMember,
}: Props) {
    const [dashboard, setDashboard] = useState<Dashboard | null>(null);
    const [loading, setLoading] = useState(true);
    const [busy, setBusy] = useState(false);
    const [selectedGuild, setSelectedGuild] = useState("");
    const [redeemCode, setRedeemCode] = useState("");
    const [generatedCode, setGeneratedCode] = useState("");
    const [message, setMessage] = useState("");

    const loadDashboard = useCallback(async () => {
        try {
            const data = await apiRequest(
                "/api/giveaway/dashboard",
                "GET"
            );

            setDashboard(data.registered ? data.dashboard : null);
        } catch (error) {
            setMessage(
                error instanceof Error
                    ? error.message
                    : "Unable to load your giveaway dashboard."
            );
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        void loadDashboard();
    }, [loadDashboard]);

    async function perform(action: () => Promise<void>) {
        setBusy(true);
        setMessage("");

        try {
            await action();
        } catch (error) {
            setMessage(
                error instanceof Error
                    ? error.message
                    : "Something went wrong. Please try again."
            );
        } finally {
            setBusy(false);
        }
    }

    async function copyGeneratedCode() {
        if (!generatedCode) return;

        try {
            if (!navigator.clipboard?.writeText) {
                throw new Error("Clipboard access is unavailable.");
            }

            await navigator.clipboard.writeText(generatedCode);
            setMessage("Code copied to your clipboard.");
        } catch {
            setMessage(
                "Unable to copy automatically. Please select the code and copy it manually."
            );
        }
    }

    async function registerServer() {
        if (!selectedGuild) {
            setMessage("Please select a Discord server.");
            return;
        }

        await perform(async () => {
            await apiRequest("/api/giveaway/register", "POST", {
                guildId: selectedGuild,
            });

            setMessage("Your server registration was successful.");
            await loadDashboard();
        });
    }

    async function claimSupportBonus() {
        await perform(async () => {
            await apiRequest("/api/giveaway/support-bonus", "POST");
            setMessage("Your support-server bonus has been claimed.");
            await loadDashboard();
        });
    }

    async function generateCode() {
        await perform(async () => {
            const data = await apiRequest(
                "/api/giveaway/redeem-codes/generate",
                "POST"
            );

            setGeneratedCode(data.code);
            setMessage("Your redeem code has been generated.");
        });
    }

    async function redeem() {
        await perform(async () => {
            await apiRequest(
                "/api/giveaway/redeem-codes/redeem",
                "POST",
                { code: redeemCode.trim().toUpperCase() }
            );

            setRedeemCode("");
            setMessage("Your code was redeemed successfully.");
            await loadDashboard();
        });
    }

    if (loading) {
        return (
            <p className="py-8 text-sm text-slate-400" role="status">
                Loading your giveaway dashboard...
            </p>
        );
    }

    return (
        <div>
            {message && (
                <p
                    role="status"
                    aria-live="polite"
                    className="mb-7 border-l-2 border-cyan-300 px-4 py-3 text-sm text-cyan-100"
                >
                    {message}
                </p>
            )}

            {!dashboard ? (
                <section className="max-w-3xl">
                    <h3 className="font-serif text-2xl text-white">
                        Register your community
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-slate-400">
                        Choose a server where you are the owner, an
                        administrator, or have Manage Server permission.
                        Each representative contributes two base entries.
                        A server can have up to three representatives.
                    </p>

                    {guilds.length > 0 ? (
                        <>
                            <label
                                htmlFor="giveaway-server"
                                className="mt-6 block text-sm text-slate-300"
                            >
                                Eligible Discord server
                            </label>

                            <select
                                id="giveaway-server"
                                value={selectedGuild}
                                onChange={(event) =>
                                    setSelectedGuild(event.target.value)
                                }
                                className="mt-3 min-h-12 w-full border border-white/15 bg-[#081827] px-4 text-sm text-white outline-none focus:border-cyan-300"
                            >
                                <option value="">Choose a server</option>
                                {guilds.map((guild) => (
                                    <option key={guild.id} value={guild.id}>
                                        {guild.name}
                                    </option>
                                ))}
                            </select>

                            <button
                                type="button"
                                disabled={busy || !selectedGuild}
                                onClick={registerServer}
                                className="mt-5 min-h-12 border border-[#d0b16b]/60 bg-[#d0b16b] px-6 text-sm font-semibold text-[#17120a] transition-colors duration-700 hover:bg-[#e2c98d] disabled:opacity-50"
                            >
                                {busy ? "Please wait..." : "Register my server"}
                            </button>
                        </>
                    ) : (
                        <p className="mt-6 text-sm text-slate-400">
                            No eligible servers found. Check your Discord
                            permissions and{" "}
                            <a
                                href="/api/auth/discord?returnTo=%2Fgiveaway"
                                className="text-cyan-200 underline underline-offset-4"
                            >
                                refresh your Discord login
                            </a>.
                        </p>
                    )}
                </section>
            ) : (
                <div className="grid gap-10 lg:grid-cols-2">
                    <section>
                        <p className="text-sm text-slate-500">
                            Registered community
                        </p>

                        <h3 className="mt-3 font-serif text-3xl text-white">
                            {dashboard.server.guildName}
                        </h3>

                        <div className="mt-8 border-y border-white/[0.09] py-7">
                            <p className="text-sm text-slate-400">
                                Total server entries
                            </p>
                            <p className="mt-2 font-serif text-5xl text-amber-200">
                                {dashboard.server.totalEntries}
                            </p>
                            <p className="mt-3 text-xs text-slate-500">
                                Entries are pooled for your entire server.
                            </p>
                        </div>

                        <h4 className="mt-7 text-sm font-semibold text-white">
                            Representatives
                        </h4>

                        <div className="mt-4 space-y-3">
                            {dashboard.representatives.map((person) => (
                                <div
                                    key={person.discordUserId}
                                    className="flex items-center justify-between border-b border-white/[0.07] py-3"
                                >
                                    <span className="text-sm text-slate-300">
                                        {person.username}
                                    </span>
                                    <span className="text-sm text-slate-500">
                                        {person.baseEntries} base entries
                                    </span>
                                </div>
                            ))}
                        </div>

                        <p className="mt-4 text-xs text-slate-500">
                            {dashboard.representatives.length} / 3 representatives
                        </p>
                    </section>

                    <section>
                        <h3 className="font-serif text-2xl text-white">
                            Bonus entries
                        </h3>

                        <div className="mt-6 border-t border-white/[0.09] py-6">
                            <h4 className="font-semibold text-white">
                                Support server
                            </h4>

                            <p className="mt-2 text-sm leading-7 text-slate-400">
                                Join Quill &amp; Ink's support server.
                                Each representative can claim this bonus once.
                            </p>

                            <a
                                href="https://discord.gg/3qbKqxBJDa"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-4 inline-block text-sm text-cyan-200 underline underline-offset-4"
                            >
                                Join support server
                            </a>

                            {supportServerMember ? (
                                <button
                                    type="button"
                                    disabled={busy}
                                    onClick={claimSupportBonus}
                                    className="mt-5 block min-h-11 border border-cyan-300/40 px-5 text-sm text-cyan-100 transition-colors duration-700 hover:border-cyan-200 hover:bg-cyan-300/[0.08] disabled:opacity-50"
                                >
                                    {busy ? "Please wait..." : "Claim +1 entry"}
                                </button>
                            ) : (
                                <a
                                    href="/api/auth/discord?returnTo=%2Fgiveaway"
                                    className="mt-5 inline-block text-sm text-cyan-200 underline underline-offset-4"
                                >
                                    Refresh Discord verification
                                </a>
                            )}
                        </div>

                        <div className="border-t border-white/[0.09] py-6">
                            <h4 className="font-semibold text-white">
                                Redeem codes
                            </h4>

                            <p className="mt-2 text-sm leading-7 text-slate-400">
                                Generate a code to give another server +1 entry.
                                Redeem another server's code to earn +1 entry
                                for your own server.
                            </p>

                            <button
                                type="button"
                                disabled={busy}
                                onClick={generateCode}
                                className="mt-5 min-h-11 border border-[#d0b16b]/50 px-5 text-sm text-amber-100 transition-colors duration-700 hover:border-[#ead5a2] hover:bg-[#d0b16b]/[0.08] disabled:opacity-50"
                            >
                                Generate code
                            </button>

                            {generatedCode && (
                                <div className="mt-4 flex flex-wrap items-center gap-3">
                                    <code className="text-sm text-amber-200">
                                        {generatedCode}
                                    </code>
                                    <button
                                        type="button"
                                        onClick={() => void copyGeneratedCode()}
                                        className="text-xs text-slate-400 underline underline-offset-4 hover:text-white"
                                    >
                                        Copy code
                                    </button>
                                </div>
                            )}

                            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                                <input
                                    value={redeemCode}
                                    onChange={(event) =>
                                        setRedeemCode(
                                            event.target.value.toUpperCase()
                                        )
                                    }
                                    maxLength={40}
                                    placeholder="Enter a redeem code"
                                    aria-label="Redeem code"
                                    className="min-h-11 min-w-0 flex-1 border border-white/15 bg-transparent px-4 text-sm text-white outline-none focus:border-cyan-300"
                                />

                                <button
                                    type="button"
                                    disabled={busy || !redeemCode.trim()}
                                    onClick={redeem}
                                    className="min-h-11 border border-cyan-300/40 px-5 text-sm text-cyan-100 transition-colors duration-700 hover:border-cyan-200 hover:bg-cyan-300/[0.08] disabled:opacity-50"
                                >
                                    Redeem
                                </button>
                            </div>

                            <p className="mt-3 text-xs leading-6 text-slate-500">
                                Codes can only be used once between different
                                registered servers. Generation has a five-hour
                                cooldown.
                            </p>
                        </div>
                    </section>
                </div>
            )}
        </div>
    );
}
