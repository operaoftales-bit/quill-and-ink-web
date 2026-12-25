
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Add Quill & Ink to your server",
    description:
      "Start by inviting Quill & Ink to your Discord server through the official website.",
    details: [
      "Open the Quill & Ink website.",
      "Choose the option to add the bot to your server.",
      "Select the Discord server you manage.",
      "Review the permissions shown by Discord and authorize the bot.",
    ],
    note: "You need permission to manage the server to add a bot to it.",
  },
  {
    number: "02",
    title: "Check the bot's permissions",
    description:
      "Quill & Ink needs the right permissions to perform its tasks. Without them, some features may not work as expected.",
    details: [
      "Make sure the bot can view the channels where you want to use it.",
      "Check that it can send messages and embed links where needed.",
      "Allow additional permissions only when the features you use require them.",
      "If a command fails, check the bot's role and channel permissions first.",
    ],
    note: "Discord channel permissions can override permissions granted at the server level.",
  },
  {
    number: "03",
    title: "Explore the available plugins",
    description:
      "You don't need to use every feature. Start with the plugins that suit your community.",
    details: [
      "Visit the Explore page to see the available plugins.",
      "Read about what each plugin does.",
      "Check whether the feature is available on Basic or requires Premium.",
      "Set up the features you actually want to use.",
    ],
    note: "Some features may need additional configuration before they are ready to use.",
    link: { label: "Explore plugins", href: "/explore" },
  },
  {
    number: "04",
    title: "Learn how commands work",
    description:
      "Commands are how you interact with Quill & Ink. Discord will show command options and descriptions as you use them.",
    details: [
      "Type / in a server channel to open Discord's command picker.",
      "Find the Quill & Ink command you want to use.",
      "Fill in the options shown by Discord.",
      "Submit the command and follow the response.",
    ],
    note: "A command may only be available to members with the required server permissions.",
    link: { label: "Read the commands guide", href: "/docs/commands" },
  },
  {
    number: "05",
    title: "Make yourself at home",
    description:
      "Once the basics are ready, explore the wider Quill & Ink experience and make it your own.",
    details: [
      "Try the features your community will enjoy.",
      "Read the individual guides when you need help.",
      "Explore global systems that connect participating servers.",
      "Consider Premium if your community needs its additional features.",
    ],
    note: "You can start small and expand your server's setup whenever you're ready.",
  },
];

const toc = [
  { id: "before-starting", label: "Before you begin" },
  { id: "getting-started", label: "Your first five steps" },
  { id: "need-help", label: "Need a little help?" },
  { id: "next-steps", label: "Where to go next" },
];

const nextGuides = [
  {
    title: "Command guide",
    description: "Learn how to use commands.",
    href: "/docs/commands",
  },
  {
    title: "Basic & Premium",
    description: "Understand the available tiers.",
    href: "/docs/tiers",
  },
  {
    title: "Global Collaboration",
    description: "Learn about connecting servers.",
    href: "/docs/collaboration",
  },
  {
    title: "InkBank",
    description: "Understand your server's reserve.",
    href: "/docs/inkbank",
  },
];

export default function GettingStartedPage() {
  return (
    <main className="min-h-screen text-white">
      <div className="mx-auto max-w-7xl px-5 pb-24 pt-10 sm:px-8 lg:px-10">
        <Link
          href="/docs"
          className="group mb-12 inline-flex min-h-11 items-center gap-3 rounded-lg px-4 py-2.5 text-sm text-white/60 transition-colors duration-300 hover:bg-white/[0.045] hover:text-cyan-200 active:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200/60"
        >
          <ArrowLeft
            size={16}
            className="transition-transform duration-300 group-hover:-translate-x-1"
          />
          Back to documentation
        </Link>

        <header className="max-w-3xl">
          <h1 className="font-serif text-4xl leading-tight text-white sm:text-5xl lg:text-6xl">
            Getting started
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-white/60 sm:text-lg">
            New around here? No worries. We'll walk you through the basics,
            from inviting the bot to discovering the features that make your
            community feel like home.
          </p>

          <a
            href="#getting-started"
            className="group mt-7 inline-flex min-h-11 items-center justify-center gap-3 rounded-lg bg-cyan-200 px-5 py-3 text-sm font-semibold text-[#061525] transition-colors duration-300 hover:bg-cyan-100 active:bg-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-100 focus-visible:ring-offset-2 focus-visible:ring-offset-[#061525]"
          >
            Let's get started
            <ArrowRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </a>
        </header>

        <div className="mt-16 grid gap-12 lg:grid-cols-[200px_minmax(0,1fr)] lg:gap-16">
          <aside className="hidden lg:block">
            <div className="sticky top-24">
              <p className="mb-4 text-sm font-semibold text-white/75">
                On this page
              </p>

              <nav className="space-y-1">
                {toc.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className="block rounded-lg px-3 py-2.5 text-sm text-white/50 transition-colors duration-300 hover:bg-white/[0.04] hover:text-cyan-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200/60"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
            </div>
          </aside>

          <article className="min-w-0 max-w-4xl">
            <section id="before-starting" className="scroll-mt-24">
              <h2 className="font-serif text-2xl sm:text-3xl">
                Before you begin
              </h2>

              <p className="mt-4 max-w-3xl leading-8 text-white/60">
                You only need a Discord server and permission to manage it.
                It's also helpful to have an idea of what you want Quill & Ink
                to do for your community. You can always explore more features
                later.
              </p>

              <p className="mt-5 border-l-2 border-cyan-200/50 py-1 pl-4 text-sm leading-7 text-white/55">
                <span className="font-medium text-cyan-200">
                  A little preparation goes a long way.
                </span>{" "}
                Make sure you can manage your server's roles, channels, and
                integrations. You may need these when configuring individual
                features.
              </p>
            </section>

            <section id="getting-started" className="mt-16 scroll-mt-24">
              <div className="mb-8">
                <h2 className="font-serif text-2xl sm:text-3xl">
                  Your first five steps
                </h2>
                <p className="mt-4 leading-8 text-white/50">
                  Take your time. There's no need to configure everything at
                  once.
                </p>
              </div>

              <div className="border-y border-white/10">
                {steps.map((step) => (
                  <section
                    key={step.number}
                    className="border-b border-white/[0.08] py-8 last:border-b-0 sm:py-9"
                  >
                    <div className="grid gap-4 sm:grid-cols-[64px_minmax(0,1fr)] sm:gap-6">
                      <p className="font-serif text-3xl tabular-nums text-cyan-200/65">
                        {step.number}
                      </p>

                      <div className="min-w-0">
                        <h3 className="font-serif text-xl text-white sm:text-2xl">
                          {step.title}
                        </h3>

                        <p className="mt-3 leading-7 text-white/55">
                          {step.description}
                        </p>

                        <ol className="mt-5 space-y-3">
                          {step.details.map((detail, index) => (
                            <li
                              key={detail}
                              className="grid grid-cols-[24px_minmax(0,1fr)] gap-3 text-sm leading-7 text-white/70"
                            >
                              <span className="pt-0.5 text-xs tabular-nums text-white/35">
                                {index + 1}.
                              </span>
                              <span>{detail}</span>
                            </li>
                          ))}
                        </ol>

                        <p className="mt-5 border-l border-amber-200/45 py-1 pl-3 text-sm leading-7 text-white/50">
                          <span className="font-medium text-amber-200/85">
                            Good to know:
                          </span>{" "}
                          {step.note}
                        </p>

                        {step.link && (
                          <Link
                            href={step.link.href}
                            className="group mt-5 inline-flex min-h-11 items-center justify-center gap-3 rounded-lg px-4 py-2.5 text-sm font-medium text-cyan-200 transition-colors duration-300 hover:bg-cyan-300/[0.07] hover:text-cyan-100 active:bg-cyan-300/[0.12] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200/60"
                          >
                            {step.link.label}
                            <ArrowRight
                              size={15}
                              className="transition-transform duration-300 group-hover:translate-x-1"
                            />
                          </Link>
                        )}
                      </div>
                    </div>
                  </section>
                ))}
              </div>
            </section>

            <section id="need-help" className="mt-16 scroll-mt-24">
              <h2 className="font-serif text-2xl sm:text-3xl">
                Need a little help?
              </h2>

              <p className="mt-4 leading-8 text-white/55">
                If something isn't working, don't worry. Most setup problems
                come down to permissions or configuration.
              </p>

              <div className="mt-7">
                <div className="border-b border-white/[0.08] py-5">
                  <h3 className="font-medium text-white">
                    The bot isn't responding to my command.
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-white/50">
                    Check that the bot is online, that the command is available
                    in your server, and that it has permission to access the
                    channel.
                  </p>
                </div>

                <div className="border-b border-white/[0.08] py-5">
                  <h3 className="font-medium text-white">
                    I can't see a command.
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-white/50">
                    Some commands depend on the enabled features or your
                    Discord permissions. Check the relevant command guide.
                  </p>
                </div>

                <div className="py-5">
                  <h3 className="font-medium text-white">
                    A feature isn't working as expected.
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-white/50">
                    Visit that feature's guide and check its setup instructions
                    and requirements.
                  </p>
                </div>
              </div>
            </section>

            <section id="next-steps" className="mt-16 scroll-mt-24">
              <h2 className="font-serif text-2xl sm:text-3xl">
                There's plenty more to discover.
              </h2>

              <p className="mt-4 max-w-2xl leading-8 text-white/55">
                Now that you've got the basics, take a look at the guides
                below. They'll help you understand the tools and systems
                available to your community.
              </p>

              <div className="mt-7">
                {nextGuides.map((guide) => (
                  <Link
                    key={guide.href}
                    href={guide.href}
                    className="group flex min-h-[76px] items-center justify-between gap-5 rounded-lg px-4 py-4 transition-colors duration-300 hover:bg-white/[0.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200/60"
                  >
                    <span>
                      <span className="block font-medium text-white transition-colors duration-300 group-hover:text-cyan-100">
                        {guide.title}
                      </span>
                      <span className="mt-1 block text-sm text-white/45">
                        {guide.description}
                      </span>
                    </span>

                    <ArrowRight
                      size={18}
                      className="shrink-0 text-cyan-200/70 transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </Link>
                ))}
              </div>

              <Link
                href="/docs"
                className="group mt-7 inline-flex min-h-11 items-center justify-center gap-3 rounded-lg border border-white/15 px-5 py-3 text-sm text-white/75 transition-colors duration-300 hover:border-cyan-200/35 hover:bg-white/[0.04] hover:text-cyan-100 active:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200/60"
              >
                <ArrowLeft
                  size={15}
                  className="transition-transform duration-300 group-hover:-translate-x-1"
                />
                Back to all documentation
              </Link>
            </section>
          </article>
        </div>
      </div>
    </main>
  );
}
