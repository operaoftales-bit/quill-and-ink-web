
import Link from "next/link";
import type { Metadata } from "next";

const SITE_URL = "https://quill-and-ink-web.vercel.app";

const DISCORD_INSTALL_URL =
  "https://discord.com/oauth2/authorize?client_id=1535187211958489208&permissions=2253294731390128&integration_type=0&scope=bot+applications.commands";

const DISCORD_SUPPORT_URL = "https://discord.gg/3qbKqxBJDa";

export const metadata: Metadata = {
  title: "Quill & Ink Premium Pricing | Plans and Features",
  description:
    "Discover Quill & Ink Premium, a Discord bot upgrade with additional plugins and community experiences. Get 30 days of Premium access for ₹350 (approximately $4), with no automatic renewal.",
  alternates: {
    canonical: `${SITE_URL}/pricing`,
  },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/pricing`,
    siteName: "Quill & Ink",
    title: "Quill & Ink Premium | Pricing and Features",
    description:
      "Discover Quill & Ink Premium, its additional Discord bot features, 30-day access, and one-time purchase process.",
    images: [
      {
        url: `${SITE_URL}/og-preview-v2.gif`,
        width: 480,
        height: 270,
        alt: "Quill & Ink Premium Discord bot",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Quill & Ink Premium Pricing",
    description:
      "Unlock additional Discord community experiences with Quill & Ink Premium. ₹350 for 30 days, with no automatic renewal.",
    images: [`${SITE_URL}/og-preview-v2.gif`],
  },
};

const buttonStyle =
  "transition-[transform,background-color,border-color,color,box-shadow] duration-700 ease-in-out hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#081827]";

const cyanButtonStyle =
  `${buttonStyle} rounded-lg border border-[#9aeaf3]/60 bg-[#67d8eb] px-6 py-3 text-sm font-semibold text-[#061525] shadow-[0_5px_18px_rgba(103,216,235,0.12)] hover:border-[#baf4fa] hover:bg-[#8ce5ef] hover:shadow-[0_0_25px_rgba(103,216,235,0.22)] focus-visible:ring-[#79d9e9]`;

const secondaryButtonStyle =
  `${buttonStyle} rounded-lg border border-[#7391a2]/40 bg-[#091a2a]/50 px-6 py-3 text-sm font-medium text-[#e0ebef] hover:border-[#8bdce9]/65 hover:bg-[#67d8eb]/[0.07] hover:text-white hover:shadow-[0_0_20px_rgba(103,216,235,0.12)] focus-visible:ring-[#79d9e9]`;

const premiumButtonStyle =
  `${buttonStyle} rounded-lg border border-[#d0b16b]/60 bg-[#d0b16b] px-6 py-3 text-sm font-semibold text-[#17120a] shadow-[0_5px_18px_rgba(208,177,107,0.12)] hover:border-[#ead5a2] hover:bg-[#e2c98d] hover:shadow-[0_0_25px_rgba(208,177,107,0.20)] focus-visible:ring-[#d0b16b]`;

const premiumSecondaryButtonStyle =
  `${buttonStyle} rounded-lg border border-[#8a754d]/50 bg-[#171b24]/70 px-6 py-3 text-sm font-medium text-[#e8d4a4] hover:border-[#d0b16b]/70 hover:bg-[#d0b16b]/[0.08] hover:text-[#f4dfaa] focus-visible:ring-[#d0b16b]`;

function SectionHeading({
  title,
  description,
}: {
  title: string;
  description?: string;
}) {
  return (
    <div className="max-w-2xl">
      <h2 className="font-serif text-3xl text-white sm:text-4xl">
        {title}
      </h2>

      {description && (
        <p className="mt-4 max-w-xl text-sm leading-7 text-slate-400 sm:text-base">
          {description}
        </p>
      )}
    </div>
  );
}

export default function PricingPage() {
  return (
    <main className="relative min-h-screen text-white">
      <header className="border-b border-white/[0.07]">
        <nav
          aria-label="Main navigation"
          className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-5 sm:px-8 lg:px-10"
        >
          <Link
            href="/"
            className="shrink-0 font-serif text-xl text-white transition-colors hover:text-cyan-200"
          >
            Quill <span className="text-cyan-300">&amp;</span> Ink
          </Link>

          <div className="hidden items-center gap-7 text-sm text-slate-400 md:flex">
            <Link href="/" className="transition hover:text-white">
              Home
            </Link>
            <Link href="/explore" className="transition hover:text-white">
              Explore
            </Link>
            <Link
              href="/pricing"
              aria-current="page"
              className="text-amber-200"
            >
              Pricing
            </Link>
            <Link href="/community" className="transition hover:text-white">
              Community
            </Link>
            <Link href="/about" className="transition hover:text-white">
              About
            </Link>
            <Link href="/contact" className="transition hover:text-white">
              Contact
            </Link>
          </div>

          <a
            href={DISCORD_INSTALL_URL}
            className={`${secondaryButtonStyle} inline-flex min-h-11 shrink-0 items-center justify-center px-4 py-2.5 text-xs sm:px-5 sm:text-sm`}
          >
            Add to Discord
          </a>
        </nav>
      </header>

      <section className="mx-auto max-w-7xl px-5 pb-16 pt-16 sm:px-8 sm:pb-20 sm:pt-24 lg:px-10 lg:pt-28">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div>
            <p className="text-sm font-medium text-amber-200">
              Simple, one-time-at-a-time pricing
            </p>

            <h1 className="mt-7 max-w-2xl font-serif text-4xl leading-[1.12] text-white sm:text-5xl lg:text-6xl">
              More room for
              <span className="block text-amber-200">
                your community’s story.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-slate-400 sm:text-lg">
              Quill &amp; Ink Premium unlocks additional experiences for your
              server. Choose Premium when you are ready, enjoy it for 30 days,
              and renew only when you want to.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={DISCORD_INSTALL_URL}
                className={`${premiumButtonStyle} inline-flex min-h-12 w-full max-w-[280px] items-center justify-center gap-2 sm:w-auto`}
              >
                Add Quill &amp; Ink to Discord
                <span aria-hidden="true">↗</span>
              </a>

              <a
                href="#how-to-buy"
                className={`${premiumSecondaryButtonStyle} inline-flex min-h-12 w-full max-w-[280px] items-center justify-center sm:w-auto`}
              >
                How to get Premium
              </a>
            </div>

            <p className="mt-5 text-xs leading-6 text-slate-500">
              Premium is purchased through Discord, not directly through this
              website.
            </p>
          </div>

          <div className="mx-auto w-full max-w-xl">
            <div className="rounded-2xl border border-amber-300/25 bg-[#0b1120]/90 p-6 shadow-xl shadow-black/20 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold text-amber-200">
                    Quill &amp; Ink
                  </p>
                  <h2 className="mt-3 font-serif text-3xl text-white">
                    Premium
                  </h2>
                </div>

                <span className="text-sm text-amber-200">30 days</span>
              </div>

              <div className="mt-8 flex flex-wrap items-baseline gap-2">
                <span className="text-5xl font-semibold tracking-tight text-amber-100 sm:text-6xl">
                  ₹350/~$4
                </span>
                <span className="text-sm text-slate-400">/ 30 days</span>
              </div>

              <p className="mt-4 max-w-sm text-sm leading-7 text-slate-400">
                Extra experiences for communities that want to get more out
                of Quill &amp; Ink.
              </p>

              <div className="my-7 border-t border-white/[0.08]" />

              <ul className="space-y-4 text-sm text-slate-300">
                <li className="flex items-start gap-3">
                  <span className="text-amber-300">✓</span>
                  <span>Access to Premium plugins and experiences</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-amber-300">✓</span>
                  <span>30 days of Premium access</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-amber-300">✓</span>
                  <span>No automatic renewal</span>
                </li>
              </ul>

              <a
                href={DISCORD_INSTALL_URL}
                className={`${premiumButtonStyle} mt-8 inline-flex min-h-12 w-full items-center justify-center`}
              >
                Get started on Discord
              </a>

              <p className="mt-4 text-center text-xs leading-5 text-slate-500">
                Open the bot and use{" "}
                <code className="text-amber-200">/setup</code> to find the
                Premium option.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Christmas and New Year promotional offer */}
      <section
        aria-labelledby="new-year-offer"
        className="mx-auto max-w-7xl px-5 pb-12 sm:px-8 lg:px-10"
      >
        <div className="flex flex-col justify-between gap-6 rounded-xl border border-[#8a754d]/35 bg-[#0b1120]/75 px-6 py-7 sm:flex-row sm:items-center sm:px-9">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-amber-200">
              Christmas &amp; New Year offer · December 26 – January 5
            </p>

            <h2
              id="new-year-offer"
              className="mt-3 font-serif text-2xl text-white sm:text-3xl"
            >
              A little New Year treat for your server.
            </h2>

            <p className="mt-3 text-sm leading-7 text-slate-400">
              Get 30 days of Quill &amp; Ink Premium at half the regular price.
              The offer is available for a limited time.
            </p>

            <p className="mt-2 text-xs leading-6 text-slate-500">
              Want it for free? One server will also win 30 days of Premium
              in our New Year giveaway. Winner announced January 1.
            </p>
          </div>

          <div className="flex shrink-0 flex-col items-center gap-3 sm:items-end">
            <div className="flex items-baseline gap-3">
              <span className="text-sm text-slate-500 line-through decoration-amber-200/70">
                ₹350
              </span>

              <span className="font-serif text-4xl text-[#e8d4a4]">
                ₹175
              </span>

              <span className="text-xs font-semibold text-amber-200">
                50% OFF
              </span>
            </div>

            <a
              href={DISCORD_SUPPORT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`${premiumButtonStyle} inline-flex min-h-12 w-full items-center justify-center gap-2 sm:w-auto`}
            >
              Claim your offer
              <span aria-hidden="true">↗</span>
            </a>

            <p className="max-w-[230px] text-center text-xs leading-5 text-slate-500 sm:text-right">
              Create a Purchase ticket in our support server.
            </p>
          </div>
        </div>
      </section>

      <section
        id="how-to-buy"
        className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10"
      >
        <SectionHeading
          title="How to get Premium"
          description="You can start from this website, but the regular purchase itself is handled through Quill &amp; Ink in Discord."
        />

        <div className="mt-10 divide-y divide-white/[0.09] border-y border-white/[0.09] md:grid md:grid-cols-3 md:divide-x md:divide-y-0">
          <div className="py-6 md:px-6 md:first:pl-0">
            <span className="text-sm font-medium text-cyan-300">01</span>
            <h3 className="mt-4 font-serif text-xl text-white">
              Add the bot
            </h3>
            <p className="mt-3 text-sm leading-7 text-slate-400">
              Invite Quill &amp; Ink to your Discord server if you have not
              already added it.
            </p>
            <a
              href={DISCORD_INSTALL_URL}
              className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-cyan-200 transition-colors hover:text-cyan-100"
            >
              Add to Discord <span aria-hidden="true">→</span>
            </a>
          </div>

          <div className="py-6 md:px-6">
            <span className="text-sm font-medium text-cyan-300">02</span>
            <h3 className="mt-4 font-serif text-xl text-white">
              Open the setup panel
            </h3>
            <p className="mt-3 text-sm leading-7 text-slate-400">
              In your server, run{" "}
              <code className="text-cyan-200">/setup</code> and select the
              Premium button.
            </p>
          </div>

          <div className="py-6 md:px-6 md:last:pr-0">
            <span className="text-sm font-medium text-cyan-300">03</span>
            <h3 className="mt-4 font-serif text-xl text-white">
              Follow the purchase steps
            </h3>
            <p className="mt-3 text-sm leading-7 text-slate-400">
              Follow the options shown by the bot to purchase Premium for your
              server. Your access lasts for 30 days.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-8 sm:pb-20 lg:px-10">
        <div className="grid gap-10 border-y border-white/[0.09] py-9 lg:grid-cols-[1fr_0.8fr] lg:gap-12">
          <div>
            <SectionHeading
              title="Know what to expect"
              description="Take a moment to review the details before purchasing Premium."
            />

            <ul className="mt-6 space-y-4 text-sm leading-7 text-slate-300">
              <li className="flex items-start gap-3">
                <span className="text-amber-300">•</span>
                <span>
                  Premium is priced at ₹350/around $4 for a 30-day period.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-amber-300">•</span>
                <span>
                  Access does not renew automatically. You can choose whether
                  to purchase again when your period ends.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-amber-300">•</span>
                <span>
                  Read the relevant policies so you understand the purchase
                  terms before proceeding.
                </span>
              </li>
            </ul>
          </div>

          <div className="lg:border-l lg:border-white/[0.09] lg:pl-10">
            <h3 className="font-serif text-xl text-white">
              Review our policies
            </h3>

            <p className="mt-3 text-sm leading-7 text-slate-400">
              Find the information you need before making a purchase.
            </p>

            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3 text-sm">
              {[
                { label: "Terms", href: "/terms" },
                { label: "Privacy", href: "/privacy" },
                { label: "Refunds", href: "/refunds" },
                { label: "Shipping", href: "/shipping" },
              ].map((policy) => (
                <Link
                  key={policy.href}
                  href={policy.href}
                  className="text-cyan-200 transition-colors hover:text-white"
                >
                  {policy.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8 sm:pb-24 lg:px-10">
        <div className="flex flex-col justify-between gap-6 border-t border-white/[0.09] pt-8 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-serif text-2xl text-white">
              We’re here to help
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-7 text-slate-400">
              If you have questions about Premium or need help using the bot,
              visit our support server.
            </p>
          </div>

          <a
            href={DISCORD_SUPPORT_URL}
            className={`${secondaryButtonStyle} inline-flex min-h-11 shrink-0 items-center justify-center`}
          >
            Join support server
          </a>
        </div>
      </section>
    </main>
  );
}
