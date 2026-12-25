
"use client";

import {
  useEffect,
  useRef,
  useState,
  type SyntheticEvent,
} from "react";
import Link from "next/link";
import {
  categories,
  plugins,
  globalSystems,
  type Plugin,
  type GlobalSystem,
} from "@/app/data/plugins";
import { commandKnowledge } from "@/app/data/commandKnowledge";

type DemoMessage = {
  id: string;
  role: "user" | "bot";
  content: string;
  timestamp: string;
  embed?: {
    color: number;
    author: string;
    title: string;
    description: string;
    fields: { name: string; value: string; inline?: boolean }[];
    footer?: string;
  };
};

function normalizeCommandName(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/-/g, " ")
    .replace(/\s+/g, " ");
}

/* Compact category artwork used only inside plugin cards. */
function PluginMark({ premium }: { premium: boolean }) {
  const accent = premium ? "#d0b16b" : "#73d9eb";

  return premium ? (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className="h-11 w-11 shrink-0 transition-transform duration-500 group-hover:scale-105 group-hover:-rotate-3">
      <path d="M13 23L23 31L32 13L41 31L51 23L46 46H18L13 23Z" stroke={accent} strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M18 51H46" stroke={accent} strokeWidth="1.7" strokeLinecap="round" />
      <circle cx="13" cy="19" r="3" fill={accent} />
      <circle cx="32" cy="9" r="3" fill={accent} />
      <circle cx="51" cy="19" r="3" fill={accent} />
      <path d="M32 35V42M28 38.5H36" stroke={accent} strokeWidth="1.5" strokeLinecap="round" opacity=".75" />
    </svg>
  ) : (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className="h-11 w-11 shrink-0 transition-transform duration-500 group-hover:scale-105 group-hover:rotate-2">
      <rect x="13" y="13" width="30" height="35" rx="5" stroke={accent} strokeWidth="1.6" />
      <path d="M21 23H35M21 30H35M21 37H31" stroke={accent} strokeWidth="1.6" strokeLinecap="round" />
      <path d="M43 25H47C49.2 25 51 26.8 51 29V47C51 49.2 49.2 51 47 51H29" stroke={accent} strokeWidth="1.6" strokeLinecap="round" />
      <path d="M47 13V19M44 16H50" stroke={accent} strokeWidth="1.5" strokeLinecap="round" opacity=".8" />
    </svg>
  );
}

function GlobalMark() {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className="h-11 w-11 shrink-0 transition-transform duration-700 group-hover:rotate-6 group-hover:scale-105">
      <circle cx="32" cy="32" r="21" stroke="#d0b16b" strokeOpacity=".7" strokeWidth="1.5" />
      <ellipse cx="32" cy="32" rx="9" ry="21" stroke="#73d9eb" strokeOpacity=".8" strokeWidth="1.4" />
      <path d="M12 25H52M12 39H52" stroke="#73d9eb" strokeOpacity=".65" strokeWidth="1.4" />
      <circle cx="32" cy="11" r="3.5" fill="#d0b16b" />
      <circle cx="51" cy="43" r="3.5" fill="#73d9eb" />
      <circle cx="13" cy="43" r="3.5" fill="#73d9eb" />
      <path d="M32 14V20M48 41L43 38M16 41L21 38" stroke="#d0b16b" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

function PluginCard({
  plugin,
  expanded,
  onToggle,
}: {
  plugin: Plugin;
  expanded: boolean;
  onToggle: () => void;
}) {
  const isPremium = plugin.tier === "Premium";
  const isUnavailable = plugin.status === "unavailable";
  const accent = isPremium ? "#d0b16b" : "#73d9eb";

  return (
    <article
      className={`group relative mb-4 inline-block w-full break-inside-avoid align-top transition-all duration-700 ease-in-out ${expanded ? "z-10" : ""
        }`}
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -inset-px rounded-xl opacity-0 blur-xl transition-opacity duration-700 ${expanded ? "opacity-100" : "group-hover:opacity-40"
          }`}
        style={{
          background: `radial-gradient(circle at 50% 0%, ${accent}22, transparent 72%)`,
        }}
      />

      <div
        className={`relative overflow-hidden rounded-xl border transition-all duration-700 ease-in-out ${expanded
            ? isPremium
              ? "border-[#d0b16b]/40 bg-[#0b1e2d] shadow-[0_18px_55px_rgba(0,0,0,0.22)]"
              : "border-[#73d9eb]/35 bg-[#0b1e2d] shadow-[0_18px_55px_rgba(0,0,0,0.22)]"
            : "border-[#6d89a3]/15 bg-[#071827]/75 hover:-translate-y-1 hover:border-[#6d89a3]/35 hover:bg-[#0a1d2b]"
          }`}
      >
        <div
          aria-hidden="true"
          className="absolute left-0 top-0 h-full w-[2px] opacity-0 transition-opacity duration-700 group-hover:opacity-100"
          style={{ backgroundColor: accent }}
        />

        <button
          type="button"
          aria-expanded={expanded}
          onClick={onToggle}
          className="flex min-h-[88px] w-full items-center gap-4 px-4 py-5 text-left transition-colors duration-500 hover:bg-white/[0.015] active:bg-white/[0.035] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#73d9eb]/70 sm:px-5"
        >
          <span
            className={`flex h-[58px] w-[58px] shrink-0 items-center justify-center rounded-xl border transition-colors duration-700 ${isPremium
                ? "border-[#d0b16b]/20 bg-[#d0b16b]/[0.06]"
                : "border-[#73d9eb]/15 bg-[#73d9eb]/[0.045]"
              }`}
          >
            <PluginMark premium={isPremium} />
          </span>

          <span className="min-w-0 flex-1">
            <span
              className={`block truncate text-base font-semibold transition-colors duration-700 ${isPremium
                  ? "text-[#f1f7ff] group-hover:text-[#e2c27d]"
                  : "text-[#f1f7ff] group-hover:text-[#a0eaf5]"
                }`}
            >
              {plugin.name}
            </span>

            <span className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#8198aa]">
              <span>{plugin.category}</span>

              {plugin.tag && (
                <>
                  <span aria-hidden="true" className="text-[#42596b]">·</span>
                  <span>{plugin.tag}</span>
                </>
              )}

              {isPremium && (
                <span className="font-medium text-[#d0b16b]">Premium</span>
              )}

              {isUnavailable && (
                <span className="text-[#8198aa]">Unavailable</span>
              )}
            </span>
          </span>

          <span
            aria-hidden="true"
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#6d89a3]/15 text-[#8198aa] transition-[transform,border-color,color,background-color] duration-500 group-active:scale-95 ${expanded
                ? isPremium
                  ? "rotate-180 border-[#d0b16b]/30 text-[#d0b16b]"
                  : "rotate-180 border-[#73d9eb]/30 text-[#73d9eb]"
                : "group-hover:border-[#6d89a3]/35 group-hover:text-[#dce8ef]"
              }`}
          >
            <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4">
              <path
                d="m5 7.5 5 5 5-5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </button>

        <div
          className={`grid transition-[grid-template-rows,opacity] duration-500 ease-in-out ${expanded
              ? "grid-rows-[1fr] opacity-100"
              : "grid-rows-[0fr] opacity-0"
            }`}
          aria-hidden={!expanded}
        >
          <div className="overflow-hidden">
            <div className="mx-5 border-t border-[#6d89a3]/15" />

            <div className="px-4 pb-5 pt-4 sm:px-5">
              {plugin.description && (
                <p className="max-w-xl text-sm leading-7 text-[#a2b5c5]">
                  {plugin.description}
                </p>
              )}

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                <span
                  className={`flex items-center gap-2 text-xs ${isUnavailable ? "text-[#8198aa]" : "text-[#91aabd]"
                    }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${isUnavailable ? "bg-[#8198aa]" : "bg-[#73d9a5]"
                      }`}
                  />
                  {isUnavailable
                    ? "Experience in preparation"
                    : "Available to explore"}
                </span>

                {isUnavailable ? (
                  <span className="text-xs text-[#718ba1]">Coming later</span>
                ) : (
                  <Link
                    href={`/explore/${plugin.id}`}
                    tabIndex={expanded ? 0 : -1}
                    className={`inline-flex min-h-10 items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold transition-[transform,gap,color,background-color] duration-300 hover:gap-3 active:translate-y-px active:scale-[.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b1e2d] ${isPremium
                        ? "text-[#d0b16b] hover:bg-[#d0b16b]/[0.08] hover:text-[#e5c980] focus-visible:ring-[#d0b16b]"
                        : "text-[#73d9eb] hover:bg-[#73d9eb]/[0.08] hover:text-[#a0eaf5] focus-visible:ring-[#73d9eb]"
                      }`}
                  >
                    Explore plugin <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

function GlobalSystemCard({
  system,
  expanded,
  onToggle,
}: {
  system: GlobalSystem;
  expanded: boolean;
  onToggle: () => void;
}) {
  const systemDetails: Record<
    string,
    {
      introduction: string;
      sections: { title: string; description: string }[];
      note?: string;
    }
  > = {
    "global-collaboration": {
      introduction:
        "Global Collaboration connects participating Discord communities, allowing their members to communicate across different servers through shared channels.",
      sections: [
        {
          title: "Create an invitation",
          description:
            "A community can create an invitation to open its Global Collaboration channel to other participating servers.",
        },
        {
          title: "Connect with other communities",
          description:
            "Other communities can join through an available invitation, bringing their own members into the shared experience.",
        },
        {
          title: "Stay connected",
          description:
            "Once connected, participating communities can communicate through their shared Global Collaboration channels.",
        },
        {
          title: "Relay messages",
          description:
            "Messages sent through the connected channels are relayed between participating communities, helping conversations reach beyond individual servers.",
        },
      ],
      note:
        "Global Collaboration relays text messages only. Attachments and embeds are not relayed.",
    },
    inkbank: {
      introduction:
        "InkBank is a shared community fund that gives participating servers a way to support their members through a collective allocation.",
      sections: [
        {
          title: "Community allocation",
          description:
            "When a member joins, the server can receive an allocation of up to 10,000 Nickel for that member.",
        },
        {
          title: "Returning allocations",
          description:
            "When a member leaves, their allocated amount is returned to the community fund.",
        },
        {
          title: "Managing shortfalls",
          description:
            "If the available fund cannot cover an allocation, the remaining shortfall is tracked rather than silently creating additional funds.",
        },
      ],
      note:
        "InkBank allocations are not newly created Nickel. They come from the community's available fund.",
    },

    "communitynetwork": {
      introduction:
        "Community Network is a public server discovery platform that helps people find Discord communities and allows participating servers to introduce themselves to a wider audience.",
      sections: [
        {
          title: "Discover communities",
          description:
            "Visitors can explore approved Discord server listings on the Quill & Ink website and find communities that interest them.",
        },
        {
          title: "Submit your server",
          description:
            "Server owners, Administrators and members with Manage Server permission can submit their server to the Community Network for review.",
        },
        {
          title: "Application tracking",
          description:
            "Server staff can check their submission status and view available review notes using the /community view command.",
        },
        {
          title: "Resubmit an application",
          description:
            "If an application is rejected, eligible server staff can make the necessary changes and submit it again.",
        },
        {
          title: "Join listed communities",
          description:
            "Visitors can explore approved server listings and use the available Discord invite to join a community.",
        },
      ],
      note:
        "Submitted servers are reviewed before appearing publicly. Community Network commands are globally available and cannot be disabled.",
    },

  };

  const details = systemDetails[system.id];

  return (
    <article
      className={`group relative mb-4 inline-block w-full break-inside-avoid overflow-hidden rounded-xl border align-top transition-all duration-700 ease-in-out ${expanded
          ? "border-[#d0b16b]/40 bg-[#0b1e2d] shadow-[0_18px_55px_rgba(0,0,0,0.22)]"
          : "border-[#6d89a3]/15 bg-[#071827]/75 hover:-translate-y-1 hover:border-[#d0b16b]/35 hover:bg-[#0a1d2b]"
        }`}
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -right-12 -top-16 h-40 w-40 rounded-full bg-[#d0b16b]/[0.07] blur-3xl transition-opacity duration-700 ${expanded ? "opacity-100" : "opacity-0 group-hover:opacity-100"
          }`}
      />

      <div className="relative flex items-start gap-4 px-4 py-5 sm:px-5">
        <div className="flex h-[58px] w-[58px] shrink-0 items-center justify-center rounded-xl border border-[#d0b16b]/20 bg-[#d0b16b]/[0.06]">
          <GlobalMark />
        </div>

        <div className="min-w-0 flex-1">
          <button
            type="button"
            aria-expanded={expanded}
            onClick={onToggle}
            className="flex min-h-[72px] w-full items-center justify-between gap-3 rounded-lg px-1 py-2 text-left transition-colors duration-500 hover:bg-white/[0.015] active:bg-white/[0.035] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#d0b16b]/75"
          >
            <span className="min-w-0">
              <span className="block truncate text-base font-semibold text-[#f1f7ff] transition-colors duration-700 group-hover:text-[#e2c27d]">
                {system.name}
              </span>

              <span className="mt-2 flex flex-wrap gap-3 text-xs text-[#91aabd]">
                <span className="text-[#d0b16b]">{system.tag}</span>
                <span>Global system</span>
              </span>
            </span>

            <span
              aria-hidden="true"
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#6d89a3]/15 text-[#8198aa] transition-[transform,border-color,color,background-color] duration-500 group-active:scale-95 ${expanded
                  ? "rotate-180 border-[#d0b16b]/30 text-[#d0b16b]"
                  : "group-hover:border-[#d0b16b]/30 group-hover:text-[#d0b16b]"
                }`}
            >
              <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4">
                <path
                  d="m5 7.5 5 5 5-5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </button>
        </div>
      </div>

      <div
        className={`grid transition-[grid-template-rows,opacity] duration-500 ease-in-out ${expanded
            ? "grid-rows-[1fr] opacity-100"
            : "grid-rows-[0fr] opacity-0"
          }`}
        aria-hidden={!expanded}
      >
        <div className="overflow-hidden">
          <div className="mx-5 border-t border-[#6d89a3]/15" />

          <div className="px-4 pb-6 pt-5 sm:px-5">
            <p className="max-w-2xl text-sm leading-7 text-[#a2b5c5]">
              {details?.introduction ?? system.description}
            </p>

            {details?.sections.map((section, index) => (
              <div
                key={section.title}
                className="mt-5 grid gap-2 sm:grid-cols-[32px_minmax(0,1fr)] sm:gap-3"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#d0b16b]/20 text-[10px] text-[#d0b16b]">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div>
                  <h3 className="text-sm font-semibold text-[#e5edf5]">
                    {section.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-6 text-[#91aabd]">
                    {section.description}
                  </p>
                </div>
              </div>
            ))}

            {details?.note && (
              <p className="mt-6 rounded-lg border border-[#d0b16b]/15 bg-[#d0b16b]/[0.04] px-4 py-3 text-xs leading-5 text-[#b9a77e]">
                <span className="font-semibold text-[#d0b16b]">
                  Important:
                </span>{" "}
                {details.note}
              </p>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

function CommandPlayground() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<DemoMessage[]>([]);
  const [previewMode, setPreviewMode] = useState<"live" | "demo">("live");

  const messagesContainerRef = useRef<HTMLDivElement>(null);
  const passiveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const resumeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const passiveIndexRef = useRef(0);
  const interactionRef = useRef(false);

  useEffect(() => {
    const container = messagesContainerRef.current;

    if (container) {
      container.scrollTop = container.scrollHeight;
    }
  }, [messages, input]);

  function getTimestamp() {
    return new Date().toLocaleTimeString([], {
      hour: "numeric",
      minute: "2-digit",
    });
  }

  function addMessage(
    userContent: string,
    botContent: string,
    embed?: DemoMessage["embed"],
    clearInput = true,
  ) {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    const timestamp = getTimestamp();

    setMessages((current) =>
      [
        ...current,
        {
          id: `${id}-user`,
          role: "user" as const,
          content: userContent,
          timestamp,
        },
        {
          id: `${id}-bot`,
          role: "bot" as const,
          content: botContent,
          timestamp: getTimestamp(),
          ...(embed ? { embed } : {}),
        },
      ].slice(-12),
    );

    if (clearInput) setInput("");
  }

  function runDemo(rawInput: string, clearInput = true) {
    const original = rawInput.trim().replace(/^\/+/, "");
    if (!original) return;

    const normalizedInput = normalizeCommandName(original);

    const candidates = commandKnowledge.flatMap((item) => [
      { command: item, name: item.name },
      ...(item.aliases ?? []).map((alias) => ({
        command: item,
        name: alias,
      })),
    ]);

    const matchedCandidate = candidates
      .map((candidate) => ({
        ...candidate,
        normalizedName: normalizeCommandName(candidate.name),
      }))
      .filter(
        (candidate) =>
          normalizedInput === candidate.normalizedName ||
          normalizedInput.startsWith(`${candidate.normalizedName} `),
      )
      .sort(
        (a, b) => b.normalizedName.length - a.normalizedName.length,
      )[0];

    const command = matchedCandidate?.command;
    const normalizedName = command
      ? normalizeCommandName(command.name)
      : "";
    const mode = matchedCandidate
      ? normalizedInput
        .slice(matchedCandidate.normalizedName.length)
        .trim()
      : "";

    if (!command) {
      const terms = original.toLowerCase().split(/\s+/).filter(Boolean);

      const matches = commandKnowledge
        .map((item) => {
          const searchable = [
            item.name,
            item.description,
            item.usage,
            item.category,
            ...(item.aliases ?? []),
            ...(item.details ?? []),
          ]
            .join(" ")
            .toLowerCase();

          const score = terms.reduce(
            (total, term) => total + (searchable.includes(term) ? 1 : 0),
            0,
          );

          return { item, score };
        })
        .filter((entry) => entry.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, 5);

      if (!matches.length) {
        addMessage(
          `/${original}`,
          commandKnowledge.length
            ? `No command knowledge matched "${original}". Try a command name such as /daily or search for a feature keyword.`
            : "The command preview is ready, but no command metadata has been added yet.",
          undefined,
          clearInput,
        );
        return;
      }

      addMessage(
        `/${original}`,
        [
          `Command knowledge · ${matches.length} result${matches.length === 1 ? "" : "s"}`,
          "",
          ...matches.flatMap(({ item }, index) => [
            `${index + 1}. /${item.name} — ${item.description}`,
            `Usage: ${item.usage}`,
            `Category: ${item.category}`,
            ...(item.aliases?.length
              ? [`Aliases: ${item.aliases.join(", ")}`]
              : []),
            ...(item.details?.length
              ? item.details.slice(0, 3).map((detail) => `• ${detail}`)
              : []),
            "",
          ]),
          "These are local website examples, not live Discord executions.",
        ].join("\n"),
        undefined,
        clearInput,
      );
      return;
    }

    const demo = command.discordDemo;

    if (demo) {
      if (
        normalizedName === "daily" &&
        (mode.includes("error") || mode.includes("claimed"))
      ) {
        const alreadyClaimed = mode.includes("claimed");

        const selectedError = alreadyClaimed
          ? undefined
          : demo.errors?.find((entry) =>
            mode.includes("bank")
              ? entry.condition.toLowerCase().includes("ink bank")
              : mode.includes("database")
                ? entry.condition.toLowerCase().includes("database")
                : mode.includes("server")
                  ? entry.condition.toLowerCase().includes("server")
                  : mode.includes("invalid")
                    ? entry.condition.toLowerCase().includes("invalid")
                    : entry.condition.toLowerCase().includes("unexpected"),
          ) ?? demo.errors?.[demo.errors.length - 1];

        if (alreadyClaimed) {
          addMessage(
            `/${original}`,
            "",
            {
              color: demo.color,
              author: demo.author,
              title: "✦ Already Claimed",
              description:
                "You've already collected today's reward, @user.\nCome back tomorrow to continue your streak.",
              fields: [
                {
                  name: "🔥 Current Streak",
                  value: "3 days",
                  inline: true,
                },
              ],
              footer:
                "“Keep showing up. Your story is still being written.”",
            },
            clearInput,
          );
        } else {
          addMessage(
            `/${original}`,
            selectedError?.response ??
            "❌ Something went wrong while processing your daily reward.",
            undefined,
            clearInput,
          );
        }
        return;
      }

      const values = {
        "{displayName}": "@user",
        "{reward}": "10",
        "{streak}": "1",
        "{streakPlural}": "",
        "{dailyQuote}":
          "Every new day is another page waiting to be written.",
      };

      const interpolate = (value: string) =>
        Object.entries(values).reduce(
          (result, [key, replacement]) =>
            result.split(key).join(replacement),
          value,
        );

      addMessage(
        `/${original}`,
        "",
        {
          color: demo.color,
          author: demo.author,
          title: demo.title,
          description: interpolate(demo.description),
          fields: (demo.fields ?? []).map((field) => ({
            ...field,
            value: interpolate(field.value),
          })),
          footer: demo.footer ? interpolate(demo.footer) : undefined,
        },
        clearInput,
      );
      return;
    }

    addMessage(
      `/${original}`,
      [
        command.description,
        `Usage: ${command.usage}`,
        `Category: ${command.category}`,
        ...(command.details ?? []).map((detail) => `• ${detail}`),
        ...(command.example
          ? [
            "",
            `Example: ${command.example.input}`,
            command.example.response,
          ]
          : []),
        "",
        "This is a local command preview. It does not execute the Discord command.",
      ].join("\n"),
      undefined,
      clearInput,
    );
  }

  function stopPassiveTimer() {
    if (passiveTimerRef.current !== null) {
      clearTimeout(passiveTimerRef.current);
      passiveTimerRef.current = null;
    }
  }

  function stopResumeTimer() {
    if (resumeTimerRef.current !== null) {
      clearTimeout(resumeTimerRef.current);
      resumeTimerRef.current = null;
    }
  }

  function schedulePassive() {
    stopPassiveTimer();
    if (interactionRef.current) return;

    const delay = 10000 + Math.floor(Math.random() * 5001);

    passiveTimerRef.current = setTimeout(() => {
      passiveTimerRef.current = null;
      if (interactionRef.current) return;

      const availableCommands = commandKnowledge.filter(
        (item) => item.name.trim().length > 0,
      );

      if (availableCommands.length > 0) {
        const command =
          availableCommands[
          passiveIndexRef.current % availableCommands.length
          ];
        passiveIndexRef.current += 1;
        runDemo(`/${command.name}`, false);
      } else {
        runDemo("/daily", false);
      }

      schedulePassive();
    }, delay);
  }

  function enterDemoMode() {
    interactionRef.current = true;
    setPreviewMode("demo");

    stopPassiveTimer();
    stopResumeTimer();

    resumeTimerRef.current = setTimeout(() => {
      resumeTimerRef.current = null;
      interactionRef.current = false;
      setPreviewMode("live");
      schedulePassive();
    }, 20000);
  }

  useEffect(() => {
    schedulePassive();

    return () => {
      stopPassiveTimer();
      stopResumeTimer();
    };
  }, []);

  function handleSubmit(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!input.trim()) return;

    enterDemoMode();
    runDemo(input);
  }

  function runExample(example: string) {
    enterDemoMode();
    runDemo(example);
  }

  function resetConversation() {
    enterDemoMode();
    setMessages([]);
    setInput("");
  }

  return (
    <section
      id="command-playground"
      className="relative z-10 scroll-mt-8 px-6 pb-20 pt-5"
    >
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 grid items-end gap-5 sm:grid-cols-[1fr_auto]">
          <div>
            <p className="text-xs font-medium text-[#73d9eb]">
              Try it yourself
            </p>
            <h2 className="mt-3 text-2xl font-semibold text-[#f4f8ff] sm:text-3xl">
              Step inside Quill &amp; Ink
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-7 text-[#91aabd]">
              Try a command and see a locally recreated response based on the
              command knowledge defined for this website.
            </p>
          </div>

          <div className="hidden items-center gap-2 pb-1 text-xs text-[#8198aa] sm:flex">
            <span className="h-1.5 w-1.5 rounded-full bg-[#73d9a5]" />
            Interactive local preview
          </div>
        </div>

        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute -inset-5 rounded-2xl bg-[radial-gradient(ellipse_at_center,rgba(115,217,235,0.07),transparent_68%)] blur-2xl"
          />

          <div className="relative overflow-hidden rounded-xl border border-[#6d89a3]/25 bg-[#071827]/90 shadow-[0_28px_90px_rgba(0,0,0,0.32)]">
            <div className="flex min-h-12 items-center justify-between gap-3 border-b border-[#6d89a3]/15 px-4 sm:px-5">
              <div className="flex min-w-0 items-center gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#73d9eb]/10 text-[10px] font-bold text-[#73d9eb]">
                  Q&I
                </span>
                <span className="truncate text-sm font-semibold text-[#f2f3f5]">
                  Quill &amp; Ink Preview
                </span>
              </div>

              <span className="flex shrink-0 items-center gap-2 text-[10px] text-[#91aabd]">
                <span
                  className={`h-1.5 w-1.5 rounded-full ${previewMode === "demo" ? "bg-[#d0b16b]" : "bg-[#73d9a5]"
                    }`}
                />
                {previewMode === "demo" ? "Demo mode" : "Passive preview"}
              </span>
            </div>

            <div className="flex min-w-0 flex-col bg-[#061321]/65">
              <header className="flex h-[58px] shrink-0 items-center justify-between gap-3 border-b border-[#6d89a3]/15 bg-[#091c2b]/55 px-4 sm:px-5">
                <div className="flex min-w-0 items-center gap-3">
                  <span aria-hidden="true" className="text-xl text-[#73d9eb]/75">
                    #
                  </span>
                  <div className="min-w-0">
                    <h3 className="truncate text-sm font-semibold text-[#f2f3f5]">
                      command-preview
                    </h3>
                    <p className="mt-0.5 truncate text-[10px] text-[#8198aa]">
                      Quill &amp; Ink · Local demo
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={resetConversation}
                  className="inline-flex min-h-10 shrink-0 items-center justify-center rounded-lg border border-transparent px-3 py-2 text-xs font-medium text-[#91aabd] transition-[transform,border-color,color,background-color] duration-300 hover:border-[#6d89a3]/25 hover:bg-[#6d89a3]/[0.08] hover:text-[#f4f8ff] active:scale-[.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#73d9eb]/70"
                >
                  Clear chat
                </button>
              </header>

              <div
                ref={messagesContainerRef}
                aria-label="Command preview messages"
                aria-live="polite"
                className="h-[340px] shrink-0 overflow-y-auto overscroll-contain sm:h-[390px] [scrollbar-color:#294353_#071827] [scrollbar-width:thin]"
              >
                <div className="flex min-h-full flex-col justify-end px-3 pb-4 pt-5 sm:px-5">
                  {messages.length === 0 ? (
                    <div className="my-auto flex flex-col items-center justify-center px-4 py-10 text-center">
                      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-[#73d9eb]/15 bg-[#73d9eb]/[0.07] text-2xl font-light text-[#73d9eb]">
                        #
                      </div>

                      <h4 className="text-base font-semibold text-[#f2f3f5]">
                        Welcome to #command-preview
                      </h4>

                      <p className="mt-2 max-w-sm text-xs leading-5 text-[#91aabd]">
                        {commandKnowledge.length
                          ? `${commandKnowledge.length} command${commandKnowledge.length === 1 ? "" : "s"} available. Try /daily or search for a command or feature.`
                          : "No command knowledge has been added yet. Add verified command metadata to commandKnowledge.ts to populate this preview."}
                      </p>

                      <div className="mt-5 flex flex-wrap justify-center gap-2">
                        {["/daily", "/daily claimed", "/daily error"].map(
                          (example) => (
                            <button
                              key={example}
                              type="button"
                              onClick={() => runExample(example)}
                              className="inline-flex min-h-10 items-center justify-center rounded-md border border-[#73d9eb]/15 bg-[#73d9eb]/[0.06] px-4 py-2.5 text-xs font-medium text-[#a8dce5] transition-[transform,border-color,background-color,color] duration-300 hover:-translate-y-0.5 hover:border-[#73d9eb]/45 hover:bg-[#73d9eb]/15 hover:text-[#d8f8fc] active:translate-y-0 active:scale-[.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#73d9eb]/75"
                            >
                              {example}
                            </button>
                          ),
                        )}
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-5">
                      {messages.map((message) => {
                        const isBot = message.role === "bot";

                        return (
                          <article
                            key={message.id}
                            className="flex min-w-0 items-start gap-3"
                          >
                            <div
                              aria-hidden="true"
                              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${isBot
                                  ? "bg-[#153744] text-[#73d9eb]"
                                  : "bg-[#5865f2] text-white"
                                }`}
                            >
                              {isBot ? "Q&I" : "YOU"}
                            </div>

                            <div className="min-w-0 flex-1 pt-0.5">
                              <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                                <span
                                  className={`text-[13px] font-medium ${isBot ? "text-[#73d9eb]" : "text-[#f2f3f5]"
                                    }`}
                                >
                                  {isBot ? "Quill & Ink" : "You"}
                                </span>

                                {isBot && (
                                  <span className="rounded-sm bg-[#5865f2] px-1 py-0.5 text-[8px] font-bold uppercase leading-none text-white">
                                    BOT
                                  </span>
                                )}

                                <time className="text-[9px] text-[#8198aa]">
                                  {message.timestamp}
                                </time>
                              </div>

                              {message.embed ? (
                                <div
                                  className="mt-2 max-w-lg overflow-hidden rounded-lg border border-[#6d89a3]/20 bg-[#091c2b]/95"
                                  style={{
                                    borderLeft: `4px solid #${message.embed.color.toString(16).padStart(6, "0")}`,
                                  }}
                                >
                                  <div className="p-3.5">
                                    <p className="text-[10px] font-bold text-[#91aabd]">
                                      {message.embed.author}
                                    </p>

                                    <h4 className="mt-2 text-sm font-bold text-[#f2f3f5]">
                                      {message.embed.title}
                                    </h4>

                                    <p className="mt-2 whitespace-pre-wrap break-words text-[13px] leading-[1.65] text-[#dbdee1]">
                                      {message.embed.description}
                                    </p>

                                    {message.embed.fields.length > 0 && (
                                      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                                        {message.embed.fields.map(
                                          (field, index) => (
                                            <div
                                              key={`${field.name}-${index}`}
                                              className={
                                                field.inline
                                                  ? "min-w-0"
                                                  : "col-span-full min-w-0"
                                              }
                                            >
                                              <p className="text-[12px] font-bold text-[#f2f3f5]">
                                                {field.name}
                                              </p>
                                              <p className="mt-1 whitespace-pre-wrap break-words text-[13px] text-[#dbdee1]">
                                                {field.value}
                                              </p>
                                            </div>
                                          ),
                                        )}
                                      </div>
                                    )}

                                    {message.embed.footer && (
                                      <p className="mt-4 border-t border-[#6d89a3]/15 pt-3 text-[10px] text-[#91aabd]">
                                        {message.embed.footer}
                                      </p>
                                    )}
                                  </div>
                                </div>
                              ) : (
                                <p className="mt-1 whitespace-pre-wrap break-words text-[13px] leading-[1.65] text-[#dbdee1]">
                                  {message.content}
                                </p>
                              )}
                            </div>
                          </article>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>

              <div className="shrink-0 border-t border-[#6d89a3]/10 bg-[#071827]/55 px-3 pb-3 pt-3 sm:px-5 sm:pb-5">
                <form
                  onSubmit={handleSubmit}
                  className="rounded-lg border border-[#6d89a3]/20 bg-[#091c2b]/90 px-3 py-2 transition-colors duration-500 focus-within:border-[#73d9eb]/40"
                >
                  <label htmlFor="demo-command-input" className="sr-only">
                    Enter a command or search command knowledge
                  </label>

                  <div className="flex min-w-0 items-center gap-2">
                    <span aria-hidden="true" className="text-lg text-[#73d9eb]/75">
                      +
                    </span>

                    <input
                      id="demo-command-input"
                      value={input}
                      onFocus={enterDemoMode}
                      onChange={(event) => {
                        enterDemoMode();
                        setInput(event.target.value.replace(/^\/+/, ""));
                      }}
                      placeholder="Try /daily, /daily claimed, or /daily error"
                      autoComplete="off"
                      className="min-w-0 flex-1 bg-transparent py-2 text-[13px] text-[#dbdee1] outline-none placeholder:text-[#8198aa]"
                    />

                    <button
                      type="submit"
                      disabled={!input.trim()}
                      aria-label="Run local command preview"
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-transparent text-[#73d9eb] transition-[transform,border-color,background-color,color,opacity] duration-300 hover:border-[#73d9eb]/20 hover:bg-[#73d9eb]/10 hover:text-[#a0eaf5] active:scale-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#73d9eb]/75 disabled:cursor-not-allowed disabled:border-transparent disabled:bg-transparent disabled:text-[#617b90] disabled:opacity-45 disabled:active:scale-100"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        className="h-[18px] w-[18px]"
                        aria-hidden="true"
                      >
                        <path
                          d="M4 12 20 4 14 20 11 13 4 12Z"
                          stroke="currentColor"
                          strokeWidth="1.7"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="m11 13 9-9"
                          stroke="currentColor"
                          strokeWidth="1.7"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>
                  </div>
                </form>

                <p className="mt-2 px-1 text-[10px] leading-4 text-[#8198aa]">
                  Try <span className="text-[#b5bac1]">/daily</span>,{" "}
                  <span className="text-[#b5bac1]">/daily claimed</span>,{" "}
                  <span className="text-[#b5bac1]">/daily error</span>, or
                  search for a command or feature.
                </p>

                <p className="mt-1 px-1 text-[10px] leading-4 text-[#617b90]">
                  Responses are reconstructed from local metadata. This panel
                  does not execute commands or connect to Discord.
                </p>
              </div>
            </div>
          </div>
        </div>

        <p className="mx-auto mt-4 max-w-2xl text-center text-[10px] leading-5 text-[#617b90]">
          Prototype only. No live Discord connection, server data, database
          access, or economy actions are used.
        </p>
      </div>
    </section>
  );
}

function GlobalSection({
  expandedSystemId,
  onToggle,
}: {
  expandedSystemId: string | null;
  onToggle: (systemId: string) => void;
}) {
  return (
    <section>
      <div className="mb-8 grid items-end gap-5 sm:grid-cols-[1fr_auto]">
        <div>
          <p className="text-xs font-medium text-[#d0b16b]">
            Connected communities
          </p>
          <h2 className="mt-3 text-2xl font-semibold text-[#f4f8ff] sm:text-3xl">
            Beyond individual servers
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-[#91aabd]">
            Discover the systems that connect your server to the wider
            Quill &amp; Ink experience.
          </p>
        </div>

      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {globalSystems.map((system) => (
          <GlobalSystemCard
            key={system.id}
            system={system}
            expanded={expandedSystemId === system.id}
            onToggle={() => onToggle(system.id)}
          />
        ))}
      </div>
    </section>
  );
}

export default function ExplorePage() {
  const [expandedPluginId, setExpandedPluginId] = useState<string | null>(
    null,
  );
  const [expandedSystemId, setExpandedSystemId] = useState<string | null>(
    null,
  );

  return (
    <main className="relative min-h-screen overflow-hidden text-[#f4f8ff] motion-reduce:scroll-auto">
      {/* Navigation */}
      <nav className="relative z-20 mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <Link
          href="/"
          className="text-lg font-semibold tracking-[0.12em] text-[#f4f8ff] transition-colors duration-700 hover:text-[#d0b16b]"
        >
          QUILL &amp; INK
        </Link>

        <div className="hidden items-center gap-8 text-sm text-[#8ea8bc] md:flex">
          <Link href="/explore" className="text-[#d0b16b]">
            Explore
          </Link>
          <Link
            href="/pricing"
            className="rounded-sm transition-colors duration-300 hover:text-[#d0b16b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d0b16b]/70 focus-visible:ring-offset-4 focus-visible:ring-offset-[#030a12]"
          >
            Pricing
          </Link>
          <Link
            href="/about"
            className="rounded-sm transition-colors duration-300 hover:text-[#d0b16b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d0b16b]/70 focus-visible:ring-offset-4 focus-visible:ring-offset-[#030a12]"
          >
            About
          </Link>
          <Link
            href="/contact"
            className="rounded-sm transition-colors duration-300 hover:text-[#d0b16b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d0b16b]/70 focus-visible:ring-offset-4 focus-visible:ring-offset-[#030a12]"
          >
            Contact
          </Link>
        </div>

        <a
          href="https://discord.com/oauth2/authorize?client_id=1535187211958489208&permissions=2833847071407158&integration_type=0&scope=applications.commands+bot"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full border border-[#73d9eb]/25 bg-[#071827]/80 px-5 py-2.5 text-sm font-medium text-[#73d9eb] transition-[transform,border-color,color,background-color,box-shadow] duration-300 hover:-translate-y-0.5 hover:border-[#73d9eb]/55 hover:bg-[#0a2035] hover:text-[#a0eaf5] hover:shadow-[0_8px_24px_rgba(115,217,235,0.08)] active:translate-y-0 active:scale-[.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#73d9eb] focus-visible:ring-offset-2 focus-visible:ring-offset-[#061321]"
        >
          Add to Discord
        </a>
      </nav>

      {/* Hero */}
      <section className="relative z-10 px-6 pb-12 pt-10 sm:pb-16 sm:pt-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(35,103,132,0.16),transparent_68%)] blur-2xl"
        />

        <div className="relative mx-auto max-w-6xl">
          <div className="relative z-10 max-w-3xl py-6 text-center lg:text-left">
            <p className="text-sm font-medium text-[#d0b16b]">
              A collection of tools for Discord
            </p>

            <h1 className="mt-5 text-4xl font-semibold leading-[1.12] tracking-tight text-[#f4f8ff] sm:text-5xl lg:text-[3.8rem]">
              Tools for communities
              <span className="mt-1 block text-[#73d9eb]">
                Space for stories
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-[#a0b4c5] sm:text-base lg:mx-0">
              From everyday server essentials to systems that bring
              communities together, explore what Quill &amp; Ink can add to
              your Discord.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
              <a
                href="#command-playground"
                className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-[#73d9eb] px-7 py-3 text-sm font-semibold text-[#061525] transition-[transform,background-color,box-shadow] duration-300 hover:-translate-y-1 hover:bg-[#a0eaf5] hover:shadow-[0_10px_28px_rgba(115,217,235,0.2)] active:translate-y-0 active:scale-[.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a0eaf5] focus-visible:ring-offset-2 focus-visible:ring-offset-[#061321]"
              >
                Try a command
                <span aria-hidden="true" className="text-base transition-transform duration-300 group-hover:translate-y-1">↓</span>
              </a>

              <a
                href="#plugin-collection"
                className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-full border border-[#6d89a3]/30 bg-[#071827]/60 px-7 py-3 text-sm font-medium text-[#dce8ef] transition-[transform,border-color,color,background-color] duration-500 hover:-translate-y-0.5 hover:border-[#d0b16b]/50 hover:bg-[#0a1d2b] hover:text-[#e5c980] active:translate-y-0 active:scale-[.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d0b16b] focus-visible:ring-offset-2 focus-visible:ring-offset-[#061321]"
              >
                Browse the collection
                <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </a>
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-xs text-[#8198aa] lg:justify-start">
              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#73d9a5]" />
                Built for Discord communities
              </span>
              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#d0b16b]" />
                Basic and Premium tools
              </span>
            </div>
          </div>

        </div>
      </section>

      {/* Command playground */}
      <CommandPlayground />

      {/* Plugin collection */}
      <section
        id="plugin-collection"
        className="relative z-10 scroll-mt-8 px-6 pb-20 pt-8"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 flex flex-col gap-4 border-b border-[#6d89a3]/15 pb-7 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-medium text-[#d0b16b]">
                Find what fits your server
              </p>
              <h2 className="mt-3 text-3xl font-semibold text-[#f4f8ff] sm:text-4xl">
                Explore the collection
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-[#91aabd]">
                Browse the tools and experiences available across Quill &amp;
                Ink. Open a plugin to learn more about its features and
                commands.
              </p>
            </div>

            <div className="flex items-center gap-4 text-xs text-[#8198aa]">
              <span className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#73d9eb]" />
                Basic
              </span>
              <span className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#d0b16b]" />
                Premium
              </span>
            </div>
          </div>

          <div className="space-y-16">
            {categories.map((category) => {
              if (category.id === "global") {
                return (
                  <GlobalSection
                    key={category.id}
                    expandedSystemId={expandedSystemId}
                    onToggle={(systemId) =>
                      setExpandedSystemId((current) =>
                        current === systemId ? null : systemId,
                      )
                    }
                  />
                );
              }

              const categoryPlugins = plugins.filter(
                (plugin) => plugin.category === category.id,
              );

              return (
                <section key={category.id}>
                  <div className="mb-7 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                      <h2 className="text-2xl font-semibold text-[#f4f8ff]">
                        {category.name}
                      </h2>
                      <p className="mt-2 max-w-2xl text-sm leading-6 text-[#91aabd]">
                        {category.description}
                      </p>
                    </div>

                    <span className="text-xs text-[#718ba1]">
                      {categoryPlugins.length}{" "}
                      {categoryPlugins.length === 1 ? "plugin" : "plugins"}
                    </span>
                  </div>

                  {categoryPlugins.length > 0 ? (
                    <div className="columns-1 gap-4 sm:columns-2 lg:gap-5">
                      {categoryPlugins.map((plugin) => (
                        <PluginCard
                          key={plugin.id}
                          plugin={plugin}
                          expanded={expandedPluginId === plugin.id}
                          onToggle={() =>
                            setExpandedPluginId((current) =>
                              current === plugin.id ? null : plugin.id,
                            )
                          }
                        />
                      ))}
                    </div>
                  ) : (
                    <p className="rounded-xl border border-dashed border-[#6d89a3]/20 px-5 py-7 text-sm text-[#8198aa]">
                      No plugins are listed in this category yet.
                    </p>
                  )}
                </section>
              );
            })}
          </div>
        </div>
      </section>

      {/* Premium feature */}
      <section className="relative z-10 overflow-hidden px-6 pb-20">
        <div className="relative mx-auto max-w-5xl overflow-hidden rounded-2xl border border-[#d0b16b]/25 bg-[#0a1b29]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full bg-[#d0b16b]/[0.09] blur-[80px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-36 left-1/4 h-64 w-64 rounded-full bg-[#73d9eb]/[0.045] blur-[75px]"
          />

          <div className="relative grid items-center gap-8 px-6 py-9 sm:px-10 sm:py-12 lg:grid-cols-[1fr_auto] lg:px-12">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-[#d0b16b]/70" />
                <p className="text-xs font-medium text-[#d0b16b]">
                  Quill &amp; Ink Premium
                </p>
              </div>

              <h2 className="mt-4 text-2xl font-semibold leading-tight text-[#f4f8ff] sm:text-3xl">
                A little more room to create.
              </h2>

              <p className="mt-4 text-sm leading-7 text-[#a0b4c5]">
                Premium plugins are marked throughout the collection. Discover
                what Premium includes and find the plan that works for your
                community.
              </p>
            </div>

            <div className="flex flex-col items-start gap-3 lg:items-end">
              <Link
                href="/pricing"
                className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-[#d0b16b] px-7 py-3 text-sm font-semibold text-[#061525] transition-[transform,background-color,box-shadow] duration-400 hover:-translate-y-1 hover:bg-[#e5c980] hover:shadow-[0_10px_28px_rgba(208,177,107,0.2)] active:translate-y-0 active:scale-[.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e5c980] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a1b29]"
              >
                Explore Premium
                <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </Link>
              <span className="text-xs text-[#8198aa]">
                See plans and details
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Closing section */}
      <section className="relative z-10 px-6 pb-20 pt-2">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-2xl font-semibold text-[#f4f8ff] sm:text-3xl">
            Your community. Your next chapter.
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#91aabd]">
            Bring Quill &amp; Ink into your Discord server and see what your
            community can make of it.
          </p>

          <a
            href="https://discord.com/oauth2/authorize?client_id=1535187211958489208&permissions=2833847071407158&integration_type=0&scope=applications.commands+bot"
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-7 inline-flex min-h-12 items-center justify-center gap-3 rounded-full border border-[#73d9eb]/30 bg-[#73d9eb]/[0.08] px-7 py-3 text-sm font-semibold text-[#73d9eb] transition-[transform,border-color,background-color,color,box-shadow] duration-400 hover:-translate-y-1 hover:border-[#73d9eb]/55 hover:bg-[#73d9eb]/[0.14] hover:text-[#a0eaf5] hover:shadow-[0_10px_28px_rgba(115,217,235,0.12)] active:translate-y-0 active:scale-[.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#73d9eb] focus-visible:ring-offset-2 focus-visible:ring-offset-[#061321]"
          >
            Add Quill &amp; Ink
            <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
          </a>
        </div>
      </section>

    </main>
  );
}
