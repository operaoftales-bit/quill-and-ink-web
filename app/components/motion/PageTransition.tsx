
"use client";

import { gsap } from "gsap";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

const FEATURES = [
  { label: "GAME TIP", title: "/rps", description: "Challenge another member to Rock, Paper, Scissors." },
  { label: "GAME TIP", title: "/dice", description: "Try your luck with a roll of the dice." },
  { label: "GAME TIP", title: "/slots", description: "Give the slots a spin and see what you win." },
  { label: "GAME TIP", title: "/odd-even", description: "Pick odd or even and test your luck." },
  { label: "GAME TIP", title: "/tictactoe", description: "Challenge someone to a classic game of Tic-Tac-Toe." },
  { label: "GAME TIP", title: "/connectfour", description: "Connect four pieces before your opponent does." },
  { label: "GAME TIP", title: "/battleship", description: "Find your opponent's ships before they find yours." },
  { label: "GAME TIP", title: "/scramble", description: "Unscramble the letters before time runs out." },
  { label: "GAME TIP", title: "/liesandties", description: "Put your guessing skills to the test." },
  { label: "GAME TIP", title: "/midnightduel", description: "Enter a duel and see who comes out on top." },
  { label: "GAME TIP", title: "/russianroulette", description: "Take a chance in a risky game of luck." },

  { label: "COMMUNITY", title: "Leveling", description: "Members earn XP and progress through server levels." },
  { label: "COMMUNITY", title: "Reaction Roles", description: "Let members assign or remove roles through reactions." },
  { label: "COMMUNITY", title: "Welcome", description: "Set up welcome messages, direct messages, and leave messages." },
  { label: "COMMUNITY", title: "Birthday Tracker", description: "Celebrate birthdays with reminders, announcements, and optional gifts." },
  { label: "COMMUNITY", title: "Confessions", description: "Receive anonymous submissions with private moderation." },
  { label: "COMMUNITY", title: "Store", description: "Create a server store where members can spend their Nickel." },
  { label: "COMMUNITY", title: "Anchor", description: "Create persistent custom embed messages for your server." },
  { label: "COMMUNITY", title: "Bulletin", description: "Save community-nominated messages in a dedicated bulletin channel." },
  { label: "COMMUNITY", title: "Invite Tracker", description: "Track invitations, recognize inviters, and reward milestones." },
  { label: "COMMUNITY", title: "Booster Perks", description: "Reward server boosters with roles, milestones, and animated cards." },
  { label: "COMMUNITY", title: "Voice Channels", description: "Use Create Voice Channel to spawn a temporary voice channel." },
  { label: "COMMUNITY", title: "Opera Assistant", description: "Build a server assistant with custom knowledge and personality." },

  { label: "ECONOMY", title: "Nickel", description: "Earn, spend, transfer, and manage your server currency." },
  { label: "ECONOMY", title: "/daily", description: "Claim your daily reward and keep your economy moving." },
  { label: "ECONOMY", title: "/pay", description: "Transfer Nickel to another member." },
  { label: "ECONOMY", title: "Bank Locker", description: "Deposit and withdraw Nickel from your locker." },
  { label: "ECONOMY", title: "/leaderboard", description: "See how your progress compares with other members." },
  { label: "ECONOMY", title: "InkBank", description: "Every Quill & Ink server has a dedicated Nickel reserve." },
  { label: "PREMIUM", title: "Robbery", description: "Take a high-risk chance at stealing another member's Nickel." },
  { label: "PREMIUM", title: "Giveaways", description: "Run persistent giveaways with eligibility rules, entry bonuses, and rerolls." },

  { label: "MODERATION", title: "Moderation", description: "Manage bans, kicks, warnings, timeouts, purges, and more." },
  { label: "MODERATION", title: "AutoMod", description: "Automate moderation to help keep your community in order." },
  { label: "MODERATION", title: "Logging", description: "Keep track of server events and moderation activity." },
  { label: "MODERATION", title: "Tickets", description: "Give members a simple way to contact your staff team." },
  { label: "PREMIUM", title: "Premium Tickets", description: "Configure advanced private support tickets for your community." },
  { label: "MODERATION", title: "Verification", description: "Protect your server with image-based CAPTCHA verification." },
  { label: "MODERATION", title: "Anti-Raid", description: "Detect coordinated join raids and respond with automated protection." },
  { label: "MODERATION", title: "Honeypot", description: "Detect messages in a designated channel and automatically ban the sender." },
  { label: "MODERATION", title: "Auto Roles", description: "Automatically assign configured roles to new members." },
  { label: "PREMIUM", title: "Summon", description: "Bring a member into a private moderation session with your staff." },

  { label: "GLOBAL SYSTEM", title: "Global Collaboration", description: "Connect Quill & Ink servers through shared plans and private channels." },
  { label: "GLOBAL SYSTEM", title: "/globalleaderboard", description: "Explore the wider Quill & Ink community." },
  { label: "PREMIUM", title: "Booster Rewards", description: "Recognize boost-duration milestones with automatic rewards." },
  { label: "PREMIUM", title: "Assistant Knowledge", description: "Give Opera Assistant information specific to your community." },
  { label: "PREMIUM", title: "Assistant Personality", description: "Shape how Opera Assistant communicates with your members." },
  { label: "PREMIUM", title: "Persistent Giveaways", description: "Manage participants, finalists, winners, and rerolls through a persistent dashboard." },

  { label: "QUILL & INK", title: "One bot. Many possibilities.", description: "Community, economy, games, and moderation in one place." },
  { label: "QUILL & INK", title: "Built for communities.", description: "Tools to help your server grow, connect, and thrive." },
  { label: "QUILL & INK", title: "Made for stories.", description: "Every community has a story worth telling." },
];

const QUOTES = [
  "Built for communities. Made for stories.",
  "A little more life for your Discord server.",
  "One bot, many possibilities.",
  "Every community has a story worth telling.",
  "More is always being written.",
];

export default function PageTransition({
  children,
}: {
  children: ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();

  const pageRef = useRef<HTMLElement>(null);
  const curtainRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  const previousPath = useRef(pathname);
  const navigating = useRef(false);
  const previousFeatureIndex = useRef(-1);

  const timeline = useRef<gsap.core.Timeline | null>(null);
  const progressTween = useRef<gsap.core.Tween | null>(null);
  const watchdog = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [isNavigating, setIsNavigating] = useState(false);
  const [featureIndex, setFeatureIndex] = useState(0);
  const [quoteIndex, setQuoteIndex] = useState(0);

  useEffect(() => {
    const curtain = curtainRef.current;
    const progress = progressRef.current;
    const page = pageRef.current;

    if (!curtain || !progress || !page) return;

    gsap.set(curtain, { xPercent: -101, autoAlpha: 0 });
    gsap.set(progress, { scaleX: 0, transformOrigin: "left center" });

    const clearWatchdog = () => {
      if (watchdog.current) {
        clearTimeout(watchdog.current);
        watchdog.current = null;
      }
    };

    const resetTransition = () => {
      timeline.current?.kill();
      progressTween.current?.kill();

      gsap.set(curtain, { xPercent: -101, autoAlpha: 0 });
      gsap.set(progress, { scaleX: 0 });
      gsap.set(page, { opacity: 1, scale: 1 });

      navigating.current = false;
      setIsNavigating(false);
      setQuoteIndex(0);
      clearWatchdog();
    };

    const handleClick = (event: MouseEvent) => {
      if (
        navigating.current ||
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) return;

      if (!(event.target instanceof Element)) return;

      const anchor = event.target.closest("a");

      if (
        !anchor ||
        anchor.hasAttribute("download") ||
        (anchor.target && anchor.target !== "_self")
      ) return;

      let url: URL;

      try {
        url = new URL(anchor.href, window.location.href);
      } catch {
        return;
      }

      if (
        url.origin !== window.location.origin ||
        url.pathname === window.location.pathname
      ) return;

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
      }

      event.preventDefault();

      let nextIndex = Math.floor(Math.random() * FEATURES.length);

      if (FEATURES.length > 1) {
        while (nextIndex === previousFeatureIndex.current) {
          nextIndex = Math.floor(Math.random() * FEATURES.length);
        }
      }

      previousFeatureIndex.current = nextIndex;
      setFeatureIndex(nextIndex);
      setQuoteIndex(Math.floor(Math.random() * QUOTES.length));

      navigating.current = true;
      setIsNavigating(true);

      gsap.set(curtain, { xPercent: -101, autoAlpha: 1 });
      gsap.set(progress, { scaleX: 0 });
      gsap.set(page, { opacity: 1, scale: 1 });

      progressTween.current = gsap.to(progress, {
        scaleX: 0.88,
        duration: 2.2,
        ease: "power1.out",
      });

      timeline.current = gsap.timeline({
        onComplete: () => {
          router.push(`${url.pathname}${url.search}${url.hash}`);
          watchdog.current = setTimeout(resetTransition, 8000);
        },
      });

      timeline.current
        .to(curtain, {
          xPercent: 0,
          duration: 0.48,
          ease: "power3.inOut",
        })
        .to(
          page,
          {
            opacity: 0.88,
            scale: 0.99,
            duration: 0.38,
            ease: "power2.out",
          },
          0
        );
    };

    document.addEventListener("click", handleClick, true);

    return () => {
      document.removeEventListener("click", handleClick, true);
      timeline.current?.kill();
      progressTween.current?.kill();
      clearWatchdog();
    };
  }, [router]);

  useEffect(() => {
    if (previousPath.current === pathname) return;

    previousPath.current = pathname;

    if (!navigating.current) return;

    const curtain = curtainRef.current;
    const progress = progressRef.current;
    const page = pageRef.current;

    if (!curtain || !progress || !page) return;

    if (watchdog.current) {
      clearTimeout(watchdog.current);
      watchdog.current = null;
    }

    timeline.current?.kill();
    progressTween.current?.kill();

    timeline.current = gsap.timeline({
      onComplete: () => {
        gsap.set(curtain, { xPercent: -101, autoAlpha: 0 });
        gsap.set(progress, { scaleX: 0 });

        navigating.current = false;
        setIsNavigating(false);
      },
    });

    timeline.current
      .to(progress, {
        scaleX: 1,
        duration: 0.22,
        ease: "power2.out",
      })
      .to(
        curtain,
        {
          xPercent: 101,
          duration: 0.58,
          ease: "power3.inOut",
        },
        0.08
      )
      .fromTo(
        page,
        { opacity: 0.75, scale: 0.995 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.42,
          ease: "power2.out",
        },
        0.2
      );
  }, [pathname]);

  const currentFeature = FEATURES[featureIndex];

  return (
    <>
      <main
        ref={pageRef}
        className="relative flex min-h-0 flex-1 flex-col"
      >
        {children}
      </main>

      <div
        ref={curtainRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[200] overflow-hidden bg-[#061525]"
        style={{ visibility: "hidden" }}
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(34,75,91,0.16),transparent_70%)]" />

        <div className="relative flex h-full w-full flex-col items-center justify-center px-6">
          <div className="mb-16 text-center">
            <p className="font-serif text-3xl tracking-wide text-[#eaf3f4]">
              Quill <span className="italic text-[#d0b16b]">&</span> Ink
            </p>
            <p className="mt-2 text-[9px] tracking-[0.3em] text-[#8299a9]">
              BUILT FOR COMMUNITIES. MADE FOR STORIES.
            </p>
          </div>

          <div className="w-full max-w-sm">
            <div className="mb-3 flex items-center justify-between text-[9px] tracking-[0.2em] text-[#8299a9]">
              <span>TURNING THE PAGE</span>
              <span>PLEASE WAIT</span>
            </div>

            <div className="h-[2px] w-full overflow-hidden bg-[#263b4b]">
              <div
                ref={progressRef}
                className="h-full w-full bg-[#d0b16b] shadow-[0_0_10px_rgba(208,177,107,0.4)]"
              />
            </div>

            <div className="mt-8 min-h-[108px] text-center">
              <p
                className="text-[9px] tracking-[0.22em] text-[#d0b16b]"
              >
                {currentFeature.label}
              </p>

              <p className="mt-3 text-sm font-medium text-[#eaf3f4]">
                {currentFeature.title}
              </p>

              <p className="mt-2 text-xs leading-6 text-[#a9bbc5]">
                {currentFeature.description}
              </p>

              <p className="mt-4 font-serif text-sm italic text-[#d0b16b]">
                {QUOTES[quoteIndex]}
              </p>
            </div>
          </div>

          <p className="absolute bottom-8 text-[8px] tracking-[0.28em] text-[#607b8b]">
            ONE BOT. MANY POSSIBILITIES.
          </p>
        </div>
      </div>
    </>
  );
}
