## 3.1 Anti-Raid

**Plugin ID:** `antiraid`\
**Access:** Free\
**Purpose:** Detect unusually rapid member joins and automatically
respond to a possible coordinated raid.

**Access/permission metadata in command source:**
- `Basic`

### What it does

Anti-Raid watches member joins and counts distinct accounts joining
within a configurable time window.

When the configured threshold is reached, it creates a raid incident and
applies the selected detection response to the joining cohort. It then
keeps an aftermath-protection period active. During that period, each
new member who joins is handled using the configured aftermath response.

Available responses:

-   **Kick** --- remove the member from the server.
-   **Ban** --- ban the member from the server.
-   **Quarantine** --- assign the configured quarantine role.

The system records incident and member-action results. Successful
automated kicks and bans are also sent through the moderation case
service.

The server owner, the bot itself, administrators, and members whose
highest role is equal to or above the bot's highest role are protected
from automated enforcement.

### Commands

  -------------------------------------------------------------------------
  Command                                   Use
  ----------------------------------------- -------------------------------
  `/antiraid status`                        View whether protection is
                                            active and inspect the saved
                                            settings.

  `/antiraid configure`                     Set the join threshold,
                                            detection window, aftermath
                                            duration and both response
                                            presets.

  `/antiraid quarantine-role role:<role>`   Choose the role used by the
                                            Quarantine response.

  `/antiraid enable`                        Turn on Anti-Raid protection.

  `/antiraid disable`                       Turn off new raid detection and
                                            enforcement.
  -------------------------------------------------------------------------

### Configuration options

`/antiraid configure` accepts:

  ---------------------------------------------------------------------
  Option                             Allowed range Meaning
  -------------------- --------------------------- --------------------
  `threshold`                               2--500 Number of distinct
                                                   joins needed to
                                                   trigger detection.

  `window`                          5--300 seconds Time window in which
                                                   those joins must
                                                   occur.

  `aftermath`                        1--60 minutes How long the
                                                   aftermath response
                                                   remains active.

  `detection_preset`   `KICK`, `BAN`, `QUARANTINE` Action applied to
                                                   the detected join
                                                   cohort.

  `aftermath_preset`   `KICK`, `BAN`, `QUARANTINE` Action applied to
                                                   later joins during
                                                   aftermath.
  ---------------------------------------------------------------------

Default database settings for a new configuration:

-   Threshold: **20 joins**
-   Detection window: **30 seconds**
-   Aftermath duration: **10 minutes**
-   Detection response: **QUARANTINE**
-   Aftermath response: **KICK**
-   Protection starts **disabled** until enabled.

If either response uses `QUARANTINE`, configure the quarantine role
before enabling that configuration.

### Recommended setup

1.  Enable the plugin with `/plugin enable plugin:antiraid`.
2.  If you intend to use Quarantine, create a role for quarantined
    members.
3.  Configure that role's channel permissions so it cannot access
    channels you want to protect. Assigning a role alone does not
    guarantee isolation.
4.  Run `/antiraid quarantine-role role:<your role>`.
5.  Run `/antiraid configure` with the threshold, window, aftermath
    duration and responses you want.
6.  Run `/antiraid status` to check the saved settings.
7.  Run `/antiraid enable`.

### Permissions

**Person configuring Anti-Raid:**

-   `Manage Server`

**Bot permissions, depending on the selected responses:**

-   `Kick Members` for the Kick response.
-   `Ban Members` for the Ban response.
-   `Manage Roles` for the Quarantine response and quarantine-role
    setup.
-   The bot's highest role must be above the quarantine role and above
    any member it needs to manage.

**Gateway intent:**

-   `GuildMembers`

### What happens in a server?

-   Every member join is checked while the plugin and Anti-Raid
    protection are enabled.
-   Each user is counted only once in a detection window.
-   When the threshold is reached, the system processes the cohort and
    starts the aftermath period.
-   New joins during aftermath receive the aftermath response.
-   Quarantines added by Anti-Raid are scheduled for removal when the
    incident expires. Recovery checks run periodically, including after
    a restart.
-   Failed or impossible actions are recorded as failed or skipped
    rather than silently treated as successful.

### Important limitation

The aftermath period is a **join-response window**. This implementation
does not automatically lock every server channel. If Quarantine is
selected, the server administrator must configure the quarantine role's
channel overwrites.

The command interface accepts a detection window of 5--300 seconds. The
service validates the stored value against a wider internal lower bound,
but administrators should use the range exposed by the slash command.
