
# 8. Permission checklist by plugin

This is a quick reference. Channel-specific permissions and role
hierarchy still apply.

  --------------------------------------------------------------------------
  Plugin                User permission        Important bot permissions
  --------------------- ---------------------- -----------------------------
  Anti-Raid             `Manage Server`        `Kick Members`,
                                               `Ban Members`, `Manage Roles`
                                               depending on response

  Boosters              `Manage Server` for    `Manage Roles`; card channel:
                        setup/config/rewards   `View Channel`,
                                               `Send Messages`,
                                               `Attach Files`

  Honeypot              `Manage Server`        `Ban Members`,
                                               `Manage Messages`; warning:
                                               `View Channel`,
                                               `Send Messages`,
                                               `Embed Links`

  Invites               `Manage Server` for    `Manage Server`,
                        reward configuration   `Manage Roles`; welcome
                                               channel: `View Channel`,
                                               `Send Messages`,
                                               `Attach Files`

  Summon                `Manage Server` to     `Manage Roles`; parent
                        configure;             channel: `View Channel`,
                        `Moderate Members` to  `Send Messages`,
                        summon/retrieve        `Create Private Threads`,
                                               `Send Messages in Threads`,
                                               `Manage Threads`

  Verification          `Manage Server`        `Manage Roles`,
                                               `Manage Channels`;
                                               verification channel:
                                               `View Channel`,
                                               `Send Messages`, ability to
                                               publish embeds
  --------------------------------------------------------------------------

### Role hierarchy reminder

For every plugin that assigns or removes roles, the bot's highest role
must be higher than the roles it needs to manage. A permission being
enabled in the bot role does not override Discord's role hierarchy.
