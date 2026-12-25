
import Link from "next/link";
import type { Metadata } from "next";

const SITE_URL = "https://quill-and-ink-web.vercel.app";

export const metadata: Metadata = {
  title: "About Quill & Ink | A Modular Discord Bot",
  description:
    "Discover Quill & Ink, a modular Discord bot bringing moderation, community tools, interactive games, economy, and progression systems together in one place.",

  alternates: {
    canonical: `${SITE_URL}/about`,
  },

  openGraph: {
    type: "website",
    url: `${SITE_URL}/about`,
    siteName: "Quill & Ink",
    title: "About Quill & Ink | Built for Communities",
    description:
      "Learn about Quill & Ink and its mission to bring useful Discord community tools, moderation, games, and progression systems together.",
    images: [
      {
        url: `${SITE_URL}/og-preview-v2.gif`,
        width: 480,
        height: 270,
        alt: "Quill & Ink Discord bot",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "About Quill & Ink",
    description:
      "A modular Discord bot built for communities, with moderation, games, economy, and more.",
    images: [`${SITE_URL}/og-preview-v2.gif`],
  },
};

const DISCORD_INSTALL_URL =
  "https://discord.com/oauth2/authorize?client_id=1535187211958489208&permissions=2253294731390128&integration_type=0&scope=bot+applications.commands";

const DISCORD_SUPPORT_URL = "https://discord.gg/3qbKqxBJDa";

const exploreLinks = [
  {
    title: "Explore Quill & Ink",
    description:
      "See the plugins and tools you can use to build your Discord community.",
    href: "/explore",
    label: "Browse plugins",
    accent: "cyan",
  },
  {
    title: "Premium",
    description:
      "See what's included in Premium and learn about the available plans.",
    href: "/pricing",
    label: "View plans",
    accent: "gold",
  },
];

const informationLinks = [
  {
    title: "Privacy",
    description:
      "Learn what information the bot uses and how it is handled.",
    href: "/privacy",
  },
  {
    title: "Terms & Conditions",
    description:
      "Read the rules for using Quill & Ink and its services.",
    href: "/terms",
  },
  {
    title: "Refunds",
    description:
      "Find out about refunds and cancellations for Premium purchases.",
    href: "/refunds",
  },
  {
    title: "Shipping",
    description:
      "Learn how digital services are delivered and what to expect after a purchase.",
    href: "/shipping",
  },
  {
    title: "Contact",
    description:
      "Need help or have a question? Find out how to reach us.",
    href: "/contact",
  },
];

const navigationLinks = [
  { label: "Home", href: "/" },
  { label: "Explore", href: "/explore" },
  { label: "Pricing", href: "/pricing" },
  { label: "Community", href: "/community" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const buttonStyle =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-medium transition-all duration-200 ease-in-out active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#061525]";

export default function AboutPage() {
  return (
    <main className="min-h-screen text-[#f4f8ff]">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex max-w-6xl items-center justify-between gap-5 px-5 py-5 sm:px-6 sm:py-6"
      >
        <Link
          href="/"
          className="shrink-0 rounded-lg text-base font-semibold tracking-[0.1em] text-[#f4f8ff] transition-colors duration-200 hover:text-[#73d9eb] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#73d9eb] sm:text-lg"
        >
          QUILL & INK
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {navigationLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={item.href === "/about" ? "page" : undefined}
              className={`rounded-lg px-3 py-2.5 text-sm transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#73d9eb] ${
                item.href === "/about"
                  ? "text-[#d0b16b]"
                  : "text-[#9ab0c1] hover:bg-white/[0.04] hover:text-[#73d9eb]"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>

        <a
          href={DISCORD_INSTALL_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={`${buttonStyle} shrink-0 border border-[#73d9eb]/30 text-[#73d9eb] hover:-translate-y-0.5 hover:border-[#73d9eb]/60 hover:bg-[#73d9eb]/[0.06] hover:text-[#dff7ff] focus-visible:ring-[#73d9eb]`}
        >
          Add to Discord
          <span aria-hidden="true">↗</span>
        </a>
      </nav>

      <article className="mx-auto max-w-5xl px-5 pb-20 pt-16 sm:px-6 sm:pt-24">
        <header className="max-w-4xl">
          <h1 className="font-serif text-4xl font-semibold leading-tight text-[#f4f8ff] sm:text-5xl lg:text-6xl">
            A little more life for your Discord server
          </h1>

          <p className="mt-7 max-w-3xl text-base leading-8 text-[#b0c2cf] sm:text-lg">
            Quill & Ink brings community tools, moderation, games, and
            progression systems together in one Discord bot. It is built
            to help communities grow, have fun, and make memories together.
          </p>

          <p className="mt-6 font-serif text-xl text-[#d8bd78] sm:text-2xl">
            Built for communities. Made for stories.
          </p>
        </header>

        <section className="mt-24 grid gap-6 sm:mt-32 sm:grid-cols-[0.85fr_1.15fr] sm:gap-16">
          <h2 className="max-w-sm font-serif text-3xl font-semibold leading-tight text-[#f1f8fa] sm:text-4xl">
            One bot, many possibilities
          </h2>

          <div className="space-y-5 text-sm leading-8 text-[#a9bdca] sm:text-base">
            <p>
              Quill & Ink is a modular Discord bot. That means it has
              different plugins for different needs, from keeping a
              community safe to giving members games and ways to earn
              rewards.
            </p>

            <p>
              The aim is simple: give server owners useful tools without
              making them manage a collection of separate bots.
            </p>

            <p>
              Quill & Ink is still growing. New ideas, improvements, and
              features will be added as the project develops.
            </p>
          </div>
        </section>

        <section className="mt-24 sm:mt-32">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="font-serif text-3xl font-semibold text-[#f1f8fa] sm:text-4xl">
              Find what you need
            </h2>

            <p className="max-w-md text-sm leading-6 text-[#9bb0bf]">
              Start exploring the tools or find out what Premium offers.
            </p>
          </div>

          <div className="mt-8 grid gap-8 sm:grid-cols-2 sm:gap-12">
            {exploreLinks.map((item) => {
              const isPremium = item.accent === "gold";

              return (
                <Link
                  key={item.title}
                  href={item.href}
                  className={`group flex min-h-44 flex-col rounded-lg border-l-2 py-3 pl-6 pr-4 transition-all duration-200 ease-in-out hover:translate-x-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-4 focus-visible:ring-offset-[#061525] ${
                    isPremium
                      ? "border-[#d0b16b]/50 hover:border-[#d0b16b] focus-visible:ring-[#d0b16b]"
                      : "border-[#73d9eb]/50 hover:border-[#73d9eb] focus-visible:ring-[#73d9eb]"
                  }`}
                >
                  <h3
                    className={`font-serif text-2xl font-semibold transition-colors duration-200 sm:text-3xl ${
                      isPremium
                        ? "text-[#f1f8fa] group-hover:text-[#d0b16b]"
                        : "text-[#f1f8fa] group-hover:text-[#73d9eb]"
                    }`}
                  >
                    {item.title}
                  </h3>

                  <p className="mt-3 max-w-sm text-sm leading-7 text-[#9bb0bf]">
                    {item.description}
                  </p>

                  <span
                    className={`mt-auto inline-flex items-center gap-2 pt-6 text-sm font-medium ${
                      isPremium ? "text-[#d0b16b]" : "text-[#73d9eb]"
                    }`}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-200 group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </span>
                </Link>
              );
            })}
          </div>
        </section>

        <section className="mt-24 sm:mt-32">
          <h2 className="font-serif text-3xl font-semibold text-[#f1f8fa] sm:text-4xl">
            More to know
          </h2>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-[#9bb0bf] sm:text-base">
            The details behind using Quill & Ink, its services, and the
            support available to you.
          </p>

          <div className="mt-8 grid gap-x-12 sm:grid-cols-2">
            {informationLinks.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="group flex items-center justify-between gap-5 rounded-lg px-3 py-5 transition-colors duration-200 hover:bg-white/[0.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#73d9eb]"
              >
                <div>
                  <h3 className="text-base font-medium text-[#eaf3f8] transition-colors duration-200 group-hover:text-[#73d9eb]">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-[#8fa6b7]">
                    {item.description}
                  </p>
                </div>

                <span
                  aria-hidden="true"
                  className="shrink-0 text-[#73d9eb] transition-transform duration-200 group-hover:translate-x-1"
                >
                  →
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-24 flex flex-col gap-7 border-t border-[#56859f]/20 pt-12 sm:mt-32 sm:flex-row sm:items-center sm:justify-between sm:pt-14">
          <div className="max-w-2xl">
            <h2 className="font-serif text-3xl font-semibold text-[#f1f8fa] sm:text-4xl">
              Have a question?
            </h2>

            <p className="mt-4 text-sm leading-7 text-[#a9bdca] sm:text-base">
              If you need help with Quill & Ink or want to get in touch,
              visit our contact page or join our Discord support server.
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap gap-3">
            <Link
              href="/contact"
              className={`${buttonStyle} bg-[#73d9eb] text-[#061525] hover:-translate-y-0.5 hover:bg-[#b8f0fa] focus-visible:ring-[#73d9eb]`}
            >
              Contact us
              <span aria-hidden="true">→</span>
            </Link>

            <a
              href={DISCORD_SUPPORT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`${buttonStyle} border border-[#73d9eb]/30 text-[#73d9eb] hover:-translate-y-0.5 hover:border-[#73d9eb]/60 hover:bg-[#73d9eb]/[0.06] hover:text-[#dff7ff] focus-visible:ring-[#73d9eb]`}
            >
              Join support
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>

        <footer className="mt-20 border-t border-[#56859f]/15 pt-7">
          <p className="text-sm text-[#7891a4]">
            Quill & Ink
            <span className="mx-2 text-[#d0b16b]">·</span>
            Built for communities. Made for stories.
          </p>
        </footer>
      </article>
    </main>
  );
}
