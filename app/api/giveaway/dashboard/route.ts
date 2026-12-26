
import { NextResponse } from "next/server";

import { getSession } from "@/lib/auth/session";
import { getGiveawayDashboard } from "@/lib/giveaway/dashboard";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
    try {
        const session = await getSession();

        if (!session) {
            return NextResponse.json(
                { error: "Please log in with Discord first." },
                { status: 401 }
            );
        }

        const dashboard = await getGiveawayDashboard(session.userId);

        if (!dashboard) {
            return NextResponse.json(
                { registered: false, dashboard: null },
                {
                    status: 200,
                    headers: { "Cache-Control": "no-store" },
                }
            );
        }

        return NextResponse.json(
            { registered: true, dashboard },
            {
                status: 200,
                headers: { "Cache-Control": "no-store" },
            }
        );
    } catch (error) {
        console.error(
            "[giveaway] Dashboard API error:",
            error instanceof Error ? error.message : "Unknown error"
        );

        return NextResponse.json(
            { error: "Unable to load your giveaway dashboard." },
            { status: 500 }
        );
    }
}
