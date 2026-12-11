
import type { Metadata } from "next";

const SITE_URL = "https://quill-and-ink-web.vercel.app";

export const metadata: Metadata = {
  title: "Explore Quill & Ink Plugins and Features",
  description:
    "Explore Quill & Ink, a modular Discord bot with moderation, economy, community management, interactive games, global systems, and customizable server plugins.",

  alternates: {
    canonical: `${SITE_URL}/explore`,
  },

  openGraph: {
    type: "website",
    url: `${SITE_URL}/explore`,
    siteName: "Quill & Ink",
    title: "Explore Quill & Ink | Discord Bot Plugins",
    description:
      "Discover the plugins, global systems, moderation tools, economy features, and interactive games available in Quill & Ink.",
    images: [
      {
        url: `${SITE_URL}/og-preview-v2.gif`,
        alt: "Explore Quill & Ink Discord bot plugins",
        width: 480,
        height: 270,
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Explore Quill & Ink Plugins",
    description:
      "Discover moderation, economy, games, and community tools for your Discord server.",
    images: [`${SITE_URL}/og-preview-v2.gif`],
  },
};

export default function ExploreLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
