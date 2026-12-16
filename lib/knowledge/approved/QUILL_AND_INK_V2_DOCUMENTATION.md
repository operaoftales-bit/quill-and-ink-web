# Quill & Ink v2.0.0

## Plugin Guide, Server Setup, Permissions and Feature Reference

**Release:** 2.0.0\
**Platform:** Discord\
**Library:** discord.js 14.27\
**Database layer:** Prisma 7.9\
**Document purpose:** Explain what the v2.0.0 systems do, why a server
may use them, how to configure them, what permissions they need, and
what to expect after enabling them.

------------------------------------------------------------------------

## 1. About this release

Quill & Ink v2.0.0 brings together a number of server-management,
security, engagement and economy improvements.

This guide focuses on the six plugin updates in scope for this release:

  Plugin           Plugin ID        Access
  ---------------- ---------------- ---------
  Anti-Raid        `antiraid`       Free
  Booster Perks    `boosters`       Premium
  Honeypot         `honeypot`       Free
  Invite Tracker   `invites`        Premium
  Summon           `summon`         Premium
  Verification     `verification`   Free
  Tickets          `tickets`        Free  =  version 2  

It also documents the monthly economy-tax system, the new leaderboard
commands, and improvements to the shared plugin infrastructure.

**QuillPG is intentionally excluded.** It is an internal/testing plugin
and is not part of this public feature guide.

### Important terminology

-   **Enable a plugin:** Make that plugin active for a particular
    Discord server through the plugin manager.
-   **Configure a plugin:** Set the channels, roles, thresholds or other
    options the plugin needs.
-   **Premium access:** Some commands and automated features require an
    active Quill & Ink Premium entitlement for that server. Enabling a
    plugin does not bypass its premium requirement.
-   **Bot permissions:** Discord permissions granted to the Quill & Ink
    bot role. These are separate from the permissions a server
    administrator or moderator needs to run a command.

------------------------------------------------------------------------

## 2. Getting started: plugin management

### Check available plugins

Use:

``` text
/plugin list
```

The command displays the available plugins and their status, including
whether they are enabled for the server, loaded, and running.

### Enable a plugin

A member with **Manage Server** permission can enable a plugin:

``` text
/plugin enable plugin:antiraid
```

Replace `antiraid` with the relevant plugin ID:

-   `antiraid`
-   `boosters`
-   `honeypot`
-   `invites`
-   `summon`
-   `verification`

### Disable a plugin

``` text
/plugin disable plugin:antiraid
```

Disabling a plugin stops its normal server-specific runtime behaviour.
Some plugins retain persisted records so that unfinished work can be
recovered if the plugin is loaded again.

### Who can manage plugins?

The `/plugin` command requires the Discord **Manage Server** permission.

The Economy plugin is protected by the shared plugin manager and is not
treated like an ordinary optional guild plugin.

------------------------------------------------------------------------

# 4. Economy improvements: monthly tax

## 4.1 Overview

The economy now records each member's gross Nickel earnings for the
current UTC calendar month and uses those totals to calculate monthly
economy tax.

The tax system is automatic. It is not a manual command that server
administrators need to run each month.

The tax calculation is based on a member's **gross monthly earnings in
that server**, not simply the amount currently held in their wallet.

## 4.2 Monthly tax brackets

The current implementation applies the following rate to the member's
entire monthly gross earnings:

    Gross Nickel earned in the month   Tax rate
  ---------------------------------- ----------
                         Below 3,000         0%
                        3,000--6,999         5%
                       7,000--11,999         7%
                      12,000--16,999         9%
                      17,000--21,999        11%
                      22,000 or more        13%

The calculation is:

``` text
Calculated tax = Monthly gross earnings × Tax rate
Total due = Calculated tax + Previous unpaid tax
```

This is a bracket selection based on the total monthly earnings. It is
not a progressive, slice-by-slice tax calculation.

## 4.3 How tax is collected

When a member's monthly settlement is processed, the system attempts to
collect the amount due in this order:

1.  **Server wallet** --- deduct from the member's wallet in that
    server.
2.  **Global Opera Card** --- collect from the member's Opera Card
    balance.
3.  **Matured Bank Locker deposits** --- collect from eligible matured
    deposit principal.

The Bank Locker step only considers deposits that have reached maturity
and have not already been withdrawn or fully taxed out.

Collected tax is credited to the server's **InkBank** and recorded in
the economy ledger.

If the available balances do not cover the full amount:

-   The collected portion is recorded.
-   The unpaid remainder is stored as outstanding tax debt.
-   That outstanding debt is added to the member's next monthly tax
    settlement.

## 4.4 Tax schedule and processing

The system does not process every server in one large operation at the
same instant.

-   Eligible servers are selected from the bot's currently available
    guilds when they have monthly earning records or outstanding tax
    debt.
-   The system creates a monthly rotation and distributes server
    processing slots across the UTC month in a randomized order.
-   The runtime scheduler checks for due work every **five minutes**.
-   It claims one due server slot at a time.
-   Each settlement processes members in batches of **25**.
-   Processing uses a lease and retry mechanism so an interrupted or
    failed slot can be attempted again.

This is an implementation detail intended to spread database work and
avoid a single large tax-processing burst.

## 4.5 Member notifications

After a tax record has been processed and some tax has been collected,
the bot attempts to send the member a direct-message notice.

The notice includes information such as:

-   Monthly gross earnings
-   Applied tax rate
-   Calculated tax
-   Previous unpaid tax
-   Total due
-   Total collected
-   Wallet balance before tax
-   Wallet deduction
-   Opera Card deduction
-   Bank Locker deduction
-   Remaining unpaid amount

Direct messages can be unavailable if a member's privacy settings
prevent the bot from contacting them.

## 4.6 Separate wallet-to-Opera-Card transfer tax

The current source also applies a separate **2% tax** when transferring
Nickel from a server wallet to an Opera Card.

-   Minimum transfer: **50 Nickel**
-   Transfer tax: **2%**
-   The card receives the transfer amount after the tax is deducted.

This transfer charge is separate from the monthly earnings-based tax
described above.

## 4.7 Economy commands relevant to members

  ------------------------------------------------------------------------
  Command                               Use
  ------------------------------------- ----------------------------------
  `/economy stats`                      View the current and previous
                                        month's gross Nickel earnings.

  `/leaderboard category:top_earners`   View the current month's top gross
                                        earners in the server.
  ------------------------------------------------------------------------

`/economy stats` shows gross earnings. It is not a tax invoice or a
manual tax-processing command.

### Permissions

-   Members can view their own `/economy stats`.
-   `Manage Server` is required to view another member's earning
    statistics.
-   The economy tax scheduler runs automatically through the Economy
    plugin and database services.

------------------------------------------------------------------------

# 6. Shared improvements in v2.0.0

## 6.1 More structured plugin lifecycle

The plugin runtime context now owns the event listeners, intervals,
timeouts and services registered by a plugin.

When a plugin runtime is destroyed, the context removes its registered
listeners, clears its timers and unregisters services it owns. This
reduces the chance of stale listeners or timers remaining active after a
plugin is unloaded.

## 6.2 Per-server plugin settings

Plugin enablement is stored per guild in the database and restored when
the bot starts.

The plugin manager distinguishes between:

-   Plugin available in the codebase.
-   Plugin loaded by the runtime.
-   Plugin enabled for a particular server.
-   Plugin runtime currently active.

The `/plugin list` command exposes these states to server
administrators.

## 6.3 Global plugin restrictions

The shared plugin manager supports global restrictions in addition to
per-server enablement. A plugin that is globally disabled cannot be used
by individual servers until it is globally re-enabled.

The Economy plugin is protected and is not treated as a normal optional
server plugin.

## 6.4 Premium enforcement at command and event level

Premium access is enforced in more than one place:

-   Slash commands can declare themselves Premium-gated.
-   Runtime event listeners can also be registered as Premium-only.
-   Plugins with more complex lifecycle requirements can perform their
    own Premium checks around feature actions while leaving essential
    cleanup and recovery available.

This is why enabling a Premium plugin is not enough by itself: the
server also needs an active Premium entitlement for its gated features.

## 6.5 Dependency-aware plugin loading

The plugin manifest declares plugin dependencies. The manager orders
plugin loading so dependencies are loaded before plugins that require
them.

For example, the Advanced AutoMod plugin depends on AutoMod, and Robbery
depends on Economy.

## 6.6 Persistent records and recovery

The updated systems use database records for configuration and important
state:

-   Anti-Raid incidents and enforcement outcomes
-   Booster periods and reward grants
-   Invite attribution and reward grants
-   Summon sessions and permission snapshots
-   Verification configuration and verified-member records
-   Economy earnings, tax settlements, debt and ledger movements
-   Game wager outcomes used by leaderboard calculations

Recovery and cleanup tasks are used where needed so unfinished work can
be retried after failures or restarts.

## 6.7 Startup and shutdown handling

The entry point includes controlled shutdown handling for process
termination signals. It stops memory diagnostics and attempts to destroy
the Discord client cleanly.

Memory diagnostics are also started with the bot, providing an
additional way to observe runtime memory use.

------------------------------------------------------------------------

# 7. Gateway intents used by the bot

The current bot client requests the following Gateway intents:

  ---------------------------------------------------------------------
  Intent                             Used for
  ---------------------------------- ----------------------------------
  `Guilds`                           Server and channel context across
                                     plugins.

  `GuildMembers`                     Member joins, departures, updates,
                                     role assignment and boost-state
                                     tracking.

  `GuildInvites`                     Fetching invite snapshots and
                                     invite-use changes.

  `GuildMessages`                    Receiving guild message events,
                                     including Honeypot channel
                                     messages.

  `GuildMessageReactions`            Reaction-based features elsewhere
                                     in the bot.

  `GuildVoiceStates`                 Voice-related features elsewhere
                                     in the bot.

  `MessageContent`                   Privileged message-content access
                                     used by message-content-dependent
                                     features elsewhere in the bot.
  ---------------------------------------------------------------------

The application must have the required privileged intents enabled in the
Discord Developer Portal. The OAuth2 installation should include the
`bot` and `applications.commands` scopes.

A plugin may use only a subset of the intents listed above. The table
describes the current bot client configuration, not a claim that every
plugin needs every intent.

------------------------------------------------------------------------

# 9. Server capacity and practical limits

The source code does not define a universal maximum server-member count
for these plugins. The following are the explicit operational limits and
behaviours found in the implementation.

  ---------------------------------------------------------------------
  Plugin/system                      Explicit limits or behaviour
  ---------------------------------- ----------------------------------
  Anti-Raid                          Detection threshold 2--500
                                     distinct joins; command detection
                                     window 5--300 seconds; aftermath
                                     1--60 minutes.

  Boosters                           Milestone minimum 1 boost day;
                                     temporary reward duration minimum
                                     1 minute. No fixed booster-member
                                     cap is defined in the plugin.

  Honeypot                           One configured Honeypot channel
                                     per server. Every account that
                                     posts there can trigger
                                     enforcement.

  Invites                            Reward threshold 1--1,000,000;
                                     reward duration 1--525,600
                                     minutes; leaderboard service
                                     returns at most 25 inviters.

  Summon                             One active or retrieving session
                                     per target member. No fixed total
                                     session count is defined.

  Verification                       Six-character CAPTCHA with a
                                     five-minute expiry. No fixed
                                     member-count cap is defined.

  `/leaderboard`                     10 entries per page.

  `/globalleaderboard`               8 servers per page.

  Booster leaderboard                20 members per page.

  Invite leaderboard                 20 entries per page; service
                                     result capped at 25.

  Monthly tax                        25 member records per settlement
                                     batch; one due server slot is
                                     claimed per scheduler run.
  ---------------------------------------------------------------------

These are implementation limits, not a guarantee of unlimited scale.
Actual throughput also depends on Discord API rate limits, database
performance, bot hosting resources, and the number of servers using the
features.

------------------------------------------------------------------------

# 11. Release notes and documentation scope

This guide is based on the Quill & Ink v2.0.0 source implementation
supplied for review. It documents the six requested plugin areas, the
monthly economy tax behaviour, leaderboard commands and shared
plugin-system improvements.

The guide intentionally excludes QuillPG.

Where a behaviour depends on Discord permissions, role hierarchy, server
configuration, Premium entitlement or successful database/API
operations, those requirements are stated rather than assuming the
feature will always succeed.

**Quill & Ink v2.0.0 --- A more capable, configurable and recoverable
server toolkit.**
