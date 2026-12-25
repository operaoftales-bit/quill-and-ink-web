
import type { Metadata } from "next";
import Link from "next/link";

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
        <main className="min-h-screen overflow-hidden px-5 pb-20 pt-10 text-[#f5f7f8] selection:bg-[#65d9ee]/25 sm:px-8 sm:pt-14">
            <div className="mx-auto max-w-6xl">
                <Link
                    href="/"
                    className="group inline-flex min-h-11 items-center gap-3 text-sm text-[#b5c5d0] transition-colors duration-700 hover:text-[#83dce9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#83dce9]"
                >
                    <span
                        aria-hidden="true"
                        className="transition-transform duration-700 group-hover:-translate-x-1"
                    >
                        ←
                    </span>
                    Back to Home
                </Link>

                <header className="mx-auto mt-12 max-w-3xl text-center sm:mt-16">
                    <h1 className="font-serif text-4xl font-medium leading-tight text-white sm:text-6xl">
                        Community Network
                    </h1>

                    <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#b5c5d0] sm:text-base">
                        Discover Discord communities, meet new people, and
                        find a place to connect.
                    </p>
                </header>

                <section className="mt-12 sm:mt-16">
                    <CommunityDirectory />
                </section>

                <section className="mt-20 border-y border-[#64869b]/20 py-10 sm:py-12">
                    <div className="mx-auto max-w-2xl text-center">
                        <h2 className="font-serif text-2xl text-white sm:text-3xl">
                            Have a community of your own?
                        </h2>

                        <p className="mt-4 text-sm leading-7 text-[#b5c5d0]">
                            Add Quill &amp; Ink to your server and submit
                            your community for review using{" "}
                            <code className="font-mono text-[#91e3ed]">
                                /community add
                            </code>
                        </p>

                        <a
                            href="https://discord.com/oauth2/authorize?client_id=1535187211958489208&permissions=2253294731390128&integration_type=0&scope=bot+applications.commands"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group mt-7 inline-flex min-h-11 items-center justify-center gap-3 rounded-lg bg-[#83dce9] px-6 py-3 text-sm font-semibold text-[#061525] transition-[transform,background-color] duration-700 ease-in-out hover:-translate-y-0.5 hover:bg-[#a1e8f0] active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a1e8f0] focus-visible:ring-offset-2 focus-visible:ring-offset-[#061525]"
                        >
                            Add Quill &amp; Ink
                            <span
                                aria-hidden="true"
                                className="transition-transform duration-700 group-hover:translate-x-1"
                            >
                                ↗
                            </span>
                        </a>
                    </div>
                </section>

                <CommunityManagement />
            </div>
        </main>
    );
}
