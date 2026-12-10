
## 3.4 Invite Tracker

**Plugin ID:** `invites`\
**Access:** Premium\
**Purpose:** Track member invitations, maintain inviter statistics and
reward members for successful invitations.


**Access/permission metadata in command source:**
- `premium`

### What it does

Invite Tracker maintains an invite-use snapshot for each server. When a
human member joins, it compares the current invite uses with the
previous snapshot to try to identify which invite was used.

It can:

-   Record member joins and departures.
-   Associate a join with an inviter when the invite-use change is
    unambiguous.
-   Maintain inviter counts.
-   Grant role rewards when an inviter reaches a configured milestone.
-   Remove temporary invite-reward roles after they expire.
-   Display an invite leaderboard.
-   Generate a preview of an invite card.
-   Post an invite card in the server's configured welcome channel when
    that channel is available.

Bot accounts are excluded from tracked joins and departures.

### Commands

  ------------------------------------------------------------------------------------------------
  Command                                                                   Use
  ------------------------------------------------------------------------- ----------------------
  `/invites reward add threshold:<number> role:<role> duration:<minutes>`   Add a role reward for
                                                                            an invite milestone.
                                                                            Omit duration for a
                                                                            permanent reward.

  `/invites reward remove threshold:<number>`                               Remove the reward at
                                                                            that invite threshold.

  `/invites reward list`                                                    List configured invite
                                                                            rewards.

  `/invites leaderboard`                                                    Show the server's top
                                                                            inviters.

  `/invites preview inviter:<member> invited:<member>`                      Generate a preview
                                                                            card using two server
                                                                            members.
  ------------------------------------------------------------------------------------------------

Reward management requires **Manage Server**. The leaderboard and
preview are member-facing commands, but all `/invites` commands are
still Premium-gated.

### Recommended setup

1.  Enable the plugin with `/plugin enable plugin:invites`.
2.  Confirm that the server has an active Premium entitlement.
3.  Give the bot the `Manage Server` permission so it can fetch and
    compare server invites.
4.  Configure the server's welcome channel through the existing welcome
    configuration if you want automatic invite cards.
5.  Add invite milestone rewards with `/invites reward add`.
6.  Use `/invites reward list` to check the configured rewards.
7.  Use `/invites leaderboard` to view inviter rankings.

The tracker configuration is created automatically when the plugin
initializes a server. Its database default is enabled. There is no
separate `/invites enable` subcommand in the shipped invite command.

### Permissions

**Person configuring invite rewards:**

-   `Manage Server`

**Bot permissions:**

-   `Manage Server` to fetch server invites.
-   `Manage Roles` to grant and remove milestone reward roles.
-   The bot's highest role must be above reward roles.
-   In the configured welcome channel: `View Channel`, `Send Messages`
    and `Attach Files`.

**Gateway intents:**

-   `GuildMembers`
-   `GuildInvites`

### Attribution limitations

Invite attribution depends on comparing invite-use counts. The tracker
attributes a join when it finds exactly one invite whose use count
increased by one compared with the previous snapshot.

If there is no previous snapshot, more than one invite changes, or
Discord does not provide a usable invite snapshot, the member can still
be recorded but the inviter may remain unknown.

By default, members who have left the server are not included in the
active-inviter count. The underlying configuration contains a
`countLeftMembers` setting, which defaults to false.

### Invite rewards

-   Thresholds can be from **1 to 1,000,000** successful tracked
    invites.
-   Reward duration can be from **1 to 525,600 minutes**.
-   Omitted duration means the reward is permanent.
-   Rewards are evaluated when a newly joined member is successfully
    attributed to an inviter.
-   Temporary grants are checked periodically and removed when expired,
    provided no other active grant still requires the same role.

### What happens in a server?

-   Invite snapshots are initialized during startup and when the bot
    joins a server.
-   Human joins are recorded while the plugin has Premium access.
-   Departures are recorded so active-member counts can be calculated.
-   Invite cards are posted only if a welcome channel is configured and
    the bot can view it, send messages and attach files.
-   The leaderboard displays up to 25 inviters in its service result,
    with 20 entries per page in the command interface.

### Premium behaviour

The `/invites` command and the join/leave tracking listeners require
Premium access. Invite-cache initialization, expiration processing and
guild cache cleanup are maintenance tasks and are kept separate from the
premium-gated join/leave tracking.
