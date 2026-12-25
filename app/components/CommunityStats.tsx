
"use client";

import { useEffect, useState } from "react";

type CommunitySnapshot = {
  serverCount: number;
  totalMembers: number;
  uptimeSeconds: number | null;
  recordedAt: string;
};

type StatCardProps = {
  title: string;
  value: string;
  description: string;
};

const REFRESH_INTERVAL_MS = 5 * 60 * 1000;
const CLOCK_INTERVAL_MS = 60 * 1000;
const STALE_AFTER_MS = 45 * 60 * 1000;

function OdometerDigit({ digit }: { digit: number }) {
  const [displayDigit, setDisplayDigit] = useState(0);

  useEffect(() => {
    let firstFrame = 0;
    let secondFrame = 0;

    firstFrame = window.requestAnimationFrame(() => {
      secondFrame = window.requestAnimationFrame(() => {
        setDisplayDigit(digit);
      });
    });

    return () => {
      window.cancelAnimationFrame(firstFrame);
      window.cancelAnimationFrame(secondFrame);
    };
  }, [digit]);

  return (
    <span
      aria-hidden="true"
      className="relative inline-block h-[1em] overflow-hidden align-bottom"
      style={{ width: "0.62em" }}
    >
      <span
        className="absolute left-0 top-0 flex flex-col transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
        style={{ transform: `translateY(-${displayDigit * 10}%)` }}
      >
        {Array.from({ length: 10 }, (_, number) => (
          <span
            key={number}
            className="flex h-[1em] items-center justify-center"
          >
            {number}
          </span>
        ))}
      </span>
    </span>
  );
}

function OdometerValue({ value }: { value: string }) {
  const characters = Array.from(value);

  return (
    <span
      aria-label={value}
      aria-live="polite"
      aria-atomic="true"
      className="inline-flex items-baseline font-serif text-2xl font-medium tabular-nums text-[#edf4f5] sm:text-3xl"
    >
      {characters.map((character, index) => {
        const digitsAfter = characters
          .slice(index + 1)
          .filter((item) => /\d/.test(item)).length;

        if (!/\d/.test(character)) {
          return (
            <span key={`separator-${digitsAfter}`} aria-hidden="true">
              {character}
            </span>
          );
        }

        return (
          <OdometerDigit
            key={`digit-${digitsAfter}`}
            digit={Number(character)}
          />
        );
      })}
    </span>
  );
}

function StatCard({ title, value, description }: StatCardProps) {
  return (
    <article className="flex min-h-[142px] min-w-0 flex-col justify-between rounded-lg border border-[#45647b]/30 bg-[#091a2a]/80 p-5 text-left transition-colors duration-700 ease-in-out hover:border-[#7895a7]/50">
      <p className="text-sm text-[#a9bdc9]">{title}</p>

      <div className="mt-3">
        <OdometerValue value={value} />
      </div>

      <p className="mt-2 text-xs leading-5 text-[#8fa6b5]">
        {description}
      </p>
    </article>
  );
}

function formatCount(value: number) {
  return new Intl.NumberFormat("en-IN").format(value);
}

function formatUptime(seconds: number) {
  const total = Math.max(0, Math.floor(seconds));
  const days = Math.floor(total / 86400);
  const hours = Math.floor((total % 86400) / 3600);
  const minutes = Math.floor((total % 3600) / 60);

  if (days) return `${days}d ${hours}h ${minutes}m`;
  if (hours) return `${hours}h ${minutes}m`;
  return `${minutes}m`;
}

function formatUpdatedAt(value: string) {
  const date = new Date(value);

  return Number.isNaN(date.getTime())
    ? "Update time unavailable"
    : `${new Intl.DateTimeFormat("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hourCycle: "h23",
        timeZone: "UTC",
      }).format(date)} UTC`;
}

function formatSnapshotAge(recordedAt: string, now: number) {
  const timestamp = new Date(recordedAt).getTime();
  if (Number.isNaN(timestamp)) return "Age unavailable";

  const minutes = Math.floor(Math.max(0, now - timestamp) / 60000);

  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes} min ago`;

  const hours = Math.floor(minutes / 60);

  if (hours < 24) {
    const remainder = minutes % 60;
    return remainder ? `${hours}h ${remainder}m ago` : `${hours}h ago`;
  }

  const days = Math.floor(hours / 24);
  const remainder = hours % 24;

  return remainder ? `${days}d ${remainder}h ago` : `${days}d ago`;
}

export default function CommunityStats() {
  const [snapshot, setSnapshot] = useState<CommunitySnapshot | null>(null);
  const [loading, setLoading] = useState(true);
  const [unavailable, setUnavailable] = useState(false);
  const [now, setNow] = useState(0);

  useEffect(() => {
    let active = true;

    async function loadStats() {
      try {
        const response = await fetch("/api/stats", {
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error("Statistics request failed.");
        }

        const data = await response.json();
        const stats = data.stats as CommunitySnapshot | null | undefined;

        if (
          !stats ||
          typeof stats.serverCount !== "number" ||
          typeof stats.totalMembers !== "number" ||
          (typeof stats.uptimeSeconds !== "number" &&
            stats.uptimeSeconds !== null) ||
          typeof stats.recordedAt !== "string" ||
          Number.isNaN(new Date(stats.recordedAt).getTime())
        ) {
          throw new Error("Invalid statistics response.");
        }

        if (active) {
          setSnapshot(stats);
          setUnavailable(false);
        }
      } catch {
        if (active) setUnavailable(true);
      } finally {
        if (active) setLoading(false);
      }
    }

    setNow(Date.now());
    void loadStats();

    const refresh = window.setInterval(
      loadStats,
      REFRESH_INTERVAL_MS
    );

    const clock = window.setInterval(
      () => setNow(Date.now()),
      CLOCK_INTERVAL_MS
    );

    return () => {
      active = false;
      window.clearInterval(refresh);
      window.clearInterval(clock);
    };
  }, []);

  const age =
    snapshot && now
      ? Math.max(0, now - new Date(snapshot.recordedAt).getTime())
      : 0;

  const isStale = age > STALE_AFTER_MS;

  const value = (number: number | undefined) =>
    loading || number === undefined ? "—" : formatCount(number);

  return (
    <section
      aria-labelledby="community-stats-heading"
      className="relative overflow-hidden border-y border-[#45647b]/20 bg-[#081827]/65 px-5 py-12 sm:px-8 sm:py-14"
    >
      <div className="relative mx-auto max-w-5xl">
        <header className="mx-auto max-w-2xl text-center">
          <h2
            id="community-stats-heading"
            className="font-serif text-2xl font-medium leading-tight text-[#f3f4f0] sm:text-3xl"
          >
            Growing together
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-[#a5b8c4]">
            A look at the communities and members using Quill &amp; Ink.
          </p>
        </header>

        <div className="mx-auto mt-8 grid max-w-5xl gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <StatCard
            title="Discord servers"
            value={value(snapshot?.serverCount)}
            description="Communities using Quill & Ink"
          />

          <StatCard
            title="Community members"
            value={value(snapshot?.totalMembers)}
            description="Across connected servers"
          />

          <StatCard
            title="Bot uptime"
            value={
              loading
                ? "—"
                : snapshot?.uptimeSeconds != null
                  ? formatUptime(snapshot.uptimeSeconds)
                  : "Unavailable"
            }
            description="Uptime at the recorded snapshot"
          />
        </div>

        <div className="mt-5 flex flex-col items-center justify-center gap-2 text-center">
          {loading ? (
            <p className="text-xs text-[#8fa6b5]">
              Loading community statistics…
            </p>
          ) : unavailable && !snapshot ? (
            <p className="text-xs text-[#a5b8c4]">
              Statistics are temporarily unavailable. Please check back soon.
            </p>
          ) : snapshot ? (
            <>
              <p className="text-xs text-[#8fa6b5]">
                Last updated{" "}
                <time dateTime={snapshot.recordedAt}>
                  {formatUpdatedAt(snapshot.recordedAt)}
                </time>
                {now > 0 &&
                  ` · ${formatSnapshotAge(snapshot.recordedAt, now)}`}
              </p>

              {isStale && (
                <p className="text-xs text-[#d9bd82]">
                  This snapshot may be out of date.
                </p>
              )}

              {unavailable && (
                <p className="text-xs text-[#a5b8c4]">
                  The latest refresh failed. Showing the last available data.
                </p>
              )}
            </>
          ) : null}

          <p className="text-xs text-[#71899a]">
            Statistics refresh every five minutes.
          </p>
        </div>
      </div>
    </section>
  );
}
