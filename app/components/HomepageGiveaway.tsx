import Link from "next/link";
import { getDatabasePool } from "@/lib/db/pool";

type ActiveGiveaway = {
  name: string;
  description: string | null;
  prize: string;
};

export default async function HomepageGiveaway() {
  let giveaway: ActiveGiveaway | null = null;

  try {
    const pool = getDatabasePool();

    const result = await pool.query<ActiveGiveaway>(
      `
        SELECT
          "name",
          "description",
          "prize"
        FROM public."WebsiteGiveaway"
        WHERE "status" = 'ACTIVE'
          AND ("startsAt" IS NULL OR "startsAt" <= NOW())
          AND ("endsAt" IS NULL OR "endsAt" > NOW())
        ORDER BY "createdAt" DESC
        LIMIT 1
      `
    );

    giveaway = result.rows[0] ?? null;
  } catch (error) {
    console.error("Homepage giveaway lookup failed:", error);
    return null;
  }

  if (!giveaway) return null;

  return (
    <section
      aria-labelledby="homepage-giveaway-heading"
      className="px-5 py-5 sm:px-8 sm:py-7"
    >
      <div className="mx-auto max-w-5xl rounded-lg border border-[#8a754d]/35 bg-[#0c1a29]/75 px-5 py-7 shadow-[0_8px_30px_rgba(0,0,0,0.12)] sm:px-8 sm:py-8">
        <div className="flex flex-col items-center justify-between gap-6 text-center sm:flex-row sm:text-left">
          <div className="min-w-0">
            <p className="text-[9px] font-medium uppercase tracking-[0.25em] text-[#d0b16b]">
              Quill &amp; Ink community giveaway
            </p>

            <h2
              id="homepage-giveaway-heading"
              className="mt-2 break-words font-serif text-2xl text-[#f0f5f5] sm:text-3xl"
            >
              {giveaway.name}
            </h2>

            {giveaway.description && (
              <p className="mt-3 max-w-2xl whitespace-pre-line text-sm leading-6 text-[#a5b8c4]">
                {giveaway.description}
              </p>
            )}

            <p className="mt-3 text-sm text-[#d9c28d]">
              Prize: {giveaway.prize}
            </p>
          </div>

          <Link
            href="/giveaway"
            className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-lg border border-[#d0b16b]/55 bg-[#d0b16b] px-6 py-3 text-sm font-semibold text-[#101a24] transition-[transform,background-color,border-color,box-shadow] duration-500 ease-in-out hover:-translate-y-0.5 hover:border-[#e9d5a8] hover:bg-[#e4c98f] hover:shadow-[0_8px_24px_rgba(208,177,107,0.16)] active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d0b16b] focus-visible:ring-offset-2 focus-visible:ring-offset-[#081827]"
          >
            View giveaway
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}