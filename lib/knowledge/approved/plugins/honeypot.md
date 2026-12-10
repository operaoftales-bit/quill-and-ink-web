
## 3.3 Honeypot

**Plugin ID:** `honeypot`\
**Access:** Free\
**Purpose:** Use a dedicated trap channel to identify accounts that send
messages where they should not.


**Access/permission metadata in command source:**
- `basic`

### What it does

Honeypot watches one configured text or announcement channel per server.

When an account sends a message in that channel:

1.  The bot attempts to delete the triggering message.
2.  The bot attempts to permanently ban the account.
3.  If the ban succeeds, the bot attempts to remove that account's
    server-specific Quill & Ink data.
4.  If moderation logging is configured and enabled, the incident is
    sent to the server's moderation log channel.

The bot ignores its own messages. Other bot accounts are not
automatically exempt: a different bot that sends a message in the
Honeypot channel can trigger the same action.

### Commands

  Command                             Use
  ----------------------------------- ------------------------------------
  `/honeypot set channel:<channel>`   Set the Honeypot channel.
  `/honeypot remove`                  Remove the Honeypot configuration.

The selected channel must be a text or announcement channel in the
current server. When configured, the bot attempts to post a warning
explaining the consequences of sending a message there.

### Recommended setup

1.  Enable the plugin with `/plugin enable plugin:honeypot`.
2.  Create a dedicated channel that ordinary members and bots cannot
    accidentally use.
3.  Run `/honeypot set channel:<channel>`.
4.  Confirm that the warning message was posted.
5.  Keep the channel clearly marked and do not use it as a normal
    discussion channel.

### Permissions

**Person configuring Honeypot:**

-   `Manage Server`

**Bot permissions:**

-   `Ban Members` to permanently ban the triggering account.
-   `Manage Messages` to delete the triggering message when possible.
-   `View Channel` to receive and process messages in the configured
    channel.
-   `Send Messages` and `Embed Links` to post the warning message.
-   The bot must be able to access the channel.

**Gateway intent:**

-   `GuildMessages`

The bot's configured client also requests the `MessageContent`
privileged intent, but Honeypot's trigger is based on the channel and
message author; it does not inspect the message text to decide whether
to trigger.

### Data cleanup and safety warning

Honeypot's cleanup is intentionally **server-scoped**, not a global
account wipe.

If the ban succeeds, the implementation removes or updates records
belonging to that account in the triggering server. This includes
server-specific profile and role data, economy account and locker data,
warnings, moderation cases where the account was the target, AutoMod
strikes, birthday data, confession data, inventory, ticket data, and
other guild-owned records handled by the cleanup transaction.

The implementation explicitly preserves global profiles, cards, payment
records and cross-guild transaction history. It also preserves certain
shared records, such as multi-user trade history and records where the
account acted as a moderator or host.

If Discord rejects the ban, the guild-data cleanup is not run. Message
deletion is best-effort; the ban attempt is performed separately.

**This plugin is intentionally strict.** Anyone who can send a message
in the Honeypot channel risks a permanent server ban and deletion of
their server-specific Quill & Ink data. Do not configure a public chat
channel as the Honeypot channel.