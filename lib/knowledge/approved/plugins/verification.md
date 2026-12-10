
## 3.6 Verification

**Plugin ID:** `verification`\
**Access:** Free\
**Purpose:** Require new members to complete an image-based CAPTCHA
before they can access the rest of the server.


**Access/permission metadata in command source:**
- `basic`

### What it does

Verification creates or reuses an **Unverified** role with no Discord
permissions, saves the server's original channel permission state, and
applies restrictions for that role.

When a new member joins a configured server:

1.  The bot assigns the Unverified role.
2.  The member can access the verification channel and use the
    verification message.
3.  The member presses **Verify** to start a CAPTCHA challenge.
4.  The bot sends a six-character CAPTCHA image.
5.  The member submits the answer through the verification modal.
6.  If the answer is correct, the bot records the verification and
    removes the Unverified role.

The plugin also applies the same role restrictions to newly created
channels while verification is configured.

### Commands

  ------------------------------------------------------------------------
  Command                                 Use
  --------------------------------------- --------------------------------
  `/verification set channel:<channel>`   Configure the verification
                                          channel and activate member
                                          verification.

  `/verification status`                  View the current verification
                                          channel and Unverified role.

  `/verification reset`                   Recreate the verification
                                          message.

  `/verification disable`                 Restore saved channel
                                          permissions, remove the
                                          Unverified role and delete the
                                          configuration.
  ------------------------------------------------------------------------

### Recommended setup

1.  Enable the plugin with `/plugin enable plugin:verification`.
2.  Create or select a text or announcement channel for verification.
3.  Ensure the bot has `Manage Roles` and `Manage Channels`.
4.  Place the bot's highest role above the Unverified role. The plugin
    creates or reuses this role.
5.  Run `/verification set channel:<channel>`.
6.  Check the published verification message.
7.  Use `/verification status` to confirm the configuration.

### Permissions

**Person configuring Verification:**

-   `Manage Server`

**Bot permissions:**

-   `Manage Roles` to create, assign and remove the Unverified role.
-   `Manage Channels` to apply and restore channel permission
    overwrites.
-   `View Channel`, `Send Messages` and the ability to publish embeds in
    the verification channel.
-   The bot's highest role must be above the Unverified role.

**Gateway intents:**

-   `Guilds`
-   `GuildMembers`

### CAPTCHA details

-   Each challenge contains **six characters**.
-   Each challenge expires after **five minutes**.
-   The member can start another challenge if the previous one expires.
-   Incorrect answers fail verification but do not immediately remove
    the Unverified role.
-   A successful answer is recorded in the database before the
    Unverified role is removed.

### Channel permission handling

Verification saves the original role-specific permission state before
applying restrictions. This is important because disabling the plugin
must restore the previous permissions rather than blindly making every
channel public.

Newly created channels are also captured and restricted. When
Verification is disabled, the plugin attempts to restore the saved
permissions. If restoration fails, the configuration is retained so the
operation can be retried rather than discarding the saved permission
snapshot.

### Reset versus disable

-   `/verification reset` only recreates the verification message.
    Existing verification records and member roles are not reset.
-   `/verification disable` restores saved channel permissions, deletes
    the Unverified role if it still exists, clears active CAPTCHA
    challenges and removes the server's Verification configuration.
