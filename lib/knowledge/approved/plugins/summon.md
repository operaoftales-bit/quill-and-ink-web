
## 3.5 Summon

**Plugin ID:** `summon`\
**Access:** Premium\
**Purpose:** Create a private moderation discussion space for a
moderator and a member who needs to be contacted by staff.


**Access/permission metadata in command source:**
- `premium`

### What it does

Summon creates a private thread inside a configured text channel and
adds the selected member and the moderator to that thread.

During configuration, the plugin creates or reuses a **Summoned** role
and saves a snapshot of the server's channel permission overwrites.
Members with the Summoned role are restricted to the Summon discussion
area and their private discussion threads. Their normal channel access
returns when the role is removed.

A session records the member, moderator, reason, parent channel, thread
and session status.

### Commands

  ------------------------------------------------------------------------------
  Command                                          Use
  ------------------------------------------------ -----------------------------
  `/summon-channel channel:<text channel>`         Configure the parent text
                                                   channel used for private
                                                   Summon threads.

  `/summon user member:<member> reason:<reason>`   Open a private Summon session
                                                   for a member.

  `/summon retrieve member:<member>`               Retrieve a member and
                                                   complete their active Summon
                                                   session.
  ------------------------------------------------------------------------------

### Recommended setup

1.  Enable `summon` using `/plugin enable plugin:summon`.
2.  Confirm that the server has an active Premium entitlement.
3.  Choose a regular text channel for Summon sessions.
4.  Give the bot the required role and channel permissions listed below.
5.  Run `/summon-channel channel:<channel>`.
6.  Confirm that the bot created or reused the **Summoned** role and
    applied the channel restrictions.
7.  Place the bot's highest role above the Summoned role.
8.  Moderators with `Moderate Members` can use `/summon user` and
    `/summon retrieve`.

Changing the configured Summon channel or role is blocked while a
session is active or being retrieved. Finish active sessions before
changing the configuration.

### Permissions

**Person configuring the Summon channel:**

-   `Manage Server`

**Moderator using `/summon`:**

-   `Moderate Members`

**Bot permissions:**

-   `Manage Roles` at server level.
-   In the configured parent channel: `View Channel`, `Send Messages`,
    `Create Private Threads`, `Send Messages in Threads` and
    `Manage Threads`.
-   The bot needs `Manage Roles` access in channels where it must apply
    or restore Summoned-role permission overwrites.
-   The bot's highest role must be above the Summoned role.

**Gateway intents:**

-   `Guilds`
-   `GuildMembers`

### Session rules and limits

-   Bots cannot be summoned.
-   A moderator cannot summon or retrieve themselves.
-   The server owner cannot be summoned.
-   Members with Administrator permission cannot be summoned.
-   A member who is still marked Unverified by the Verification plugin
    cannot be summoned.
-   A member cannot have more than one active or retrieving Summon
    session at the same time.
-   The session thread is created as a private thread and uses Discord's
    one-day auto-archive setting.
-   The session itself does not automatically finish just because its
    thread is archived. Staff should use `/summon retrieve` to finish
    the session and restore the member's normal access.

### Recovery and persistence

Summon sessions are persisted in the database. On startup, the plugin
checks active and retrieving sessions:

-   Active sessions have the Summoned role re-applied if necessary.
-   Sessions already being retrieved are allowed to finish their
    retrieval process.
-   Completed retrieval closes the discussion thread and removes the
    Summoned role.
-   Retrieved permission snapshots are retained for seven days before
    their snapshot data is cleared.

This recovery path is intentionally kept available as maintenance even
when premium-gated session creation and channel handling are
unavailable.

### What happens in a server?

A moderator can open a private discussion with one member without
exposing the conversation to the rest of the server. The member's normal
channel access is restricted while the Summoned role is present.
Retrieving the member removes the role and completes the session.
