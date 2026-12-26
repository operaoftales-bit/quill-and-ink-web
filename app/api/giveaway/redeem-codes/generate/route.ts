
import { NextResponse } from "next/server";

import { getSession } from "@/lib/auth/session";
import { generateGiveawayRedeemCode } from "@/lib/giveaway/redeem-code-generation";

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

        const result = await generateGiveawayRedeemCode(session);

        if (!result.success) {
            const responses = {
                NO_ACTIVE_GIVEAWAY: {
                    status: 404,
                    error: "There is no active giveaway right now.",
                },
                NOT_REGISTERED: {
                    status: 409,
                    error: "Register as a representative before generating a code.",
                },
                COOLDOWN: {
                    status: 429,
                    error: "You can generate another code after your five-hour cooldown.",
                },
                GENERATION_FAILED: {
                    status: 500,
                    error: "Unable to generate a code. Please try again later.",
                },
            } as const;

            const response = responses[result.reason];

            return NextResponse.json(
                {
                    error: response.error,
                    ...(result.reason === "COOLDOWN" && result.retryAt
                        ? { retryAt: result.retryAt.toISOString() }
                        : {}),
                },
                {
                    status: response.status,
                    headers: { "Cache-Control": "no-store" },
                }
            );
        }

        return NextResponse.json(
            {
                success: true,
                code: result.code,
                createdAt: result.createdAt.toISOString(),
                message: "Your redeem code is ready to share.",
            },
            {
                status: 201,
                headers: { "Cache-Control": "no-store" },
            }
        );
    } catch (error) {
        console.error(
            "[giveaway] Code generation API error:",
            error instanceof Error ? error.message : "Unknown error"
        );

        return NextResponse.json(
            { error: "Something went wrong. Please try again later." },
            { status: 500 }
        );
    }
}
