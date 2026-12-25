import Link from "next/link";
import { notFound } from "next/navigation";
import Reveal from "@/app/components/motion/Reveal";

import { plugins, type Plugin } from "@/app/data/plugins";
import {
    pluginDetails,
    type PluginDetail,
} from "@/app/data/plugin-details";

const DISCORD_INSTALL_URL =
    "https://discord.com/oauth2/authorize?client_id=1535187211958489208&permissions=2253294731390128&integration_type=0&scope=bot+applications.commands";
const SUPPORT_URL = "https://discord.gg/3qbKqxBJDa";

function getPlugin(pluginId: string): Plugin | undefined {
    return plugins.find((plugin) => plugin.id === pluginId);
}

function getPluginDetail(pluginId: string): PluginDetail | undefined {
    return pluginDetails.find((detail) => detail.pluginId === pluginId);
}

function getCommandFallbackDescription(command: string): string {
    return `Command reference for ${command}. Run it in Discord and follow the available options.`;
}

function getPluginFaq(
    plugin: Plugin,
    isPremium: boolean,
    isUnavailable: boolean,
) {
    return [
        {
            question: `How do I get started with ${plugin.name}?`,
            answer: isUnavailable
                ? `${plugin.name} is currently marked as unavailable in the catalogue. Its availability may change as development progresses.`
                : `Add Quill & Ink to your Discord server, then use the relevant slash commands in Discord. The commands listed on this page are a reference; availability can depend on the current bot release and server configuration.`,
        },
        {
            question: "Do I need to install a separate bot?",
            answer: "No separate plugin installation is described here. Quill & Ink is the bot, and its catalogue groups the features and systems it provides.",
        },
        {
            question: "Is this plugin free?",
            answer: isPremium
                ? `${plugin.name} is listed as a Premium plugin. Visit the pricing page for the current Premium offering and purchase details.`
                : `${plugin.name} is listed in the Basic tier. Check the plugin's current status and command reference for any requirements.`,
        },
        {
            question: "Why might a command not work in my server?",
            answer: "A command may depend on the current bot release, your permissions, server configuration, or the plugin's availability. Check the command spelling and your server's setup before trying again.",
        },
        {
            question: "Where can I get help?",
            answer: "Visit the Quill & Ink support server for assistance with setup, commands, or troubleshooting.",
        },
    ];
}

const linkStyle =
    "rounded-sm transition-colors duration-500 ease-in-out hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200/70 focus-visible:ring-offset-4 focus-visible:ring-offset-[#0b1420]";

const cyanButton =
    "group inline-flex min-h-12 min-w-[9.5rem] items-center justify-center gap-3 rounded-lg border border-cyan-300/25 bg-cyan-300/[0.08] px-6 py-3 text-center text-sm font-semibold leading-5 text-cyan-100 transition-[color,background-color,border-color,transform,box-shadow] duration-500 ease-out hover:-translate-y-0.5 hover:border-cyan-200/50 hover:bg-cyan-300/[0.15] hover:text-white hover:shadow-[0_8px_24px_rgba(34,211,238,0.08)] active:translate-y-0 active:scale-[0.98] active:bg-cyan-300/[0.2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200/80 focus-visible:ring-offset-4 focus-visible:ring-offset-[#0b1420]";

const premiumButton =
    "group inline-flex min-h-12 min-w-[9.5rem] items-center justify-center gap-3 rounded-lg border border-amber-300/25 bg-amber-300/[0.07] px-6 py-3 text-center text-sm font-semibold leading-5 text-amber-200 transition-[color,background-color,border-color,transform,box-shadow] duration-500 ease-out hover:-translate-y-0.5 hover:border-amber-200/55 hover:bg-amber-300/[0.14] hover:text-amber-100 hover:shadow-[0_8px_24px_rgba(217,170,80,0.08)] active:translate-y-0 active:scale-[0.98] active:bg-amber-300/[0.18] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-200/80 focus-visible:ring-offset-4 focus-visible:ring-offset-[#0b1420]";

const neutralButton =
    "group inline-flex min-h-12 min-w-[9.5rem] items-center justify-center gap-3 rounded-lg border border-white/10 bg-white/[0.02] px-6 py-3 text-center text-sm font-medium leading-5 text-slate-300 transition-[color,background-color,border-color,transform] duration-500 ease-out hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/[0.06] hover:text-white active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-4 focus-visible:ring-offset-[#0b1420]";

const textLink =
    "group inline-flex min-h-10 items-center gap-2 rounded-sm py-2 text-sm font-medium transition-colors duration-500 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200/70 focus-visible:ring-offset-4 focus-visible:ring-offset-[#0b1420]";

export default async function PluginPage({
    params,
}: {
    params: Promise<{ pluginId: string }>;
}) {
    const { pluginId } = await params;
    const plugin = getPlugin(pluginId);

    if (!plugin) notFound();

    const detail = getPluginDetail(plugin.id);
    const isPremium = plugin.tier === "Premium";
    const isUnavailable = plugin.status === "unavailable";
    const commandDetails = detail?.commands ?? [];
    const features = detail?.features ?? [];

    const documentedCommands =
        commandDetails.length > 0
            ? commandDetails
            : (plugin.commands ?? []).map((command) => ({
                  command,
                  description: getCommandFallbackDescription(command),
              }));

    const faq = getPluginFaq(plugin, isPremium, isUnavailable);
    const tierStyle = isPremium ? "text-amber-200" : "text-cyan-200";

    return (
        <main className="min-h-screen overflow-hidden text-white">
            <nav className="border-b border-white/[0.07]">
                <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-5 sm:px-6 lg:px-8">
                    <Link
                        href="/"
                        className="shrink-0 rounded-sm text-sm font-semibold tracking-[0.14em] text-white transition-colors duration-500 hover:text-cyan-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200/70 focus-visible:ring-offset-4 focus-visible:ring-offset-[#0b1420]"
                    >
                        QUILL &amp; INK
                    </Link>

                    <div className="hidden items-center gap-7 text-sm text-slate-400 md:flex">
                        <Link href="/explore" className="text-slate-200 transition-colors duration-500 hover:text-white">
                            Explore
                        </Link>
                        <Link href="/pricing" className={linkStyle}>Pricing</Link>
                        <Link href="/about" className={linkStyle}>About</Link>
                        <Link href="/contact" className={linkStyle}>Contact</Link>
                    </div>

                    <a href={DISCORD_INSTALL_URL} target="_blank" rel="noopener noreferrer" className={cyanButton}>
                        Add to Discord
                        <span aria-hidden="true" className="transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-0.5">↗</span>
                    </a>
                </div>
            </nav>

            <div className="mx-auto max-w-7xl px-5 pb-24 pt-9 sm:px-6 sm:pt-12 lg:px-8">
                <Link href="/explore" className="group inline-flex min-h-10 items-center gap-3 rounded-sm py-2 text-sm text-slate-500 transition-colors duration-500 hover:text-cyan-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200/70 focus-visible:ring-offset-4 focus-visible:ring-offset-[#0b1420]">
                    <span className="transition-transform duration-500 group-hover:-translate-x-1" aria-hidden="true">←</span>
                    Back to Explore
                </Link>

                <Reveal className="mt-9 sm:mt-12">
                    <section aria-labelledby="plugin-title" className="max-w-4xl border-b border-white/[0.1] pb-14 sm:pb-16">
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-slate-400">
                            <span>{plugin.category}</span>
                            <span aria-hidden="true" className="text-slate-700">/</span>
                            <span className={tierStyle}>{plugin.tier}</span>
                            {plugin.tag && <>
                                <span aria-hidden="true" className="text-slate-700">/</span>
                                <span>{plugin.tag}</span>
                            </>}
                        </div>

                        <h1 id="plugin-title" className="mt-7 max-w-4xl break-words text-4xl font-semibold leading-[1.12] text-white sm:text-5xl lg:text-6xl">
                            {detail?.headline ?? plugin.name}
                        </h1>

                        <p className="mt-7 max-w-3xl text-base leading-8 text-slate-400 sm:text-lg">
                            {detail?.introduction ?? plugin.description ?? `Discover ${plugin.name}, a Quill & Ink system designed to support your Discord community.`}
                        </p>

                        <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm">
                            <span className={isUnavailable ? "text-red-300" : "text-emerald-300"}>
                                <span aria-hidden="true" className="mr-2">●</span>
                                {isUnavailable ? "Currently unavailable" : "Listed in catalogue"}
                            </span>
                            <span className="text-slate-600">
                                {documentedCommands.length} documented {documentedCommands.length === 1 ? "command" : "commands"}
                            </span>
                        </div>

                        <div className="mt-9 flex flex-wrap gap-3">
                            {!isUnavailable && <a href={DISCORD_INSTALL_URL} target="_blank" rel="noopener noreferrer" className={cyanButton}>
                                Add Quill &amp; Ink <span aria-hidden="true" className="transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-0.5">↗</span>
                            </a>}
                            {isPremium && <Link href="/pricing" className={premiumButton}>
                                Explore Premium <span aria-hidden="true" className="transition-transform duration-500 group-hover:translate-x-1">→</span>
                            </Link>}
                            <a href={SUPPORT_URL} target="_blank" rel="noopener noreferrer" className={neutralButton}>Get support</a>
                        </div>

                        {isUnavailable && <p className="mt-6 max-w-2xl text-sm leading-7 text-slate-500">
                            This plugin is listed for reference but is currently marked unavailable. Check back for updates before planning your server setup around it.
                        </p>}
                    </section>
                </Reveal>

                {features.length > 0 && <Reveal className="mt-20 sm:mt-28">
                    <section aria-labelledby="features-title">
                        <div className="mb-10 max-w-2xl">
                            <p className="text-sm text-slate-500">Inside this plugin</p>
                            <h2 id="features-title" className="mt-3 text-3xl font-semibold text-white sm:text-4xl">What you can do with it</h2>
                            <p className="mt-4 leading-7 text-slate-400">Explore the capabilities documented for {plugin.name}.</p>
                        </div>

                        <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                            {features.map((feature, index) => <article key={feature.title} className="border-t border-white/[0.12] pt-6 transition-colors duration-500 hover:border-cyan-300/40">
                                <span className="text-sm tabular-nums text-slate-600">{String(index + 1).padStart(2, "0")}</span>
                                <h3 className="mt-6 text-xl font-semibold text-white">{feature.title}</h3>
                                <p className="mt-3 text-sm leading-7 text-slate-400">{feature.description}</p>
                            </article>)}
                        </div>
                    </section>
                </Reveal>}

                <Reveal className="mt-20 sm:mt-28">
                    <div className="grid items-start gap-14 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-20">
                        <section aria-labelledby="commands-title" className="min-w-0">
                            <div className="mb-3 text-sm text-slate-500">Reference / {plugin.name}</div>
                            <h2 id="commands-title" className="text-3xl font-semibold text-white sm:text-4xl">Commands</h2>
                            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-400">
                                Documented commands associated with {plugin.name}. Exact availability may depend on the current release and your server configuration.
                            </p>

                            {documentedCommands.length > 0 ? <div className="mt-9 border-t border-white/[0.12]">
                                {documentedCommands.map((command, index) => <div key={command.command} className="group grid gap-3 border-b border-white/[0.08] py-6 transition-colors duration-500 hover:border-cyan-300/30 sm:grid-cols-[minmax(150px,0.7fr)_minmax(0,1.3fr)] sm:gap-8">
                                    <div className="flex min-w-0 items-start gap-4">
                                        <span className="pt-1 text-xs tabular-nums text-slate-600">{String(index + 1).padStart(2, "0")}</span>
                                        <code className="h-fit max-w-full break-all text-sm font-medium text-cyan-200 transition-colors duration-500 group-hover:text-cyan-100">{command.command}</code>
                                    </div>
                                    <p className="text-sm leading-7 text-slate-400">{command.description}</p>
                                </div>)}
                            </div> : <div className="mt-9 border-t border-white/[0.12] py-8">
                                <p className="text-base font-medium text-slate-300">Command documentation is being prepared.</p>
                                <p className="mt-3 text-sm leading-7 text-slate-500">Visit the support server if you need help identifying the commands currently available for this plugin.</p>
                                <a href={SUPPORT_URL} target="_blank" rel="noopener noreferrer" className={`${textLink} mt-3 text-cyan-200 hover:text-white`}>Visit support <span aria-hidden="true" className="transition-transform duration-500 group-hover:translate-x-1">↗</span></a>
                            </div>}
                        </section>

                        <aside className="space-y-10 lg:pt-2">
                            <section>
                                <h2 className="text-xl font-semibold text-white">Plugin overview</h2>
                                <p className="mt-3 text-sm leading-7 text-slate-400">{plugin.description}</p>
                                <dl className="mt-7 border-t border-white/[0.1] text-sm">
                                    <div className="flex justify-between gap-4 border-b border-white/[0.07] py-4">
                                        <dt className="text-slate-500">Category</dt>
                                        <dd className="text-right text-slate-300">{plugin.category}</dd>
                                    </div>
                                    <div className="flex justify-between gap-4 border-b border-white/[0.07] py-4">
                                        <dt className="text-slate-500">Tier</dt>
                                        <dd className={`text-right ${tierStyle}`}>{plugin.tier}</dd>
                                    </div>
                                    <div className="flex justify-between gap-4 border-b border-white/[0.07] py-4">
                                        <dt className="text-slate-500">Status</dt>
                                        <dd className={isUnavailable ? "text-right text-red-200" : "text-right text-emerald-200"}>{isUnavailable ? "Unavailable" : "Listed"}</dd>
                                    </div>
                                </dl>
                            </section>

                            {!isUnavailable && <section className="border-t border-white/[0.1] pt-7">
                                <h2 className="text-xl font-semibold text-white">Get started</h2>
                                <p className="mt-3 text-sm leading-7 text-slate-400">Bring Quill &amp; Ink into your Discord server and explore its available features.</p>
                                <a href={DISCORD_INSTALL_URL} target="_blank" rel="noopener noreferrer" className={`${cyanButton} mt-5 w-full`}>
                                    Add Quill &amp; Ink <span aria-hidden="true" className="transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-0.5">↗</span>
                                </a>
                            </section>}

                            {isPremium && <section className="border-t border-amber-300/20 pt-7">
                                <p className="text-sm font-medium text-amber-200">Premium access</p>
                                <p className="mt-3 text-sm leading-7 text-slate-400">This plugin is listed as part of Quill &amp; Ink Premium.</p>
                                <Link href="/pricing" className={`${textLink} mt-3 text-amber-200 hover:text-amber-100`}>View Premium <span aria-hidden="true" className="transition-transform duration-500 group-hover:translate-x-1">→</span></Link>
                            </section>}

                            <section className="border-t border-white/[0.1] pt-7">
                                <h2 className="text-xl font-semibold text-white">Need a hand?</h2>
                                <p className="mt-3 text-sm leading-7 text-slate-500">Get help with setup, commands, and troubleshooting from the community.</p>
                                <a href={SUPPORT_URL} target="_blank" rel="noopener noreferrer" className={`${textLink} mt-3 text-cyan-200 hover:text-white`}>Open support server <span aria-hidden="true" className="transition-transform duration-500 group-hover:translate-x-1">↗</span></a>
                            </section>
                        </aside>
                    </div>
                </Reveal>

                <Reveal className="mt-20 sm:mt-28">
                    <section aria-labelledby="faq-title" className="mx-auto max-w-4xl">
                        <div className="mb-9 max-w-2xl">
                            <p className="text-sm text-slate-500">A few things worth knowing</p>
                            <h2 id="faq-title" className="mt-3 text-3xl font-semibold text-white sm:text-4xl">Frequently asked questions</h2>
                            <p className="mt-4 text-sm leading-7 text-slate-400 sm:text-base">Useful details before you start using {plugin.name} in your community.</p>
                        </div>

                        <div className="border-y border-white/[0.1]">
                            {faq.map((item, index) => <details key={item.question} className="group border-b border-white/[0.07] py-5 last:border-b-0" open={index === 0}>
                                <summary className="flex min-h-10 cursor-pointer list-none items-center justify-between gap-5 rounded-sm py-2 text-left text-sm font-medium text-slate-200 transition-colors duration-500 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200/70 focus-visible:ring-offset-4 focus-visible:ring-offset-[#0b1420] marker:hidden [&::-webkit-details-marker]:hidden">
                                    <span>{item.question}</span>
                                    <span aria-hidden="true" className="shrink-0 text-lg text-cyan-200/70 transition-transform duration-500 group-open:rotate-45">+</span>
                                </summary>
                                <div className="max-w-3xl pt-4">
                                    <p className="text-sm leading-7 text-slate-400">{item.answer}</p>
                                    {index === 0 && !isUnavailable && <a href={DISCORD_INSTALL_URL} target="_blank" rel="noopener noreferrer" className={`${textLink} mt-3 text-cyan-200 hover:text-white`}>Add Quill &amp; Ink <span aria-hidden="true">↗</span></a>}
                                    {index === 2 && isPremium && <Link href="/pricing" className={`${textLink} mt-3 text-amber-200 hover:text-amber-100`}>View Premium <span aria-hidden="true">→</span></Link>}
                                    {index === 4 && <a href={SUPPORT_URL} target="_blank" rel="noopener noreferrer" className={`${textLink} mt-3 text-cyan-200 hover:text-white`}>Visit support server <span aria-hidden="true">↗</span></a>}
                                </div>
                            </details>)}
                        </div>
                    </section>
                </Reveal>

                <Reveal className="mt-20 sm:mt-28">
                    <section className="border-y border-white/[0.1] py-14 text-center sm:py-20">
                        <div className="mx-auto max-w-2xl">
                            <p className="text-sm text-slate-500">Built for communities</p>
                            <h2 className="mt-5 text-3xl font-semibold leading-tight text-white sm:text-4xl">Ready to discover what your server can do?</h2>
                            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-slate-400 sm:text-base">Explore the rest of the collection or bring Quill &amp; Ink into your Discord community.</p>
                            <div className="mt-8 flex flex-wrap justify-center gap-3">
                                {!isUnavailable && <a href={DISCORD_INSTALL_URL} target="_blank" rel="noopener noreferrer" className={cyanButton}>
                                    Add to Discord <span aria-hidden="true" className="transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-0.5">↗</span>
                                </a>}
                                <Link href="/explore" className={neutralButton}>Explore all plugins <span aria-hidden="true" className="transition-transform duration-500 group-hover:translate-x-1">→</span></Link>
                            </div>
                        </div>
                    </section>
                </Reveal>
            </div>

        </main>
    );
}
