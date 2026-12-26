
import { NextResponse } from "next/server";

import { getSession } from "@/lib/auth/session";
import { redeemGiveawayCode } from "@/lib/giveaway/redeem-code-redemption";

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

        if (!request.headers.get("content-type")?.includes("application/json")) {
            return NextResponse.json(
                { error: "Expected a JSON request." },
                { status: 415 }
            );
        }

        let body: unknown;

        try {
            body = await request.json();
        } catch {
            return NextResponse.json(
                { error: "Invalid request body." },
                { status: 400 }
            );
        }

        if (
            typeof body !== "object" ||
            body === null ||
            !("code" in body) ||
            typeof body.code !== "string" ||
            body.code.length > 40
        ) {
            return NextResponse.json(
                { error: "Please enter a valid redeem code." },
                { status: 400 }
            );
        }

        const result = await redeemGiveawayCode(session, body.code);

        if (!result.success) {
            const responses = {
                NO_ACTIVE_GIVEAWAY: {
                    status: 404,
                    error: "There is no active giveaway right now.",
                },
                INVALID_CODE: {
                    status: 404,
                    error: "This redeem code is invalid.",
                },
                ALREADY_REDEEMED: {
                    status: 409,
                    error: "This redeem code has already been used.",
                },
                CODE_EXPIRED: {
                    status: 410,
                    error: "This redeem code has expired.",
                },
                NOT_REGISTERED: {
                    status: 409,
                    error: "Register as a representative before redeeming a code.",
                },
                SELF_REDEMPTION: {
                    status: 409,
                    error: "You cannot redeem your own code.",
                },
                SAME_SERVER: {
                    status: 409,
                    error: "You must represent a different server to redeem this code.",
                },
                REDEMPTION_FAILED: {
                    status: 500,
                    error: "Unable to redeem this code. Please try again later.",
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
                message: "The code was redeemed. Both servers received one bonus entry.",
                creatorServerEntries: result.creatorServerEntries,
                redeemerServerEntries: result.redeemerServerEntries,
            },
            {
                status: 200,
                headers: { "Cache-Control": "no-store" },
            }
        );
    } catch (error) {
        console.error(
            "[giveaway] Code redemption API error:",
            error instanceof Error ? error.message : "Unknown error"
        );

        return NextResponse.json(
            { error: "Something went wrong. Please try again later." },
            { status: 500 }
        );
    }
}
