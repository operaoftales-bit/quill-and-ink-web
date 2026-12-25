
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Crown,
  HelpCircle,
} from "lucide-react";
import { categories, plugins } from "@/app/data/plugins";

const basicPlugins = plugins.filter((plugin) => plugin.tier === "Basic");
const premiumPlugins = plugins.filter((plugin) => plugin.tier === "Premium");

function PluginGroup({
  title,
  items,
  accent,
}: {
  title: string;
  items: typeof plugins;
  accent: "basic" | "premium";
}) {
  if (items.length === 0) return null;

  const titleColor =
    accent === "basic" ? "text-cyan-100" : "text-amber-100";

  return (
    <section className="mt-9">
      <h4 className={`mb-3 text-base font-semibold ${titleColor}`}>
        {title}
      </h4>

      <div>
        {items.map((plugin) => (
          <div
            key={plugin.id}
            className="group flex flex-col gap-2 border-b border-white/[0.06] py-4 transition-colors duration-500 hover:bg-white/[0.018] sm:flex-row sm:items-start sm:justify-between sm:gap-6 sm:px-3"
          >
            <div className="min-w-0">
              <h5 className="font-medium text-white/90 transition-colors duration-500 group-hover:text-white">
                {plugin.name}
              </h5>
              {plugin.description && (
                <p className="mt-1 max-w-2xl text-sm leading-6 text-white/55">
                  {plugin.description}
                </p>
              )}
            </div>

            {plugin.status === "unavailable" && (
              <span className="shrink-0 self-start text-xs text-amber-200/85">
                Currently unavailable
              </span>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

const purchaseSteps = [
  {
    number: "01",
    title: "Open your Discord server",
    description: "Go to the server where you want Premium.",
  },
  {
    number: "02",
    title: "Run /setup",
    description: "Open your Quill & Ink server dashboard.",
  },
  {
    number: "03",
    title: "Choose Premium",
    description: "Select Premium to generate your checkout link.",
  },
  {
    number: "04",
    title: "Complete payment",
    description: "Pay ₹350 (approximately $4) for 30 days.",
  },
];

const questions = [
  {
    question: "Are global systems part of Basic or Premium?",
    answer:
      "No. Global Collaboration and InkBank are separate systems and are not assigned to either tier.",
  },
  {
    question: "Do I need Premium to use Quill & Ink?",
    answer:
      "No. Basic plugins are available without a Premium subscription. Premium is only needed for plugins assigned to that tier.",
  },
  {
    question: "Does Premium automatically renew?",
    answer:
      "No. Your payment covers 30 days, with no automatic renewal or recurring charges.",
  },
  {
    question: "How long does Premium activation take?",
    answer:
      "After successful payment, Premium is usually activated in less than two seconds.",
  },
  {
    question: "Can the plugin list change?",
    answer:
      "Yes. Plugins may be added, moved between tiers, or become unavailable. This catalogue reflects the current website data.",
  },
];

const basicBenefits = [
  "Community features",
  "Economy and progression",
  "Everyday moderation tools",
];

const premiumBenefits = [
  "Premium community features",
  "Additional games and experiences",
  "Advanced server tools",
];

export default function TiersPage() {
  const basicCount = basicPlugins.length;
  const premiumCount = premiumPlugins.length;

  return (
    <main className="min-h-screen text-white">
      <div className="mx-auto max-w-7xl px-5 pb-24 pt-8 sm:px-8 sm:pt-10 lg:px-10">
        <Link
          href="/docs"
          className="group inline-flex min-h-11 items-center gap-3 px-3 py-2 text-sm text-white/55 transition-colors duration-700 hover:text-cyan-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200/60"
        >
          <ArrowLeft
            size={16}
            className="transition-transform duration-700 group-hover:-translate-x-1"
          />
          Back to documentation
        </Link>

        <header className="mt-16 max-w-4xl sm:mt-20">
          <h1 className="font-serif text-4xl leading-[1.12] text-white sm:text-5xl lg:text-6xl">
            The right tools for
            <span className="block text-white/75">
              your community
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-white/60 sm:text-lg">
            Start with the essentials and unlock more tools as your
            community grows.
          </p>

          <Link
            href="#compare"
            className="group mt-8 inline-flex min-h-11 items-center gap-3 border-b border-cyan-200/40 pb-2 text-sm font-medium text-cyan-100 transition-colors duration-700 hover:border-cyan-100 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200/60"
          >
            Compare the tiers
            <ArrowRight
              size={16}
              className="transition-transform duration-700 group-hover:translate-x-1"
            />
          </Link>
        </header>

        <section id="compare" className="mt-24 scroll-mt-24 sm:mt-28">
          <div className="max-w-3xl">
            <h2 className="font-serif text-3xl text-white sm:text-4xl">
              Two ways to build your server
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-white/55 sm:text-base">
              Both tiers offer tools to help your community. The difference
              is which plugins your server can access.
            </p>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-2 lg:gap-12">
            <section className="relative border-t-2 border-cyan-200/65 bg-[#0b1b2b]/55 px-6 py-8 sm:px-8">
              <h3 className="font-serif text-3xl text-cyan-100">
                Basic
              </h3>

              <p className="mt-5 max-w-md text-sm leading-7 text-white/60">
                Essential tools for community engagement, progression,
                economy, and moderation.
              </p>

              <div className="mt-9 flex items-end gap-3">
                <span className="font-serif text-5xl tabular-nums text-cyan-100">
                  {basicCount}
                </span>
                <span className="pb-1 text-sm text-white/50">
                  Basic plugins
                </span>
              </div>

              <div className="mt-8 border-t border-cyan-100/10 pt-6">
                <ul className="space-y-4">
                  {basicBenefits.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-3 text-sm text-white/75"
                    >
                      <Check size={16} className="shrink-0 text-cyan-200" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            <section className="relative border-t-2 border-amber-200/80 bg-[#171a21]/65 px-6 py-8 sm:px-8">
              <div className="flex items-center gap-3">
                <Crown size={22} className="text-amber-200" />
                <h3 className="font-serif text-3xl text-amber-100">
                  Premium
                </h3>
              </div>

              <p className="mt-5 max-w-md text-sm leading-7 text-white/60">
                More experiences and advanced tools for communities
                that want to expand what their server can do.
              </p>

              <div className="mt-9 flex items-end gap-3">
                <span className="font-serif text-5xl tabular-nums text-amber-100">
                  {premiumCount}
                </span>
                <span className="pb-1 text-sm text-white/50">
                  Premium plugins
                </span>
              </div>

              <div className="mt-8 border-t border-amber-100/15 pt-6">
                <ul className="space-y-4">
                  {premiumBenefits.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-3 text-sm text-white/75"
                    >
                      <Check size={16} className="shrink-0 text-amber-200" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <p className="mt-7 text-xs leading-6 text-amber-100/70">
                Requires an active Premium subscription.
              </p>
            </section>
          </div>

          <p className="mt-6 text-sm leading-6 text-white/45">
            Global Collaboration and InkBank are separate global systems,
            available independently of these plugin tiers.
          </p>
        </section>

        <section id="premium-purchase" className="mt-28 scroll-mt-24 sm:mt-32">
          <div className="grid gap-10 lg:grid-cols-[1fr_0.8fr] lg:items-end">
            <div>
              <h2 className="max-w-2xl font-serif text-3xl text-white sm:text-4xl">
                Give your community more
              </h2>
              <p className="mt-5 max-w-xl text-sm leading-7 text-white/55 sm:text-base">
                Unlock Premium-tier plugins directly through your Discord
                server. No separate account is needed.
              </p>
            </div>

            <div className="flex items-center justify-between gap-5 border-y border-amber-200/20 py-6 lg:justify-end lg:border-y-0 lg:py-0">
              <div>
                <p className="text-sm text-white/50">
                  One-time payment · 30 days
                </p>
                <p className="mt-2 font-serif text-4xl tabular-nums text-amber-100 sm:text-5xl">
                  ₹350
                </p>
                <p className="mt-2 text-xs text-white/45">
                  Approximately $4
                </p>
              </div>
              <Crown
                size={34}
                strokeWidth={1.2}
                className="text-amber-200/65"
              />
            </div>
          </div>

          <div className="mt-12 border-y border-white/[0.08]">
            <div className="grid gap-8 py-8 md:grid-cols-2 md:gap-12">
              <div>
                <h3 className="font-serif text-xl text-white">
                  One payment for 30 days
                </h3>
                <p className="mt-3 max-w-md text-sm leading-7 text-white/50">
                  Premium access lasts for 30 days from successful payment.
                </p>
              </div>
              <div className="md:border-l md:border-white/[0.08] md:pl-10">
                <h3 className="font-serif text-xl text-white">
                  No automatic renewal
                </h3>
                <p className="mt-3 max-w-md text-sm leading-7 text-white/50">
                  You decide whether to purchase another period when your
                  access expires. There are no recurring charges.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-14">
            <h3 className="font-serif text-2xl text-white">
              How to purchase Premium
            </h3>

            <ol className="mt-8 grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
              {purchaseSteps.map((step) => (
                <li key={step.number}>
                  <span className="font-mono text-xs text-amber-200/80">
                    {step.number}
                  </span>
                  <h4 className="mt-4 font-medium text-white">
                    {step.title}
                  </h4>
                  <p className="mt-2 text-sm leading-7 text-white/50">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-14 grid gap-10 md:grid-cols-2">
            <section className="border-l border-cyan-200/45 pl-5">
              <h3 className="font-serif text-xl text-white">
                Automatic activation
              </h3>
              <p className="mt-3 text-sm leading-7 text-white/55">
                After successful payment, Quill &amp; Ink automatically
                activates Premium for your server, usually in less than
                two seconds.
              </p>
            </section>

            <section className="border-l border-amber-200/50 pl-5">
              <h3 className="font-serif text-xl text-white">
                No recurring charges
              </h3>
              <p className="mt-3 text-sm leading-7 text-white/55">
                Your purchase covers 30 days. When access expires, you can
                purchase another period whenever you choose.
              </p>
            </section>
          </div>
        </section>

        <section className="mt-28 sm:mt-32">
          <div className="max-w-3xl">
            <h2 className="font-serif text-3xl text-white sm:text-4xl">
              The plugin catalogue
            </h2>
            <p className="mt-4 text-sm leading-7 text-white/55 sm:text-base">
              Browse the plugins available in each tier, organised by
              category.
            </p>
          </div>

          <div className="mt-14">
            <div className="flex items-center justify-between gap-4 border-b border-cyan-200/25 pb-5">
              <h3 className="font-serif text-2xl text-cyan-100">
                Basic plugins
              </h3>
              <span className="font-serif text-3xl tabular-nums text-cyan-100/80">
                {basicCount}
              </span>
            </div>

            {categories
              .filter((category) => category.id !== "global")
              .map((category) => (
                <PluginGroup
                  key={category.id}
                  title={category.name}
                  accent="basic"
                  items={basicPlugins.filter(
                    (plugin) => plugin.category === category.id
                  )}
                />
              ))}
          </div>

          <div className="mt-16">
            <div className="flex items-center justify-between gap-4 border-b border-amber-200/25 pb-5">
              <div className="flex items-center gap-3">
                <Crown size={19} className="text-amber-200" />
                <h3 className="font-serif text-2xl text-amber-100">
                  Premium plugins
                </h3>
              </div>
              <span className="font-serif text-3xl tabular-nums text-amber-100/80">
                {premiumCount}
              </span>
            </div>

            {categories
              .filter((category) => category.id !== "global")
              .map((category) => (
                <PluginGroup
                  key={category.id}
                  title={category.name}
                  accent="premium"
                  items={premiumPlugins.filter(
                    (plugin) => plugin.category === category.id
                  )}
                />
              ))}
          </div>
        </section>

        <section className="mt-28 border-t border-white/[0.08] pt-12 sm:mt-32">
          <div className="flex items-center gap-3">
            <HelpCircle size={19} className="text-cyan-200/75" />
            <h2 className="font-serif text-2xl text-white sm:text-3xl">
              Frequently asked questions
            </h2>
          </div>

          <div className="mt-8">
            {questions.map((item, index) => (
              <div
                key={item.question}
                className="grid gap-3 border-b border-white/[0.07] py-6 sm:grid-cols-[2rem_1fr] sm:gap-5"
              >
                <span className="pt-0.5 font-mono text-xs text-white/30">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-medium text-white/90">
                    {item.question}
                  </h3>
                  <p className="mt-3 max-w-3xl text-sm leading-7 text-white/55">
                    {item.answer}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-24 border-t border-white/[0.08] pt-10 sm:mt-28">
          <div className="flex flex-col justify-between gap-7 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-serif text-2xl text-white sm:text-3xl">
                Find what your community needs
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-white/50">
                Explore the plugins, read their descriptions, and find the
                right tools for your server.
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap gap-3">
              <Link
                href="/explore"
                className="group inline-flex min-h-11 items-center justify-center gap-3 rounded-lg bg-cyan-200 px-5 py-3 text-sm font-semibold text-[#061525] transition-[transform,background-color] duration-700 ease-in-out hover:-translate-y-0.5 hover:bg-cyan-100 active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-100 focus-visible:ring-offset-2 focus-visible:ring-offset-[#061525]"
              >
                Explore plugins
                <ArrowRight
                  size={16}
                  className="transition-transform duration-700 group-hover:translate-x-1"
                />
              </Link>

              <Link
                href="/docs/commands"
                className="group inline-flex min-h-11 items-center justify-center gap-3 rounded-lg border border-white/15 px-5 py-3 text-sm text-white/70 transition-[transform,color,border-color,background-color] duration-700 ease-in-out hover:-translate-y-0.5 hover:border-cyan-200/35 hover:bg-white/[0.04] hover:text-cyan-100 active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200/60"
              >
                Read the command guide
                <ArrowRight
                  size={16}
                  className="transition-transform duration-700 group-hover:translate-x-1"
                />
              </Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
