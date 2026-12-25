
"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { globalSystems } from "@/app/data/plugins";

const guideSections = [
  {
    title: "Getting Started",
    description:
      "New to Quill & Ink? Start here. Learn how to add the bot, get it ready, and begin using it in your server.",
    href: "/docs/getting-started",
    label: "A first visit",
    keywords: "setup invite installation configuration beginner",
  },
  {
    title: "Basic & Premium",
    description:
      "Understand the difference between Basic and Premium, what each tier includes, and how access works.",
    href: "/docs/tiers",
    label: "Plans and access",
    keywords: "basic premium subscription features plans access pricing",
  },
  {
    title: "Commands",
    description:
      "Find the commands you need, understand their options, and learn how to use them with examples.",
    href: "/docs/commands",
    label: "The command library",
    keywords: "slash commands usage examples arguments permissions",
  },
];

const helpTopics = [
  {
    title: "Setting up your server",
    description:
      "Learn the first steps after inviting Quill & Ink and preparing it for your community.",
    href: "/docs/getting-started",
    keywords: "setup permissions invite configuration",
  },
  {
    title: "Understanding Premium",
    description:
      "Find out how tiers work and what changes when your server has Premium access.",
    href: "/docs/tiers",
    keywords: "premium basic upgrade subscription",
  },
  {
    title: "Finding the right command",
    description:
      "Learn where to find commands and how to understand their usage.",
    href: "/docs/commands",
    keywords: "commands slash help usage",
  },
];

const systemDetails: Record<
  string,
  {
    introduction: string;
    sections: { title: string; description: string }[];
    note?: string;
    keywords: string;
  }
> = {
  "global-collaboration": {
    introduction:
      "Bring communities together without requiring their members to join the same Discord server. Global Collaboration gives server administrators a way to discover and communicate with other communities.",
    sections: [
      {
        title: "Create an invitation",
        description:
          "Use /collab to publish a collaboration invitation. You can introduce your server, explain what you're looking for, and share the details of your proposed collaboration.",
      },
      {
        title: "Let other communities join",
        description:
          "The invitation is shared with servers using Quill & Ink. An administrator from another interested server can choose to join your collaboration.",
      },
      {
        title: "Get connected",
        description:
          "When another server joins, Quill & Ink creates a private communication channel for the participating administrators and notifies them.",
      },
      {
        title: "Communicate across servers",
        description:
          "Messages sent by the participating administrators are relayed between their servers. This lets both communities coordinate without their administrators having to join each other's servers.",
      },
    ],
    note:
      "The relay is for text messages. Attachments and embeds are not relayed between participating servers.",
    keywords:
      "collaboration collab invite invitation communities servers administrators join private channel communication relay messages",
  },

  inkbank: {
    introduction:
      "InkBank is a shared community fund associated with each server. It gives a server a Nickel balance connected to its membership, helping communities build a fund as they grow.",
    sections: [
      {
        title: "A fund for your server",
        description:
          "Each server has its own InkBank balance. It is separate from the Nickel held in individual members' wallets.",
      },
      {
        title: "How the allocation works",
        description:
          "When a member joins, up to 10,000 Nickel is allocated to the server's InkBank through the Quill Bank. The allocation is based on the number of members in the server.",
      },
      {
        title: "When members leave",
        description:
          "When a member leaves, their allocated amount can be returned, up to 10,000 Nickel. If the available amount is lower, the remaining shortfall is tracked.",
      },
    ],
    note:
      "InkBank is a community fund, not a separate source of newly created Nickel. Its balance is tied to the server's membership.",
    keywords:
      "inkbank nickel community fund server balance members joining leaving allocation quill bank",
  },

  communitynetwork: {
    introduction:
      "Community Network is a public server discovery platform that brings communities using Quill & Ink together. Visitors can explore listed servers, learn about different communities, and join the ones that interest them.",
    sections: [
      {
        title: "Discover communities",
        description:
          "Browse the Community Network on the Quill & Ink website to explore participating Discord servers and find communities that match your interests.",
      },
      {
        title: "Submit your server",
        description:
          "Server owners, Administrators, and members with Manage Server permission can use /community add to submit their server for review.",
      },
      {
        title: "Check your application",
        description:
          "Use /community view to check your submission status and read any review notes. Rejected applications can be submitted again.",
      },
      {
        title: "A network for everyone",
        description:
          "Once approved, your server can appear in the public Community Network, where visitors can discover it and join through its Discord invite.",
      },
    ],
    note:
      "Community commands are globally available and cannot be disabled. Submissions are reviewed before appearing publicly.",
    keywords:
      "community network server discovery find servers explore join submit listing community add community view administrators manage server",
  },
};

// Add Community Network here so it appears even if it isn't registered
// in the globalSystems array inside plugins.ts.
const documentationSystems = [
  ...globalSystems.filter(
    (system) =>
      system.id !== "communitynetwork" &&
      system.id !== "community-network",
  ),
  {
    id: "communitynetwork",
    name: "Community Network",
    description:
      "Discover Discord communities, explore server listings, and help others find your community.",
    tag: "Community",
  },
];

export default function DocsPage() {
  const [search, setSearch] = useState("");
  const [expandedSystems, setExpandedSystems] = useState<string[]>([]);
  const normalizedSearch = search.trim().toLowerCase();

  const filteredGuides = useMemo(() => {
    if (!normalizedSearch) return guideSections;

    return guideSections.filter((guide) =>
      [guide.title, guide.description, guide.label, guide.keywords]
        .join(" ")
        .toLowerCase()
        .includes(normalizedSearch),
    );
  }, [normalizedSearch]);

  const filteredSystems = useMemo(() => {
    if (!normalizedSearch) return documentationSystems;

    return documentationSystems.filter((system) => {
      const details = systemDetails[system.id];

      return [
        system.name,
        system.description,
        system.tag,
        details?.introduction,
        details?.keywords,
        ...(details?.sections.map(
          (section) => `${section.title} ${section.description}`,
        ) ?? []),
      ]
        .join(" ")
        .toLowerCase()
        .includes(normalizedSearch);
    });
  }, [normalizedSearch]);

  const filteredHelpTopics = useMemo(() => {
    if (!normalizedSearch) return helpTopics;

    return helpTopics.filter((topic) =>
      `${topic.title} ${topic.description} ${topic.keywords}`
        .toLowerCase()
        .includes(normalizedSearch),
    );
  }, [normalizedSearch]);

  const hasResults =
    filteredGuides.length > 0 ||
    filteredSystems.length > 0 ||
    filteredHelpTopics.length > 0;

  function toggleSystem(id: string) {
    setExpandedSystems((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    );
  }

  return (
    <main className="min-h-screen text-white">
      <div className="mx-auto max-w-7xl px-5 pb-24 pt-8 sm:px-8 sm:pt-10 lg:px-12">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center gap-3 rounded-lg px-4 py-2.5 text-sm text-slate-300 transition-colors duration-500 hover:bg-white/[0.05] hover:text-white active:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200/70"
        >
          <span aria-hidden="true">←</span>
          Back to home
        </Link>

        <header className="mx-auto mt-16 max-w-4xl text-center sm:mt-20">
          <h1 className="font-serif text-5xl leading-tight text-white sm:text-6xl lg:text-7xl">
            A little help
            <span className="block text-cyan-200">along the way</span>
          </h1>

          <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
            Whether you're setting up your server, learning a command, or
            wondering how a feature works, you'll find the answers and
            explanations here.
          </p>

          <div className="mx-auto mt-10 max-w-2xl text-left">
            <label
              htmlFor="docs-search"
              className="mb-3 block text-sm font-medium text-slate-300"
            >
              Search the documentation
            </label>

            <input
              id="docs-search"
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="What would you like to know?"
              className="min-h-12 w-full rounded-lg border border-white/10 bg-white/[0.035] px-4 py-3 text-sm text-white outline-none transition-colors duration-500 placeholder:text-slate-500 hover:border-white/20 focus:border-cyan-200/50 focus:bg-white/[0.05] focus:ring-2 focus:ring-cyan-200/10 sm:text-base"
            />

            <div className="mt-3 flex min-h-8 items-center justify-between gap-4">
              <p className="text-xs text-slate-500">
                Search guides, commands, and global systems.
              </p>

              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  className="inline-flex min-h-9 items-center justify-center rounded-lg px-3 py-2 text-sm text-cyan-200 transition-colors duration-300 hover:bg-cyan-200/[0.07] hover:text-cyan-100 active:bg-cyan-200/[0.12] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200/70"
                >
                  Clear search
                </button>
              )}
            </div>
          </div>
        </header>

        <section className="mt-24">
          <div className="mb-9 max-w-2xl">
            <h2 className="font-serif text-3xl sm:text-4xl">
              Let's take it one step at a time
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-400">
              You don't need to know everything at once. Start with the guide
              that matches what you're trying to do.
            </p>
          </div>

          <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {filteredGuides.map((guide) => (
              <Link
                key={guide.title}
                href={guide.href}
                className="group -mx-5 flex h-full flex-col rounded-lg p-5 transition-colors duration-500 hover:bg-white/[0.035] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200/70"
              >
                <h3 className="font-serif text-2xl text-white transition-colors duration-500 group-hover:text-cyan-100">
                  {guide.title}
                </h3>

                <p className="mt-3 flex-1 text-sm leading-7 text-slate-400">
                  {guide.description}
                </p>

                <span className="mt-6 inline-flex min-h-11 items-center gap-3 self-start rounded-lg bg-cyan-200/[0.08] px-4 py-2.5 text-sm font-medium text-cyan-200 transition-colors duration-500 group-hover:bg-cyan-200/[0.14] group-hover:text-cyan-100">
                  Read this guide
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-500 group-hover:translate-x-1"
                  >
                    →
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-28">
          <div className="mb-7 max-w-2xl">
            <h2 className="font-serif text-3xl sm:text-4xl">
              Common things to learn
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-400">
              A few useful starting points for everyday questions. Each guide
              explains things in simple steps.
            </p>
          </div>

          <div className="max-w-5xl">
            {filteredHelpTopics.map((topic) => (
              <Link
                key={topic.title}
                href={topic.href}
                className="group flex min-h-24 items-center justify-between gap-5 rounded-lg px-4 py-5 transition-colors duration-500 hover:bg-white/[0.035] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200/70"
              >
                <div className="min-w-0">
                  <h3 className="font-medium text-slate-100 transition-colors duration-500 group-hover:text-cyan-200">
                    {topic.title}
                  </h3>
                  <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400">
                    {topic.description}
                  </p>
                </div>

                <span
                  aria-hidden="true"
                  className="shrink-0 text-lg text-cyan-200/70 transition-transform duration-500 group-hover:translate-x-1"
                >
                  →
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-28" id="global-systems">
          <div className="mb-9 max-w-2xl">
            <h2 className="font-serif text-3xl sm:text-4xl">
              More than one community
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-400">
              Some features connect communities or help a server grow its
              shared resources. Open a system to learn what it does and how
              it works.
            </p>
          </div>

          <div className="max-w-5xl">
            {filteredSystems.map((system) => {
              const details = systemDetails[system.id];
              const isExpanded = expandedSystems.includes(system.id);
              const panelId = `system-panel-${system.id}`;

              return (
                <article
                  key={system.id}
                  className="border-t border-amber-200/20 last:border-b"
                >
                  <button
                    type="button"
                    onClick={() => toggleSystem(system.id)}
                    aria-expanded={isExpanded}
                    aria-controls={panelId}
                    className="group flex min-h-24 w-full items-center justify-between gap-5 rounded-lg px-4 py-5 text-left transition-colors duration-500 hover:bg-amber-200/[0.035] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-amber-200/60"
                  >
                    <div className="min-w-0">
                      <h3 className="font-serif text-xl text-white transition-colors duration-500 group-hover:text-amber-100 sm:text-2xl">
                        {system.name}
                      </h3>

                      <p className="mt-2 max-w-2xl text-sm leading-7 text-slate-400">
                        {system.description}
                      </p>
                    </div>

                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-xl text-amber-200 transition-[background-color,transform] duration-500 group-hover:bg-amber-200/[0.08] ${
                        isExpanded ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    >
                      ⌄
                    </span>
                  </button>

                  <div
                    id={panelId}
                    aria-hidden={!isExpanded}
                    className={`grid transition-[grid-template-rows,opacity] duration-500 ease-in-out ${
                      isExpanded
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="pb-8 pl-4 pr-4 sm:pl-8">
                        {details ? (
                          <>
                            <p className="max-w-3xl text-sm leading-7 text-slate-300">
                              {details.introduction}
                            </p>

                            <div className="mt-7 grid gap-x-10 gap-y-7 sm:grid-cols-2">
                              {details.sections.map((item) => (
                                <div key={item.title}>
                                  <h4 className="font-medium text-slate-100">
                                    {item.title}
                                  </h4>
                                  <p className="mt-2 text-sm leading-7 text-slate-400">
                                    {item.description}
                                  </p>
                                </div>
                              ))}
                            </div>

                            {details.note && (
                              <p className="mt-7 max-w-3xl text-sm leading-7 text-amber-100/75">
                                {details.note}
                              </p>
                            )}
                          </>
                        ) : (
                          <p className="text-sm leading-7 text-slate-400">
                            {system.description}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {!hasResults && (
          <div className="mt-16 py-14 text-center">
            <h2 className="font-serif text-2xl text-white">
              We couldn't find that just yet
            </h2>

            <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-slate-400">
              Try another word or clear your search to see all the guides.
            </p>

            <button
              type="button"
              onClick={() => setSearch("")}
              className="mt-6 inline-flex min-h-11 items-center justify-center gap-3 rounded-lg bg-cyan-200 px-5 py-3 text-sm font-semibold text-[#061525] transition-colors duration-500 hover:bg-cyan-100 active:bg-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-100 focus-visible:ring-offset-2 focus-visible:ring-offset-[#081827]"
            >
              Show all guides
              <span aria-hidden="true">→</span>
            </button>
          </div>
        )}

        <section className="mt-28 border-t border-white/10 py-14 sm:py-16">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-serif text-3xl leading-tight sm:text-4xl">
              Every question deserves a clear answer
            </h2>

            <p className="mt-5 text-sm leading-7 text-slate-300">
              Take your time, explore the guides, and learn Quill &amp; Ink at
              your own pace. There's no need to figure it all out in one go.
            </p>

            <Link
              href="/docs/getting-started"
              className="group mt-8 inline-flex min-h-11 items-center justify-center gap-3 rounded-lg bg-cyan-200 px-5 py-3 text-sm font-semibold text-[#061525] transition-colors duration-500 hover:bg-cyan-100 active:bg-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-100 focus-visible:ring-offset-2 focus-visible:ring-offset-[#081827]"
            >
              Start with the basics
              <span
                aria-hidden="true"
                className="transition-transform duration-500 group-hover:translate-x-1"
              >
                →
              </span>
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
