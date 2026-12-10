## 3.2 Booster Perks

**Plugin ID:** `boosters`\
**Access:** Premium\
**Purpose:** Reward members for supporting a server with boosts and
recognize their boost history.


**Access/permission metadata in command source:**
- `premium`

### What it does

Booster Perks tracks members' boost periods separately for each server.

It can:

-   Detect when a member starts or ends boosting.
-   Maintain boost-history records and calculate total boost duration.
-   Assign an automatic booster role while a member is boosting.
-   Optionally retain that booster role after the boost ends.
-   Grant role rewards when a member reaches configured boost-duration
    milestones.
-   Remove temporary milestone rewards after their configured duration.
-   Generate and post animated booster cards.
-   Display a member's boost history and a server booster leaderboard.

Bot accounts are excluded from booster tracking.

### Commands

  --------------------------------------------------------------------------------------------
  Command                                                             Use
  ------------------------------------------------------------------- ------------------------
  `/booster setup`                                                    Initialize the server's
                                                                      booster configuration.

  `/booster config enabled enabled:<true/false>`                      Enable or disable
                                                                      booster features.

  `/booster config role role:<role>`                                  Set the automatic
                                                                      booster role.

  `/booster config role-clear`                                        Remove the automatic
                                                                      booster role setting.

  `/booster config retain-role enabled:<true/false>`                  Choose whether the
                                                                      automatic booster role
                                                                      remains after a boost
                                                                      ends.

  `/booster config card-channel channel:<channel>`                    Choose where automatic
                                                                      booster cards are
                                                                      posted.

  `/booster config card-channel-clear`                                Stop automatic
                                                                      booster-card posting.

  `/booster config view`                                              View the saved
                                                                      configuration.

  `/booster rewards add days:<days> role:<role> duration:<minutes>`   Add or update a
                                                                      boost-duration milestone
                                                                      reward. Omit `duration`
                                                                      for a permanent reward.

  `/booster rewards remove days:<days>`                               Remove a milestone
                                                                      reward.

  `/booster rewards list`                                             List configured
                                                                      milestone rewards.

  `/booster view user:<member>`                                       View a member's boost
                                                                      history. Omit the user
                                                                      to view your own.

  `/booster preview user:<member>`                                    Preview a member's
                                                                      booster card.

  `/booster leaderboard`                                              View the server's
                                                                      booster-duration
                                                                      rankings.
  --------------------------------------------------------------------------------------------

### Recommended setup

1.  Enable `boosters` using `/plugin enable plugin:boosters`.
2.  Confirm the server has an active Premium entitlement.
3.  Run `/booster setup`.
4.  Use `/booster config role` to set the automatic booster role, if
    desired.
5.  Use `/booster config card-channel` to select a channel for animated
    cards.
6.  Use `/booster config enabled enabled:true`.
7.  Add milestone rewards with `/booster rewards add`.
8.  Check the setup with `/booster config view`.

### Permissions

**Person configuring the plugin:**

-   `Manage Server` for setup, configuration and milestone reward
    management.
-   Members can use history, preview and leaderboard commands without
    Manage Server, but the commands still require Premium access.

**Bot permissions:**

-   `Manage Roles` to add and remove booster and milestone roles.
-   The bot's highest role must be above every role it needs to manage.
-   In the card channel: `View Channel`, `Send Messages` and
    `Attach Files`.

**Gateway intent:**

-   `GuildMembers` for member boost-state updates and member
    reconciliation.

### How milestone rewards work

-   A milestone is based on the member's recorded boost duration in
    days.
-   The minimum accepted milestone is **1 day**.
-   One reward configuration exists per milestone-day threshold.
-   A reward can be permanent or have a duration in minutes.
-   The plugin checks milestone eligibility periodically.
-   Expired reward grants are processed separately so temporary roles
    can be removed.
-   If another active grant still requires the same role, the role is
    retained.

### What happens in a server?

-   Active boost periods are recorded per member and server.
-   When a member begins boosting, the plugin records the boost, applies
    the configured booster role when enabled, and attempts to post a
    card if a card channel is configured.
-   When a boost ends, the active record is closed. The booster role is
    removed unless role retention is enabled and the server still has
    Premium access.
-   Milestone rewards are evaluated periodically.
-   Expired role grants are checked periodically.
-   The leaderboard ranks members by their total recorded boost
    duration, including completed and current boost periods.

### Premium behaviour

The `/booster` command is Premium-gated. Boost-start rewards, card
posting and milestone evaluation also require Premium access. The
boost-end path still performs cleanup so that ended boost records and
role state can be reconciled.