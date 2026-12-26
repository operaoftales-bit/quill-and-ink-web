
import { NextResponse } from "next/server";

import { getSession } from "@/lib/auth/session";
import { claimSupportServerBonus } from "@/lib/giveaway/support-bonus";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request): Promise<Response> {
    try {
        const origin = request.headers.get("origin");

        if (
            !origin ||
            new URL(origin).origin !== new URL(request.url).origin
        ) {
            return NextResponse.json(
                { error: "Invalid request origin." },
                { status: 403 }
            );
        }

        const session = await getSession();

        if (!session) {
            return NextResponse.json(
                { error: "Please log in with Discord first." },
                { status: 401 }
            );
        }

        const result = await claimSupportServerBonus(session);

        if (!result.success) {
            const responses = {
                NOT_A_MEMBER: {
                    status: 403,
                    error: "Join the Quill & Ink support server and log in again to verify membership.",
                },
                NO_ACTIVE_GIVEAWAY: {
                    status: 404,
                    error: "There is no active giveaway right now.",
                },
                NOT_REGISTERED: {
                    status: 409,
                    error: "Register your server before claiming this bonus.",
                },
                ALREADY_CLAIMED: {
                    status: 409,
                    error: "Your support-server bonus has already been claimed.",
                },
                CLAIM_FAILED: {
                    status: 500,
                    error: "Unable to claim this bonus. Please try again later.",
                },
            } as const;

            const response = responses[result.reason];

            return NextResponse.json(
                { error: response.error },
                {
                    status: response.status,
                    headers: { "Cache-Control": "no-store" },
                }
            );
        }

        return NextResponse.json(
            {
                success: true,
                message: "Your server received one bonus entry.",
                totalEntries: result.totalEntries,
            },
            {
                status: 200,
                headers: { "Cache-Control": "no-store" },
            }
        );
    } catch (error) {
        console.error(
            "[giveaway] Support bonus API error:",
            error instanceof Error ? error.message : "Unknown error"
        );

        return NextResponse.json(
            { error: "Something went wrong. Please try again later." },
            { status: 500 }
        );
    }
}
