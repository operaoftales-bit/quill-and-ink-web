
import { NextResponse } from "next/server";

import { getSession } from "@/lib/auth/session";
import { registerGiveawayRepresentative } from "@/lib/giveaway/registration";

export const runtime = "nodejs";

export async function POST(request: Request) {
    try {
        // Require a same-origin request to protect the session cookie.
        const origin = request.headers.get("origin");

        if (!origin || new URL(origin).origin !== new URL(request.url).origin) {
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
            !("guildId" in body) ||
            typeof body.guildId !== "string" ||
            !/^\d{17,20}$/.test(body.guildId)
        ) {
            return NextResponse.json(
                { error: "Please select a valid Discord server." },
                { status: 400 }
            );
        }

        const result = await registerGiveawayRepresentative(
            session,
            body.guildId
        );

        if (!result.success) {
            const responses = {
                INELIGIBLE_SERVER: {
                    status: 403,
                    error: "You are not eligible to represent this server.",
                },
                NO_ACTIVE_GIVEAWAY: {
                    status: 404,
                    error: "There is no active giveaway right now.",
                },
                ALREADY_REGISTERED: {
                    status: 409,
                    error: "You have already registered for this giveaway.",
                },
                SERVER_FULL: {
                    status: 409,
                    error: "This server already has three representatives.",
                },
                REGISTRATION_FAILED: {
                    status: 500,
                    error: "Registration failed. Please try again later.",
                },
            } as const;

            const response = responses[result.reason];

            return NextResponse.json(
                { error: response.error },
                { status: response.status }
            );
        }

        return NextResponse.json({
            success: true,
            message: "Your server registration was successful.",
            registration: result,
        });
    } catch (error) {
        console.error(
            "[giveaway] Registration API error:",
            error instanceof Error ? error.message : "Unknown error"
        );

        return NextResponse.json(
            { error: "Something went wrong. Please try again later." },
            { status: 500 }
        );
    }
}
