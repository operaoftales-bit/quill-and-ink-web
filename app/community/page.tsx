
import type { Metadata } from "next";

import CommunityDirectory from "./components/CommunityDirectory";
import CommunityManagement from "./components/CommunityManagement";

const SITE_URL = "https://quill-and-ink-web.vercel.app";

export const metadata: Metadata = {
    title: "Community Network",
    description:
        "Discover Discord communities using Quill & Ink. Explore servers, find new places to connect, and introduce your own community.",
    alternates: {
        canonical: `${SITE_URL}/community`
    },
    openGraph: {
        title: "Community Network | Quill & Ink",
        description:
            "Find your next Discord community in the Quill & Ink Community Network.",
        url: `${SITE_URL}/community`,
        type: "website"
    }
};

export default function CommunityPage() {
    return (
        <main className="min-h-screen overflow-hidden px-5 pb-20 pt-20 text-[#f5f7f8] selection:bg-[#65d9ee]/25 sm:px-8 sm:pt-28">
            <div className="mx-auto max-w-6xl">
                <div className="mx-auto max-w-3xl text-center">
                    <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-[#79d9e9] sm:text-[11px]">
                        Quill &amp; Ink
                    </p>

                    <h1 className="mt-4 font-serif text-4xl font-medium tracking-[-0.04em] text-[#f3f4f0] sm:text-6xl">
                        Community Network
                    </h1>

                    <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#a7bdca] sm:text-base">
                        Every server has a story. Discover communities,
                        meet new people, and find a place where you belong.
                    </p>

                    <div className="mx-auto mt-7 flex items-center justify-center gap-3">
                        <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#79d9e9]/60" />
                        <span className="text-sm text-[#d0b16b]">✦</span>
                        <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#d0b16b]/60" />
                    </div>
                </div>

                {/* Public Community Directory */}
                <section className="mt-12 sm:mt-16">
                    <CommunityDirectory />
                </section>

                {/* Add Quill & Ink */}
                <section className="mt-16 rounded-3xl border border-[#64869b]/25 bg-gradient-to-br from-[#10273a]/80 to-[#091a2a]/90 px-6 py-9 text-center sm:px-10">
                    <p className="text-[10px] uppercase tracking-[0.3em] text-[#79d9e9]">
                        Have a community of your own?
                    </p>

                    <h2 className="mt-3 font-serif text-2xl text-[#f3f4f0] sm:text-3xl">
                        Give your server a place here.
                    </h2>

                    <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-[#a7bdca]">
                        Add Quill &amp; Ink to your server and use
                        <span className="mx-1 rounded bg-[#142c3e] px-2 py-1 font-mono text-[#91e3ed]">
                            /community add
                        </span>
                        to submit your community for review.
                    </p>

                    <a
                        href="https://discord.com/oauth2/authorize?client_id=1535187211958489208&permissions=2253294731390128&integration_type=0&scope=bot+applications.commands"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#d0b16b] px-6 py-3 text-sm font-semibold text-[#101a22] transition hover:-translate-y-0.5 hover:bg-[#e3cc91] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e3cc91]"
                    >
                        Add Quill &amp; Ink
                        <span aria-hidden="true">↗</span>
                    </a>
                </section>

                {/* Community Management */}
                <CommunityManagement />
            </div>
        </main>
    );
}
