
"use client";

import { useRef, useState } from "react";
import type { PointerEvent, KeyboardEvent } from "react";

type GiveawayFlipCardProps = {
    name: string;
    description: string | null;
    prize: string;
    startsAt: string | null;
    endsAt: string | null;
};

const cardFace =
    "absolute inset-0 flex h-full flex-col overflow-hidden border border-[#8a754d]/50 bg-[#101e2b] p-5 sm:p-7";

export default function GiveawayFlipCard({
    name,
    description,
    prize,
    startsAt,
    endsAt,
}: GiveawayFlipCardProps) {
    const [rotation, setRotation] = useState(0);
    const [isDragging, setIsDragging] = useState(false);

    const drag = useRef<{
        startX: number;
        startRotation: number;
        moved: boolean;
    } | null>(null);

    const suppressClick = useRef(false);

    function handlePointerDown(event: PointerEvent<HTMLDivElement>) {
        if (event.button !== 0) return;

        drag.current = {
            startX: event.clientX,
            startRotation: rotation,
            moved: false,
        };

        setIsDragging(true);
        event.currentTarget.setPointerCapture(event.pointerId);
    }

    function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
        if (!drag.current) return;

        const distance = event.clientX - drag.current.startX;

        if (Math.abs(distance) > 8) {
            drag.current.moved = true;
        }

        setRotation(
            Math.max(
                0,
                Math.min(180, drag.current.startRotation + distance * 0.65)
            )
        );
    }

    function handlePointerUp() {
        if (!drag.current) return;

        const moved = drag.current.moved;

        setRotation((current) => (current >= 90 ? 180 : 0));
        setIsDragging(false);

        if (moved) suppressClick.current = true;

        drag.current = null;
    }

    function handleClick() {
        if (suppressClick.current) {
            suppressClick.current = false;
            return;
        }

        setRotation((current) => (current >= 90 ? 0 : 180));
    }

    function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
        if (event.key !== "Enter" && event.key !== " ") return;

        event.preventDefault();
        handleClick();
    }

    return (
        <div className="mx-auto w-full max-w-md">
            <div
                role="button"
                tabIndex={0}
                aria-label={`Giveaway card. ${
                    rotation >= 90 ? "Participation rules" : "Campaign description"
                }. Click or drag to turn.`}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                onClick={handleClick}
                onKeyDown={handleKeyDown}
                className="h-[460px] cursor-grab select-none touch-pan-y active:cursor-grabbing focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-200 focus-visible:ring-offset-4 focus-visible:ring-offset-[#081827] sm:h-[440px]"
                style={{ perspective: "1400px" }}
            >
                <div
                    className={`relative h-full w-full ${
                        isDragging
                            ? ""
                            : "transition-transform duration-700 ease-in-out"
                    }`}
                    style={{
                        transform: `rotateY(${rotation}deg)`,
                        transformStyle: "preserve-3d",
                    }}
                >
                    {/* Front */}
                    <div
                        className={`${cardFace} items-center text-center`}
                        style={{ backfaceVisibility: "hidden" }}
                    >
                        <p className="shrink-0 text-sm font-medium text-amber-200">
                            Current giveaway
                        </p>

                        <h2 className="mt-8 w-full shrink-0 break-words font-serif text-3xl leading-tight text-white sm:text-4xl">
                            {name}
                        </h2>

                        {description && (
                            <p className="mt-6 line-clamp-7 w-full whitespace-pre-line break-words text-sm leading-6 text-slate-400">
                                {description}
                            </p>
                        )}

                        <p className="mt-auto shrink-0 pt-5 text-xs text-cyan-200/80">
                            Drag or tap to discover the rules
                        </p>
                    </div>

                    {/* Back */}
                    <div
                        className={cardFace}
                        style={{
                            transform: "rotateY(180deg)",
                            backfaceVisibility: "hidden",
                        }}
                    >
                        <div className="shrink-0">
                            <p className="text-sm font-medium text-amber-200">
                                How to take part
                            </p>

                            <h2 className="mt-2 font-serif text-2xl leading-tight text-white sm:text-3xl">
                                Your community enters together.
                            </h2>
                        </div>

                        <div className="mt-5 grid grid-cols-2 content-start gap-x-5 gap-y-6">
                            <div className="min-w-0">
                                <p className="font-semibold text-sm text-white">
                                    Eligibility
                                </p>
                                <p className="mt-2 text-xs leading-[1.45] text-slate-400">
                                    You must own the server, be an administrator,
                                    or have Manage Server permission. Each person
                                    can represent only one server.
                                </p>
                            </div>

                            <div className="min-w-0">
                                <p className="font-semibold text-sm text-white">
                                    Base entries
                                </p>
                                <p className="mt-2 text-xs leading-[1.45] text-slate-400">
                                    Each representative receives 2 entries.
                                    A server can have up to 3 representatives,
                                    giving it 6 base entries.
                                </p>
                            </div>

                            <div className="min-w-0">
                                <p className="font-semibold text-sm text-white">
                                    Support-server bonus · +1
                                </p>
                                <p className="mt-2 text-xs leading-[1.45] text-slate-400">
                                    Each representative can earn 1 bonus entry
                                    by joining the Quill &amp; Ink support server.
                                    This can only be claimed once.
                                </p>
                            </div>

                            <div className="min-w-0">
                                <p className="font-semibold text-sm text-white">
                                    Redeem-code bonus · +1 each
                                </p>
                                <p className="mt-2 text-xs leading-[1.45] text-slate-400">
                                    Generate a code every 5 hours. When another
                                    registered server redeems it, both servers
                                    receive 1 entry. Codes are single-use and
                                    cannot be redeemed by your own server.
                                </p>
                            </div>
                        </div>

                        <p className="mt-4 shrink-0 border-t border-[#8a754d]/30 pt-3 text-center text-xs text-cyan-200/80">
                            Drag or tap to return
                        </p>
                    </div>
                </div>
            </div>

            {/* Prize and dates */}
            <div className="mt-7 space-y-5">
                <div>
                    <p className="text-xs text-slate-500">PRIZE</p>
                    <p className="mt-2 break-words font-serif text-2xl text-amber-200">
                        {prize}
                    </p>
                </div>

                <div className="grid grid-cols-2 gap-5 border-t border-white/[0.09] pt-5">
                    {startsAt && (
                        <div>
                            <p className="text-xs text-slate-500">STARTS</p>
                            <p className="mt-2 text-sm leading-6 text-slate-200">
                                {startsAt} IST
                            </p>
                        </div>
                    )}

                    {endsAt && (
                        <div>
                            <p className="text-xs text-slate-500">ENDS</p>
                            <p className="mt-2 text-sm leading-6 text-amber-100">
                                {endsAt} IST
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
