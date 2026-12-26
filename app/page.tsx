
import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import CommunityStats from "./components/CommunityStats";
import HomepageGiveaway from "./components/HomepageGiveaway";
import Reveal from "./components/motion/Reveal";

const SITE_URL = "https://quill-and-ink-web.vercel.app";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Quill & Ink | All-in-One Discord Bot for Communities",
  description:
    "Give your Discord server more to do with Quill & Ink. Explore moderation, community management, an interactive economy, games, and customizable plugins.",
  verification: {
    google: "JutT6IxT4MD_ezlkySWTL-xKuTd6A7dgzCSK6mVdoaI",
  },
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Quill & Ink",
    title: "Quill & Ink | Built for Discord Communities",
    description:
      "Discover a modular Discord bot with moderation, economy, interactive games, and community management tools.",
    images: [
      {
        url: `${SITE_URL}/og-preview-v2.gif`,
        width: 480,
        height: 270,
        alt: "Quill & Ink — Discord community bot",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Quill & Ink | Discord Bot",
    description:
      "Moderation, economy, games, and community tools for your Discord server.",
    images: [`${SITE_URL}/og-preview-v2.gif`],
  },
};

const DISCORD_INSTALL_URL =
  "https://discord.com/oauth2/authorize?client_id=1535187211958489208&permissions=2253294731390128&integration_type=0&scope=bot+applications.commands";

const DISCORD_SUPPORT_URL = "https://discord.gg/3qbKqxBJDa";

const stars = [
  { left: "7%", top: "17%", delay: "0s" },
  { left: "16%", top: "72%", delay: "1.4s" },
  { left: "28%", top: "24%", delay: "2.2s" },
  { left: "73%", top: "19%", delay: "0.8s" },
  { left: "85%", top: "63%", delay: "1.8s" },
  { left: "92%", top: "30%", delay: "2.8s" },
  { left: "65%", top: "79%", delay: "1.1s" },
  { left: "43%", top: "12%", delay: "3.1s" },
  { left: "55%", top: "88%", delay: "2.5s" },
];

const cinematicStars = [
  { left: "92%", top: "3%", size: "2px", duration: "6.4s", delay: "0s", opacity: ".55" },
  { left: "78%", top: "8%", size: "1px", duration: "5.6s", delay: ".7s", opacity: ".65" },
  { left: "67%", top: "2%", size: "2px", duration: "7s", delay: "1.4s", opacity: ".5" },
  { left: "88%", top: "17%", size: "1px", duration: "5.3s", delay: "2s", opacity: ".7" },
  { left: "98%", top: "27%", size: "2px", duration: "6.8s", delay: ".4s", opacity: ".5" },
  { left: "73%", top: "25%", size: "1px", duration: "5.8s", delay: "1.8s", opacity: ".65" },
  { left: "83%", top: "36%", size: "2px", duration: "7.2s", delay: "2.7s", opacity: ".45" },
  { left: "58%", top: "9%", size: "1px", duration: "6.1s", delay: "2.5s", opacity: ".45" },
  { left: "96%", top: "48%", size: "1px", duration: "5.4s", delay: "1.1s", opacity: ".7" },
  { left: "69%", top: "46%", size: "2px", duration: "6.7s", delay: "1.5s", opacity: ".45" },
  { left: "84%", top: "61%", size: "1px", duration: "5.7s", delay: ".9s", opacity: ".6" },
  { left: "51%", top: "20%", size: "2px", duration: "7.1s", delay: "2.2s", opacity: ".5" },
  { left: "62%", top: "58%", size: "1px", duration: "5.9s", delay: "1.7s", opacity: ".65" },
  { left: "77%", top: "73%", size: "2px", duration: "6.5s", delay: "2.9s", opacity: ".45" },
  { left: "43%", top: "6%", size: "1px", duration: "6.3s", delay: "3.2s", opacity: ".5" },
];

const constellationPoints = [
  { left: "24%", top: "34%", duration: "4.8s", delay: "0.2s" },
  { left: "31%", top: "27%", duration: "5.7s", delay: "1.1s" },
  { left: "37%", top: "31%", duration: "4.4s", delay: "2.3s" },
  { left: "68%", top: "28%", duration: "5.3s", delay: "0.7s" },
  { left: "74%", top: "34%", duration: "4.7s", delay: "1.8s" },
  { left: "79%", top: "29%", duration: "6.2s", delay: "2.5s" },
  { left: "18%", top: "53%", duration: "5.5s", delay: "1.5s" },
  { left: "82%", top: "54%", duration: "4.9s", delay: "0.9s" },
  { left: "28%", top: "68%", duration: "6.1s", delay: "2.2s" },
  { left: "72%", top: "66%", duration: "5.2s", delay: "1.2s" },
];

const featureCards = [
  {
    title: "Community",
    description:
      "Give members more ways to participate, connect, and feel at home in your server.",
  },
  {
    title: "Economy",
    description:
      "Let members earn, save, and spend Nickel through a shared server economy.",
  },
  {
    title: "Games",
    description:
      "Add games and friendly competition to the conversations your members already enjoy.",
  },
  {
    title: "Moderation",
    description:
      "Manage your server and help keep your community welcoming and organised.",
  },
];

const cardStyle =
  "group relative rounded-lg border border-[#45647b]/30 bg-[#091a2a]/80 p-5 shadow-[0_6px_20px_rgba(0,0,0,0.10)] transition-[transform,border-color,background-color,box-shadow] duration-700 ease-in-out hover:-translate-y-1 hover:border-[#67d8eb]/65 hover:bg-[#0c2032]/95 hover:shadow-[0_0_0_1px_rgba(103,216,235,0.12),0_0_28px_rgba(67,197,222,0.16),0_16px_36px_rgba(0,0,0,0.24)] active:translate-y-0 sm:p-6";

const premiumCardStyle =
  "group relative rounded-lg border border-[#8a754d]/30 bg-[#0c1a29]/80 p-5 shadow-[0_6px_20px_rgba(0,0,0,0.10)] transition-[transform,border-color,background-color,box-shadow] duration-700 ease-in-out hover:-translate-y-1 hover:border-[#d0b16b]/70 hover:bg-[#172335]/95 hover:shadow-[0_0_0_1px_rgba(208,177,107,0.12),0_0_28px_rgba(208,177,107,0.14),0_16px_36px_rgba(0,0,0,0.24)] active:translate-y-0 sm:p-6";

const sectionHeadingStyle =
  "font-serif text-3xl font-medium leading-tight text-[#f3f4f0] sm:text-4xl lg:text-5xl";

const buttonStyle =
  "transition-[transform,background-color,border-color,color,box-shadow] duration-200 ease-out hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#081827]";

const textLinkStyle =
  "group inline-flex min-h-11 items-center gap-2 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#79d9e9]";

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden text-[#f5f7f8] selection:bg-[#65d9ee]/25 selection:text-white">
      {/* Cinematic hero */}
      <section
        aria-labelledby="home-heading"
        className="hero-cinematic relative flex min-h-[min(900px,100svh)] items-center justify-center overflow-hidden px-5 py-24 sm:px-6 sm:py-28"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
        >
          {stars.map((star, index) => (
            <span
              key={`static-star-${index}`}
              className="hero-static-star"
              style={
                {
                  left: star.left,
                  top: star.top,
                  "--static-star-size": index % 2 === 0 ? "2px" : "1px",
                  "--static-star-duration": index % 2 === 0 ? "3.8s" : "4.8s",
                  "--static-star-delay": star.delay,
                  "--static-star-opacity": index % 3 === 0 ? ".72" : ".52",
                } as CSSProperties
              }
            />
          ))}
        </div>

        <div className="hero-cinematic__stage" aria-hidden="true">
          {cinematicStars.map((star, index) => (
            <span
              key={`cinematic-star-${index}`}
              className="hero-background-star"
              style={
                {
                  left: star.left,
                  top: star.top,
                  "--star-size": star.size,
                  "--star-duration": star.duration,
                  "--star-delay": star.delay,
                  "--star-opacity": star.opacity,
                } as CSSProperties
              }
            />
          ))}

          <div className="hero-night-paint" />
          <div className="hero-cosmic-arc" />

          {constellationPoints.map((point, index) => (
            <span
              key={`constellation-${index}`}
              className="hero-constellation"
              style={
                {
                  left: point.left,
                  top: point.top,
                  "--constellation-duration": point.duration,
                  "--constellation-delay": point.delay,
                } as CSSProperties
              }
            />
          ))}

          <div className="hero-light-well" />
          <div className="hero-writing-thread" />
          <div className="hero-orbit hero-orbit--gold" />
          <div className="hero-orbit hero-orbit--cyan" />
          <div className="hero-orbit hero-orbit--broken" />
          <div className="hero-golden-dust" />

          <img
            src="/images/quill-icon.png"
            alt=""
            aria-hidden="true"
            className="hero-cinematic__logo"
          />
        </div>

        <div aria-hidden="true" className="hero-background-monogram">
          <span>Q&amp;I</span>
        </div>

        <div className="relative z-20 mx-auto flex w-full max-w-5xl flex-col items-center text-center">
          <div className="hero-cinematic__division hero-cinematic__division--hero">
            <div className="flex items-center justify-center gap-3 text-[10px] uppercase tracking-[0.32em] text-[#78d9eb] sm:text-xs sm:tracking-[0.42em]">
              <span className="hidden h-px w-8 bg-gradient-to-r from-transparent to-[#6fd8ec]/60 sm:block" />
              <span>Made for your corner of Discord</span>
              <span className="hidden h-px w-8 bg-gradient-to-l from-transparent to-[#6fd8ec]/60 sm:block" />
            </div>

            <h1
              id="home-heading"
              className="mt-4 bg-gradient-to-r from-[#f8fbfc] via-[#c4edf3] to-[#d6b66f] bg-clip-text font-serif text-5xl font-medium tracking-[-0.045em] text-transparent drop-shadow-[0_0_35px_rgba(84,204,226,0.08)] sm:mt-5 sm:text-7xl lg:text-8xl"
            >
              Quill <span className="font-normal italic">&amp;</span> Ink
            </h1>

            <div
              aria-hidden="true"
              className="mx-auto mt-5 flex items-center justify-center gap-3 sm:mt-6"
            >
              <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#67d8eb]/60 sm:w-16" />
              <span className="text-sm text-[#f2fbfd]/80 sm:text-base">
                ✦
              </span>
              <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#d0b16b]/60 sm:w-16" />
            </div>

            <p className="mx-auto mt-4 max-w-2xl px-2 font-serif text-base italic leading-7 text-[#d1e1e8] sm:mt-5 sm:text-2xl sm:leading-9">
              Built for communities. Made for stories.
            </p>

            <p className="mx-auto mt-4 max-w-xl px-3 text-sm leading-7 text-[#a7bdca] sm:mt-5 sm:px-2 sm:text-base sm:leading-8">
              Give your Discord server more to do, from moderation and useful
              tools to games and a shared economy. Start with what you need
              and make it your own.
            </p>
          </div>

          <div className="hero-cinematic__division hero-cinematic__division--actions mt-8 w-full sm:mt-10">
            <div className="flex w-full flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
              <a
                href={DISCORD_INSTALL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex min-h-12 w-full max-w-[280px] items-center justify-center gap-2 overflow-hidden rounded-full border border-[#9aeaf3]/70 bg-gradient-to-r from-[#62cfe1] via-[#6ad7e8] to-[#86e2eb] px-6 py-3 text-sm font-semibold text-[#061525] shadow-[0_8px_35px_rgba(76,191,216,0.14)] transition duration-300 hover:-translate-y-0.5 hover:border-[#d0f8fc] hover:from-[#83e0eb] hover:via-[#91e5ed] hover:to-[#b0edf0] hover:shadow-[0_12px_45px_rgba(76,191,216,0.23)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9aeaf3] focus-visible:ring-offset-2 focus-visible:ring-offset-[#061525] sm:w-auto sm:min-w-[220px]"
              >
                <span className="relative z-10">Add to Discord</span>
                <span
                  aria-hidden="true"
                  className="relative z-10 text-base transition-transform duration-300 group-hover:translate-x-1"
                >
                  ↗
                </span>
                <span
                  aria-hidden="true"
                  className="absolute inset-y-0 left-[-45%] w-1/3 rotate-12 bg-white/35 blur-md transition-all duration-700 group-hover:left-[125%]"
                />
              </a>

              <Link
                href="/explore"
                className="group inline-flex min-h-12 w-full max-w-[280px] items-center justify-center gap-2 rounded-full border border-[#64869b]/45 bg-[#0a1b2e]/60 px-6 py-3 text-sm font-medium text-[#e3f0f4] backdrop-blur-md transition duration-300 hover:-translate-y-0.5 hover:border-[#d0b16b]/65 hover:bg-[#102b43]/85 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d0b16b] focus-visible:ring-offset-2 focus-visible:ring-offset-[#061525] sm:w-auto sm:min-w-[190px]"
              >
                Explore features
                <span
                  aria-hidden="true"
                  className="text-[#d0b16b] transition-transform duration-300 group-hover:translate-x-1"
                >
                  →
                </span>
              </Link>
            </div>
          </div>

          <div className="hero-cinematic__whisper mt-7 text-[9px] uppercase tracking-[0.24em] text-[#8199a9] sm:mt-9 sm:text-[10px] sm:tracking-[0.35em]">
            <span className="text-[#8fe3ef]">✦</span>
            <span className="mx-2">Your community. Your story.</span>
            <span className="text-[#d0b16b]">✦</span>
          </div>
        </div>

        <a
          href="#discover"
          aria-label="Scroll to discover Quill and Ink"
          className="absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-2 text-[9px] uppercase tracking-[0.25em] text-[#7895a7] transition-colors hover:text-[#c3eaf0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#79d9e9] sm:bottom-7"
        >
          <span>Discover</span>
          <span
            aria-hidden="true"
            className="h-7 w-px bg-gradient-to-b from-[#79d9e9]/70 to-transparent"
          />
        </a>
      </section>

      {/* Christmas and New Year promotion */}
      <section
        aria-label="Christmas and New Year Premium promotion"
        className="relative px-5 py-5 sm:px-8 sm:py-7"
      >
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-5 rounded-lg border border-[#8a754d]/35 bg-[#0c1a29]/75 px-5 py-6 text-center shadow-[0_8px_30px_rgba(0,0,0,0.12)] sm:flex-row sm:px-8 sm:text-left">
          <div className="min-w-0">
            <p className="text-[9px] font-medium uppercase tracking-[0.25em] text-[#d0b16b]">
              Christmas &amp; New Year offer · Dec 26 – Jan 5
            </p>

            <h2 className="mt-2 font-serif text-2xl text-[#f0f5f5] sm:text-3xl">
              Give your server a little more.
            </h2>

            <p className="mt-2 text-sm leading-6 text-[#a5b8c4]">
              Get 30 days of Quill &amp; Ink Premium at half the regular price.
            </p>

            <p className="mt-2 text-xs text-[#8299a9]">
              One server also wins 30 days of Premium in our New Year giveaway.
              Winner announced January 1.
            </p>
          </div>

          <div className="flex shrink-0 flex-col items-center gap-3">
            <div className="flex items-center gap-2">
              <span className="text-sm text-[#8299a9] line-through decoration-[#d0b16b]/70">
                ₹350
              </span>
              <span className="font-serif text-4xl text-[#e4c98f]">
                ₹175
              </span>
              <span className="text-[9px] font-semibold uppercase tracking-wider text-[#d0b16b]">
                50% OFF
              </span>
            </div>

            <a
              href={DISCORD_SUPPORT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-[#d0b16b]/55 bg-[#d0b16b] px-5 py-2.5 text-sm font-semibold text-[#101a24] transition-[transform,background-color,border-color,box-shadow] duration-500 ease-in-out hover:-translate-y-0.5 hover:border-[#e9d5a8] hover:bg-[#e4c98f] hover:shadow-[0_8px_24px_rgba(208,177,107,0.16)] active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d0b16b] focus-visible:ring-offset-2 focus-visible:ring-offset-[#081827]"
            >
              Claim your offer
              <span aria-hidden="true">↗</span>
            </a>

            <span className="text-[10px] text-[#8299a9]">
              Create a Purchase ticket in our support server.
            </span>
          </div>
        </div>
      </section>

      <HomepageGiveaway />

      <CommunityStats />

      <section
        id="discover"
        aria-labelledby="discover-heading"
        className="relative scroll-mt-10 px-5 py-14 sm:px-8 sm:py-16 lg:py-20"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <h2 id="discover-heading" className={sectionHeadingStyle}>
              The tools your community needs
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#a5b8c4] sm:text-base">
              Every server is different. Choose the features that suit yours,
              from moderation and community tools to games and a shared economy.
            </p>
          </div>

          <Reveal>
            <div className="mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {featureCards.map((feature) => (
                <article
                  key={feature.title}
                  className={`${cardStyle} flex min-h-[190px] flex-col`}
                >
                  <h3 className="font-serif text-xl leading-snug text-[#edf4f5] transition-colors duration-700 group-hover:text-[#bceaf0] sm:text-2xl">
                    {feature.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-[#a5b8c4] transition-colors duration-700 group-hover:text-[#c0cdd4]">
                    {feature.description}
                  </p>
                </article>
              ))}
            </div>
          </Reveal>

          <div className="mt-8 flex justify-center">
            <Link
              href="/explore"
              className={`${buttonStyle} group inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-[#64869b]/40 bg-[#091a2a]/50 px-6 py-3 text-sm font-medium text-[#d8e7ec] hover:border-[#79d9e9]/65 hover:bg-[#10283b] hover:text-white hover:shadow-[0_8px_24px_rgba(68,180,201,0.10)] focus-visible:ring-[#79d9e9]`}
            >
              Browse all plugins
              <span
                aria-hidden="true"
                className="text-[#67d8eb] transition-transform duration-700 group-hover:translate-x-1"
              >
                →
              </span>
            </Link>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="plans-heading"
        className="relative border-y border-[#45647b]/20 bg-[#081827]/65 px-5 py-14 sm:px-8 sm:py-16 lg:py-20"
      >
        <div className="mx-auto max-w-5xl">
          <div className="mx-auto max-w-3xl text-center">
            <h2 id="plans-heading" className={sectionHeadingStyle}>
              Choose what works for your server
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#a5b8c4] sm:text-base">
              Start with Basic and explore the available tools. If your server
              needs more, see what Premium adds.
            </p>
          </div>

          <Reveal>
            <div className="mt-9 grid gap-4 md:grid-cols-2">
              <article className={cardStyle}>
                <h3 className="font-serif text-3xl text-[#f0f5f5] transition-colors duration-700 group-hover:text-[#bceaf0]">
                  Basic
                </h3>

                <p className="mt-3 text-sm leading-6 text-[#a5b8c4]">
                  Get started with the available plugins and choose the tools
                  that suit your community.
                </p>

                <Link
                  href="/explore"
                  className={`${textLinkStyle} mt-6 text-sm font-medium text-[#a8e7ef] hover:text-white`}
                >
                  Explore plugins
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-700 group-hover:translate-x-1"
                  >
                    →
                  </span>
                </Link>
              </article>

              <article className={premiumCardStyle}>
                <h3 className="font-serif text-3xl text-[#f0f5f5] transition-colors duration-700 group-hover:text-[#e8d4a4]">
                  Premium
                </h3>

                <p className="mt-3 text-sm leading-6 text-[#a5b8c4]">
                  Explore the additional plugins and features available with
                  Premium and decide whether they suit your server.
                </p>

                <Link
                  href="/pricing"
                  className={`${textLinkStyle} mt-6 text-sm font-medium text-[#d9c28d] hover:text-[#f4dfaa] focus-visible:ring-[#d0b16b]`}
                >
                  View Premium and pricing
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-700 group-hover:translate-x-1"
                  >
                    →
                  </span>
                </Link>
              </article>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="px-5 py-14 sm:px-8 sm:py-16 lg:py-20">
        <div className={`${cardStyle} mx-auto max-w-5xl text-center`}>
          <h2 className="mx-auto max-w-3xl font-serif text-3xl font-medium leading-tight text-[#f3f4f0] transition-colors duration-700 group-hover:text-white sm:text-4xl">
            Make your server your own
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#a8bdca] sm:text-base">
            Add Quill &amp; Ink, explore the features, and build a space that
            feels right for your community.
          </p>

          <div className="mt-7 flex w-full flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={DISCORD_INSTALL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`${buttonStyle} inline-flex min-h-12 w-full max-w-[280px] items-center justify-center gap-2 rounded-lg border border-[#9aeaf3]/60 bg-[#67d8eb] px-6 py-3 text-sm font-semibold text-[#061525] shadow-[0_5px_18px_rgba(103,216,235,0.12)] hover:border-[#baf4fa] hover:bg-[#8ce5ef] hover:shadow-[0_0_25px_rgba(103,216,235,0.22)] focus-visible:ring-[#79d9e9] sm:w-auto`}
            >
              Add Quill &amp; Ink
              <span aria-hidden="true">↗</span>
            </a>

            <Link
              href="/explore"
              className={
                buttonStyle +
                " group inline-flex min-h-12 w-full max-w-[280px] items-center justify-center gap-2 rounded-lg border border-[#7391a2]/40 px-6 py-3 text-sm font-medium text-[#e0ebef] hover:border-[#8bdce9]/65 hover:bg-[#67d8eb]/[0.07] hover:text-white hover:shadow-[0_0_20px_rgba(103,216,235,0.12)] focus-visible:ring-[#79d9e9] sm:w-auto"
              }
            >
              Browse features
              <span
                aria-hidden="true"
                className="transition-transform duration-700 group-hover:translate-x-1"
              >
                →
              </span>
            </Link>
          </div>

          <nav
            aria-label="More information"
            className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-xs text-[#819bab]"
          >
            <Link
              href="/about"
              className="transition-colors duration-200 hover:text-[#c5eaf0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#79d9e9]"
            >
              About Quill &amp; Ink
            </Link>

            <Link
              href="/pricing"
              className="transition-colors duration-200 hover:text-[#e8d4a4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d0b16b]"
            >
              Pricing
            </Link>

            <Link
              href="/community"
              className="transition-colors duration-200 hover:text-[#c5eaf0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#79d9e9]"
            >
              Community directory
            </Link>

            <a
              href={DISCORD_SUPPORT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors duration-200 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#79d9e9]"
            >
              Support
            </a>
          </nav>
        </div>
      </section>
    </main>
  );
}
