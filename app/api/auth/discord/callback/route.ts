
import { NextResponse } from "next/server";
import { cookies } from "next/headers";

import {
    exchangeDiscordCode,
    getDiscordGuilds,
    getDiscordUser,
} from "@/lib/auth/discord";

import {
    consumeOAuthState,
    createSession,
} from "@/lib/auth/session";

const RETURN_PATHS = new Set([
    "/dashboard",
    "/vault",
    "/community",
    "/giveaway",
]);

const SUPPORT_SERVER_ID = "1527492378842365963";

export async function GET(request: Request): Promise<Response> {
    const requestUrl = new URL(request.url);
    const origin = requestUrl.origin;

    const code = requestUrl.searchParams.get("code");
    const state = requestUrl.searchParams.get("state");
    const error = requestUrl.searchParams.get("error");

    if (error) {
        return NextResponse.redirect(
            new URL("/?auth_error=denied", origin)
        );
    }

    if (!code || !state) {
        return NextResponse.redirect(
            new URL("/?auth_error=invalid_callback", origin)
        );
    }

    try {
        const validState = await consumeOAuthState(state);

        if (!validState) {
            return NextResponse.redirect(
                new URL("/?auth_error=invalid_state", origin)
            );
        }

        const token = await exchangeDiscordCode(code);
        const user = await getDiscordUser(token.access_token);
        const guilds = await getDiscordGuilds(token.access_token);

        const supportServerMember = guilds.some(
            (guild) => guild.id === SUPPORT_SERVER_ID
        );

        const administratorPermission = BigInt(1) << BigInt(3);
        const manageGuildPermission = BigInt(1) << BigInt(5);
        const noPermissions = BigInt(0);

        const authorizedGuilds = guilds
            .filter((guild) => {
                const permissions = BigInt(guild.permissions);

                return (
                    guild.owner ||
                    (permissions & administratorPermission) !== noPermissions
                );
            })
            .map((guild) => ({
                id: guild.id,
                name: guild.name,
                icon: guild.icon,
            }));

        const communityGuilds = guilds
            .filter((guild) => {
                const permissions = BigInt(guild.permissions);

                return (
                    guild.owner ||
                    (permissions & administratorPermission) !== noPermissions ||
                    (permissions & manageGuildPermission) !== noPermissions
                );
            })
            .map((guild) => ({
                id: guild.id,
                name: guild.name,
                icon: guild.icon,
            }));

        await createSession({
            userId: user.id,
            username: user.username,
            globalName: user.global_name,
            avatar: user.avatar,
            authorizedGuilds,
            communityGuilds,
            supportServerMember,
            issuedAt: Math.floor(Date.now() / 1000),
        });

        const cookieStore = await cookies();
        const requestedDestination =
            cookieStore.get("quill_ink_auth_return")?.value;

        cookieStore.delete("quill_ink_auth_return");

        const destination = RETURN_PATHS.has(requestedDestination ?? "")
            ? requestedDestination!
            : "/dashboard";

        return NextResponse.redirect(
            new URL(destination, origin)
        );
    } catch (error) {
        console.error(
            "[Auth] Discord OAuth callback failed.",
            error instanceof Error ? error.message : "Unknown error"
        );

        return NextResponse.redirect(
            new URL("/?auth_error=oauth_failed", origin)
        );
    }
}
