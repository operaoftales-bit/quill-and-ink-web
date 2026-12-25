
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { commandKnowledge } from "@/app/data/commandKnowledge";

type CommandEntry = (typeof commandKnowledge)[number];

const documentedCommands: CommandEntry[] = commandKnowledge.filter(
  (command, index, array) =>
    array.findIndex((item) => item.name === command.name) === index
);

const categories = [
  "All",
  ...Array.from(new Set(documentedCommands.map((command) => command.category))),
];

const tiers = ["All", "Core", "Basic", "Premium"];

const cleanText = (value: string) => {
  const replacements: [RegExp, string][] = [
    [/\bdatabase\b/gi, "account information"],
    [/\bDB\b/g, "account information"],
    [/\bservice(s)?\b/gi, "feature"],
    [/\bhandler(s)?\b/gi, "system"],
    [/\bcallback(s)?\b/gi, "follow-up"],
    [/\btransaction(s)?\b/gi, "payment process"],
    [/\bephemeral\b/gi, "private"],
    [/\bcollector(s)?\b/gi, "interactive buttons"],
    [/\bpermission overwrite(s)?\b/gi, "channel permissions"],
    [/\bmoderation case\b/gi, "moderation record"],
    [/\bmoderation cases\b/gi, "moderation records"],
    [/\bchannel ID\b/gi, "channel"],
    [/\buser ID\b/gi, "user"],
    [/\bexecute(d|s)?\b/gi, "run"],
    [/\bconfigured\b/gi, "set up"],
    [/\bconfiguration\b/gi, "settings"],
    [/\binteraction\b/gi, "command"],
    [/\binteractions\b/gi, "commands"],
  ];

  let result = value;
  for (const [pattern, replacement] of replacements) {
    result = result.replace(pattern, replacement);
  }

  return result.replace(/\s+/g, " ").replace(/\s+([,.!?])/g, "$1").trim();
};

const cleanDetails = (details?: string[]) => {
  if (!details) return [];

  const hiddenPatterns = [
    /database/i, /\bDB\b/, /handler/i, /callback/i, /transaction/i,
    /collector/i, /permission overwrite/i, /partial success/i,
    /implementation/i, /internal/i, /method/i, /function/i,
    /execute method/i, /lifecycle/i, /cleanup callback/i,
    /interaction handler/i, /stores message/i, /saves .* ID/i,
    /creates .* record after/i, /record creation fails/i,
    /if .* fails/i, /logging failure/i,
  ];

  return details
    .filter((detail) => !hiddenPatterns.some((pattern) => pattern.test(detail)))
    .map(cleanText)
    .filter(Boolean);
};

function getCommandTier(command: CommandEntry) {
  const name = command.name.toLowerCase();

  const premiumCommands = [
    "anchor", "setbulletinchannel", "setbulletinemoji", "premium-ticket",
    "rob", "pressure", "pressure remove", "assistant-knowledge set",
    "assistant-knowledge delete", "assistant-knowledge get",
    "assistant-knowledge list", "assistant-personality set",
    "assistant-personality view", "giveaway", "summon channel",
    "summon user", "summon retrieve", "booster setup", "booster config enabled",
    "booster config role", "booster config role-clear",
    "booster config retain-role", "booster config card-channel",
    "booster config card-channel-clear", "booster config view",
    "booster rewards add", "booster rewards remove", "booster rewards list",
    "booster view", "booster preview", "booster leaderboard",
    "invites reward add", "invites reward remove", "invites reward list",
    "invites leaderboard", "invites preview",
  ];

  const basicCommands = [
    "daily", "card", "locker", "lockerdeposit", "lockerwithdraw", "pay",
    "birthday", "setreactionrole", "confessions", "confessionchanneladd",
    "leaderboard", "leveling", "autorole", "ban", "case", "clearwarn",
    "kick", "purge", "lock", "setmodlog", "slowmode", "unlock", "timeout",
    "untimeout", "warn", "ticket set channel", "ticket basic manage", "tcg",
    "tcg-remove", "store", "dice", "oddoreven", "rps", "slots",
    "russianroulette", "duel", "battleship", "tictactoe", "liesandties",
    "connectfour", "scramble", "logging", "welcome", "antiraid enable",
    "antiraid disable", "antiraid status", "antiraid configure",
    "antiraid quarantine-role", "verification set", "verification status",
    "verification reset", "verification disable", "honeypot set", "honeypot remove",
  ];

  if (premiumCommands.includes(name)) return "Premium";
  if (basicCommands.includes(name)) return "Basic";
  return "Core";
}

function CommandCard({ command }: { command: CommandEntry }) {
  const [expanded, setExpanded] = useState(false);
  const details = cleanDetails(command.details);
  const description = cleanText(command.description);
  const tier = getCommandTier(command);

  return (
    <article className="mb-4 break-inside-avoid overflow-hidden rounded-xl border border-white/10 bg-white/[0.025] transition-colors duration-500 hover:border-white/20 hover:bg-white/[0.04]">
      <button
        type="button"
        onClick={() => setExpanded((current) => !current)}
        className="w-full rounded-lg p-5 text-left outline-none transition-colors duration-300 hover:bg-white/[0.025] active:bg-white/[0.05] focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cyan-300/60 sm:p-6"
        aria-expanded={expanded}
      >
        <p className="text-sm text-white/45">
          {command.category}
          <span aria-hidden="true" className="mx-2 text-white/20">·</span>
          <span className={tier === "Premium" ? "text-amber-200" : tier === "Basic" ? "text-cyan-200" : "text-white/50"}>
            {tier}
          </span>
        </p>

        <div className="mt-3 flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h3 className="break-words font-serif text-xl text-white sm:text-2xl">
              /{command.name}
            </h3>
            <p className="mt-2 text-sm leading-7 text-white/60">
              {description}
            </p>
          </div>

          <span
            aria-hidden="true"
            className={`mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 text-lg text-white/55 transition-all duration-500 hover:border-cyan-300/30 hover:text-cyan-100 ${
              expanded ? "rotate-180" : ""
            }`}
          >
            ↓
          </span>
        </div>

        <p className="mt-4 text-sm text-white/45">
          {expanded ? "Show less" : "View details"}
        </p>
      </button>

      {expanded && (
        <div className="border-t border-white/[0.08] px-5 pb-6 pt-6 sm:px-6">
          <div>
            <h4 className="text-sm font-semibold text-white/80">How to use</h4>
            <div className="mt-3 overflow-x-auto rounded-lg bg-black/25 p-4">
              <code className="break-words text-sm leading-7 text-cyan-100">
                {command.usage}
              </code>
            </div>
          </div>

          {command.aliases && command.aliases.length > 0 && (
            <div className="mt-6">
              <h4 className="text-sm font-semibold text-white/80">Also known as</h4>
              <p className="mt-2 break-words text-sm leading-7 text-white/60">
                {command.aliases.map((alias) => `/${alias}`).join(" · ")}
              </p>
            </div>
          )}

          {details.length > 0 && (
            <div className="mt-6">
              <h4 className="text-sm font-semibold text-white/80">Good to know</h4>
              <ul className="mt-3 space-y-2">
                {details.map((detail, index) => (
                  <li
                    key={`${command.name}-${index}`}
                    className="flex gap-3 text-sm leading-7 text-white/65"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-300/65"
                    />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {command.example && (
            <div className="mt-6">
              <h4 className="text-sm font-semibold text-white/80">Example</h4>
              <div className="mt-3 space-y-4 rounded-lg bg-black/25 p-4">
                <div>
                  <p className="mb-1 text-xs text-white/40">You</p>
                  <p className="text-sm leading-7 text-cyan-100">
                    {cleanText(command.example.input)}
                  </p>
                </div>
                <div className="border-t border-white/[0.08] pt-4">
                  <p className="mb-1 text-xs text-white/40">Opera</p>
                  <p className="whitespace-pre-line text-sm leading-7 text-white/70">
                    {cleanText(command.example.response)}
                  </p>
                </div>
              </div>
            </div>
          )}

          {command.discordDemo && (
            <div className="mt-6">
              <h4 className="text-sm font-semibold text-white/80">Discord preview</h4>
              <div className="mt-3 overflow-hidden rounded-lg bg-[#202225]">
                <div
                  className="border-l-4 p-4"
                  style={{
                    borderColor: `#${command.discordDemo.color.toString(16).padStart(6, "0")}`,
                  }}
                >
                  <p className="text-xs text-white/45">
                    {cleanText(command.discordDemo.author)}
                  </p>
                  <h5 className="mt-2 font-semibold text-white">
                    {cleanText(command.discordDemo.title)}
                  </h5>
                  <p className="mt-2 whitespace-pre-line text-sm leading-6 text-white/75">
                    {cleanText(command.discordDemo.description)}
                  </p>

                  {command.discordDemo.fields && command.discordDemo.fields.length > 0 && (
                    <div className="mt-4 grid gap-3 sm:grid-cols-2">
                      {command.discordDemo.fields.map((field) => (
                        <div key={field.name}>
                          <p className="text-xs font-semibold text-white/55">
                            {cleanText(field.name)}
                          </p>
                          <p className="mt-1 whitespace-pre-line text-sm text-white/75">
                            {cleanText(field.value)}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}

                  {command.discordDemo.footer && (
                    <p className="mt-4 border-t border-white/10 pt-3 text-xs text-white/40">
                      {cleanText(command.discordDemo.footer)}
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </article>
  );
}

export default function CommandsPage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeTier, setActiveTier] = useState("All");

  const filteredCommands = useMemo(() => {
    const query = search.trim().toLowerCase();

    return documentedCommands.filter((command) => {
      const matchesSearch =
        !query ||
        command.name.toLowerCase().includes(query) ||
        command.description.toLowerCase().includes(query) ||
        command.category.toLowerCase().includes(query) ||
        command.usage.toLowerCase().includes(query) ||
        command.aliases?.some((alias) => alias.toLowerCase().includes(query));

      const matchesCategory =
        activeCategory === "All" || command.category === activeCategory;

      const matchesTier =
        activeTier === "All" || getCommandTier(command) === activeTier;

      return matchesSearch && matchesCategory && matchesTier;
    });
  }, [search, activeCategory, activeTier]);

  const totalCommands = documentedCommands.length;
  const hasFilters = Boolean(
    search || activeCategory !== "All" || activeTier !== "All"
  );

  const clearFilters = () => {
    setSearch("");
    setActiveCategory("All");
    setActiveTier("All");
  };

  const filterButtonStyle = (active: boolean, premium = false) =>
    `inline-flex min-h-11 items-center justify-center rounded-lg border px-4 py-2.5 text-sm transition-colors duration-300 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 ${
      premium
        ? "focus-visible:ring-amber-300/60"
        : "focus-visible:ring-cyan-300/60"
    } ${
      active
        ? premium
          ? "border-amber-300/40 bg-amber-300/[0.09] text-amber-100"
          : "border-cyan-300/35 bg-cyan-300/[0.08] text-cyan-100"
        : "border-white/10 bg-white/[0.02] text-white/55 hover:border-white/25 hover:bg-white/[0.045] hover:text-white/85"
    }`;

  return (
    <main className="min-h-screen text-white">
      <div className="mx-auto max-w-7xl px-5 pb-24 pt-16 sm:px-8 lg:px-10">
        <Link
          href="/"
          className="group mb-12 inline-flex min-h-11 items-center gap-3 text-sm text-white/60 transition-colors duration-700 hover:text-cyan-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
        >
          <span
            aria-hidden="true"
            className="transition-transform duration-700 group-hover:-translate-x-1"
          >
            ←
          </span>
          Back to Home
        </Link>

        <header className="max-w-3xl">
          <h1 className="font-serif text-4xl leading-tight text-white sm:text-5xl lg:text-6xl">
            The Command Library
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-white/60 sm:text-lg">
            Everything you need to know about Quill & Ink commands. Find a
            command, learn how to use it, and discover what it can do for your
            community.
          </p>
        </header>

        <div className="mt-12 grid gap-6 border-y border-white/10 py-7 sm:grid-cols-3 sm:gap-8">
          <div>
            <p className="text-sm text-white/45">Documented commands</p>
            <p className="mt-2 font-serif text-3xl tabular-nums text-white">
              {totalCommands}
            </p>
          </div>

          <div className="sm:border-l sm:border-white/10 sm:pl-8">
            <p className="text-sm text-white/45">Command categories</p>
            <p className="mt-2 font-serif text-3xl tabular-nums text-white">
              {categories.length - 1}
            </p>
          </div>

          <div className="sm:border-l sm:border-white/10 sm:pl-8">
            <p className="text-sm text-white/45">Library</p>
            <p className="mt-2 font-serif text-3xl text-white">One place</p>
          </div>
        </div>

        <section className="mt-14" aria-labelledby="command-search-heading">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2
                id="command-search-heading"
                className="font-serif text-2xl text-white sm:text-3xl"
              >
                Find your command
              </h2>
              <p className="mt-2 text-sm leading-7 text-white/45">
                Search by name, category, or what you want to do.
              </p>
            </div>

            <p
              className="text-sm tabular-nums text-white/40"
              aria-live="polite"
            >
              Showing {filteredCommands.length} of {totalCommands} commands
            </p>
          </div>

          <label className="mt-6 block">
            <span className="sr-only">Search commands</span>
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search commands..."
              className="min-h-12 w-full rounded-lg border border-white/10 bg-white/[0.035] px-4 py-3 text-sm text-white outline-none transition-colors duration-300 placeholder:text-white/30 hover:border-white/20 focus:border-cyan-300/45 focus:bg-white/[0.05] focus:ring-2 focus:ring-cyan-300/10"
            />
          </label>

          <div className="mt-7">
            <h3 className="mb-3 text-sm font-semibold text-white/75">
              Category
            </h3>

            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  aria-pressed={activeCategory === category}
                  onClick={() => setActiveCategory(category)}
                  className={filterButtonStyle(activeCategory === category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-white/[0.07] pt-6">
            <h3 className="mr-1 text-sm font-semibold text-white/75">
              Access
            </h3>

            {tiers.map((tier) => (
              <button
                key={tier}
                type="button"
                aria-pressed={activeTier === tier}
                onClick={() => setActiveTier(tier)}
                className={filterButtonStyle(
                  activeTier === tier,
                  tier === "Premium"
                )}
              >
                {tier}
              </button>
            ))}

            {hasFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="ml-auto inline-flex min-h-11 items-center justify-center rounded-lg px-4 py-2.5 text-sm text-cyan-200/80 transition-colors duration-300 hover:bg-cyan-300/[0.07] hover:text-cyan-100 active:bg-cyan-300/[0.12] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/60"
              >
                Clear filters <span aria-hidden="true" className="ml-2">×</span>
              </button>
            )}
          </div>

          {filteredCommands.length > 0 ? (
            <div className="mt-8 columns-1 gap-4 lg:columns-2">
              {filteredCommands.map((command) => (
                <CommandCard key={command.name} command={command} />
              ))}
            </div>
          ) : (
            <div className="mt-8 border-y border-white/10 py-14 text-center">
              <h3 className="font-serif text-2xl text-white">
                No commands found
              </h3>
              <p className="mt-3 text-sm leading-7 text-white/50">
                Try another search or choose a different category.
              </p>

              <button
                type="button"
                onClick={clearFilters}
                className="mt-6 inline-flex min-h-11 items-center justify-center gap-3 rounded-lg bg-cyan-200 px-5 py-3 text-sm font-semibold text-[#061525] transition-colors duration-300 hover:bg-cyan-100 active:bg-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-100 focus-visible:ring-offset-2 focus-visible:ring-offset-[#061525]"
              >
                Clear filters <span aria-hidden="true">→</span>
              </button>
            </div>
          )}
        </section>

        <section className="mt-20 border-t border-white/10 pt-10">
          <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <h2 className="font-serif text-3xl text-white sm:text-4xl">
                Your next chapter starts here.
              </h2>
              <p className="mt-4 text-sm leading-7 text-white/55">
                Start with the essentials, explore the available features, and
                build a community that feels like your own.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/docs/getting-started"
                className="inline-flex min-h-11 items-center justify-center gap-3 rounded-lg bg-cyan-200 px-5 py-3 text-sm font-semibold text-[#061525] transition-colors duration-300 hover:bg-cyan-100 active:bg-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-100 focus-visible:ring-offset-2 focus-visible:ring-offset-[#061525]"
              >
                Getting Started <span aria-hidden="true">→</span>
              </Link>

              <Link
                href="/docs/tiers"
                className="inline-flex min-h-11 items-center justify-center rounded-lg border border-white/15 px-5 py-3 text-sm text-white/75 transition-colors duration-300 hover:border-white/30 hover:bg-white/[0.05] hover:text-white active:bg-white/[0.09] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
              >
                Explore Tiers
              </Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
