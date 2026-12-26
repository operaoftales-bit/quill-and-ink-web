
export type CommandKnowledge = {
  name: string;
  description: string;
  usage: string;
  category: string;
  aliases?: string[];
  details?: string[];
  example?: {
    input: string;
    response: string;
  };
  discordDemo?: {
    color: number;
    author: string;
    title: string;
    description: string;
    fields?: {
      name: string;
      value: string;
      inline?: boolean;
    }[];
    footer?: string;
    errors?: {
      condition: string;
      response: string;
    }[];
  };
};

export const commandKnowledge: CommandKnowledge[] = [
  {
    name: "daily",
    description: "Claim your daily Nickel reward.",
    usage: "/daily",
    category: "Economy",

    details: [
      "Can only be used inside a Discord server.",
      "Claims a daily reward funded by the server's Ink Bank.",
      "Creates an economy account if the member does not have one.",
      "The default starting reward is 10 Nickel.",
      "The default reward increment is 2 Nickel.",
      "Reward progression can use ADD or MULTIPLY mode.",
      "The server can configure the increasing and decreasing phases.",
      "Claiming again on the same calendar day is rejected.",
      "A consecutive-day claim increases the streak; otherwise, it resets to day 1.",
      "Rewards cannot be claimed if the Ink Bank is missing or has insufficient funds.",
      "The successful response includes the reward, streak, and a randomly selected daily quote.",
      "The response is ephemeral, so it is visible only to the command user."
    ],

    example: {
      input: "/daily",
      response:
        "✦ Your Daily Reward\n" +
        "Welcome back, YourDisplayName.\n" +
        "Your reward has been added to your wallet.\n" +
        "🎁 Reward: 10 Nickel\n" +
        "🔥 Streak: 1 day\n" +
        "“Every new day is another page waiting to be written.”"
    },

    discordDemo: {
      color: 0xC9A227,
      author: "QUILL & INK  •  DAILY",
      title: "✦ Your Daily Reward",
      description:
        "Welcome back, @user .\n" +
        "Your reward has been added to your wallet.",
      fields: [
        {
          name: "🎁 Reward",
          value: "10 Nickel",
          inline: true
        },
        {
          name: "🔥 Streak",
          value: " 1 day",
          inline: true
        }
      ],
      footer: "“{dailyQuote}”",

      errors: [
        {
          condition: "Used outside a server",
          response:
            "❌ This command can only be used in a server."
        },
        {
          condition: "Database service unavailable",
          response:
            "❌ Database service is currently unavailable."
        },
        {
          condition: "Already claimed today; fallback response",
          response:
            "⏰ You've already claimed today's daily reward. Come back tomorrow to continue your streak."
        },
        {
          condition: "Ink Bank unavailable",
          response:
            "❌ This server's Ink Bank is unavailable. Please contact an administrator."
        },
        {
          condition: "Ink Bank has insufficient funds",
          response:
            "❌ The server's Ink Bank does not currently have enough Nickel to fund today's reward."
        },
        {
          condition: "Invalid reward configuration",
          response:
            "❌ The server's daily reward configuration produced an invalid reward."
        },
        {
          condition: "Unexpected processing error",
          response:
            "❌ Something went wrong while processing your daily reward."
        }
      ]
    }
  },

  {
    name: "card",
    description: "View and manage your Opera Card.",
    usage: "/card",
    category: "Economy",

    details: [
      "Can only be used inside a Discord server.",
      "Requires the database service and Opera Card account service.",
      "Creates or retrieves your global Opera Card.",
      "Displays your global Opera Card balance and current server wallet balance.",
      "The card balance is global, while the wallet balance belongs to the current server.",
      "The response is ephemeral, so it is visible only to the command user.",
      "The Transfer from Wallet button opens the wallet transfer interaction."
    ],

    example: {
      input: "/card",
      response:
        "✦ Opera Card\n" +
        "Your global Nickel reserve, YourDisplayName.\n" +
        "💳 Card Balance: 5,000 Nickel\n" +
        "◇ Server Wallet: 1,200 Nickel"
    },

    discordDemo: {
      color: 0xC9A227,
      author: "QUILL & INK  •  OPERA BANKING",
      title: "✦ Opera Card",
      description:
        "Your global Nickel reserve, @user.",
      fields: [
        {
          name: "💳 Card Balance",
          value: "200 Nickel",
          inline: true
        },
        {
          name: "◇ Server Wallet",
          value: "50 Nickel",
          inline: true
        }
      ],
      footer: "Opera Card • 1234567890098765432112345",

      errors: [
        {
          condition: "Used outside a server",
          response:
            "❌ This command can only be used in a server."
        },
        {
          condition: "Banking service unavailable",
          response:
            "❌ Banking service is currently unavailable."
        },
        {
          condition: "Card could not be created or retrieved",
          response:
            "❌ Your Opera Card could not be created or retrieved."
        },
        {
          condition: "Unexpected processing error",
          response:
            "❌ Something went wrong while opening your Opera Card."
        }
      ]
    }
  },
  {
    name: "locker",
    description: "View your Bank Locker.",
    usage: "/locker",
    category: "Economy",

    details: [
      "Can only be used inside a Discord server.",
      "Requires the economyAccountService to be available.",
      "Loads your Bank Locker for the current server and your Discord account.",
      "Displays the total Nickel balance held in the locker and its capacity.",
      "Shows a 20-character progress bar representing locker capacity usage, clamped between 0% and 100%.",
      "Displays the total amount currently withdrawable from matured deposits.",
      "Displays the combined interest that active deposits can earn at maturity; this is not daily accrued interest.",
      "Shows the remaining available locker capacity.",
      "Displays the next withdrawal status: available now, the next deposit's maturity time, or nothing currently locked.",
      "Lists up to five deposits that have not yet matured, ordered by maturity time.",
      "Deposit maturity times use Discord's timestamp formatting.",
      "The response is ephemeral, so it is visible only to the command user.",
      "A missing economy service or an unexpected processing error prevents the locker from being displayed."
    ],

    example: {
      input: "/locker",
      response:
        "🔒 Bank Locker\n" +
        "Your Nickel is safely locked away, YourDisplayName.\n\n" +
        "1,000 / 5,000 Nickel\n" +
        "████░░░░░░░░░░░░░░░░ 20%\n\n" +
        "💰 Withdrawable: 0 Nickel\n" +
        "📈 Interest: +20 Nickel at maturity\n" +
        "📦 Available Space: 4,000 Nickel\n" +
        "⏳ Next Withdrawal: Tomorrow\n" +
        "⏳ Upcoming: 1,000 Nickel → Tomorrow"
    },

    discordDemo: {
      color: 0xC9A227,
      author: "QUILL & INK  •  BANKING",
      title: "🔒 Bank Locker",
      description:
        "Your Nickel is safely locked away, @user.\n\n" +
        "1,000 / 5,000 Nickel \n" +
        "████░░░░░░░░░░░░░░░░ 20%",
      fields: [
        {
          name: "💰 Withdrawable",
          value: "0 Nickel",
          inline: true
        },
        {
          name: "📈 Interest",
          value: "+20 Nickel at maturity",
          inline: true
        },
        {
          name: "📦 Available Space",
          value: "4,000 Nickel",
          inline: true
        },
        {
          name: "⏳ Next Withdrawal",
          value: "Tomorrow",
          inline: false
        },
        {
          name: "⏳ Upcoming",
          value: "• 1,000 Nickel → Tomorrow",
          inline: false
        }
      ],
      footer: "Quill & Ink • Bank Locker",

      errors: [
        {
          condition: "Used outside a server",
          response:
            "❌ This command can only be used in a server."
        },
        {
          condition: "Economy service unavailable",
          response:
            "❌ Economy service is currently unavailable."
        },
        {
          condition: "Unexpected processing error",
          response:
            "❌ Something went wrong while opening your Bank Locker. Please try again."
        }
      ]
    }
  },
  {
    name: "lockerdeposit",
    description: "Deposit Nickel into your Bank Locker.",
    usage: "/lockerdeposit amount:<amount>",
    category: "Economy",

    details: [
      "Can only be used inside a Discord server.",
      "Requires the amount option, which must be an integer of at least 1.",
      "Converts the requested amount to an integer Nickel value before processing.",
      "Requires the economyAccountService to be available.",
      "Deposits Nickel into the current server's Bank Locker through the economy account service.",
      "The service determines the accepted deposit amount, resulting locker balance, and maturity time.",
      "Displays the deposited amount, resulting locker balance, and the time when the deposit becomes available.",
      "Displays the maturity interest estimate as 2% of the requested amount, using integer division and rounding down.",
      "The success response includes Discord-formatted absolute and relative maturity timestamps.",
      "The response is ephemeral, so it is visible only to the command user.",
      "If the deposit fails, the command advises checking wallet balance and available locker space."
    ],

    example: {
      input: "/lockerdeposit amount:1000",
      response:
        "🔒 Nickel Locked\n" +
        "1,000 Nickel has been placed into your Bank Locker.\n" +
        "💰 Deposited: 1,000 Nickel\n" +
        "🔒 Locker Balance: 2,000 Nickel\n" +
        "⏳ Available: [Maturity date and time]\n" +
        "📈 Interest: +20 Nickel at maturity"
    },

    discordDemo: {
      color: 0xC9A227,
      author: "QUILL & INK  •  BANKING",
      title: "🔒 Nickel Locked",
      description:
        "1,000 Nickel has been placed into your Bank Locker.",
      fields: [
        {
          name: "💰 Deposited",
          value: "1,000 Nickel",
          inline: true
        },
        {
          name: "🔒 Locker Balance",
          value: "2,000 Nickel",
          inline: true
        },
        {
          name: "⏳ Available",
          value: "At the deposit's maturity time",
          inline: false
        },
        {
          name: "📈 Interest",
          value: "+20 Nickel at maturity",
          inline: false
        }
      ],
      footer: "Quill & Ink • Bank Locker",

      errors: [
        {
          condition: "Used outside a server",
          response:
            "❌ This command can only be used in a server."
        },
        {
          condition: "Amount is below 1",
          response:
            "The amount must be at least 1 Nickel."
        },
        {
          condition: "Economy service unavailable",
          response:
            "❌ Economy service is currently unavailable."
        },
        {
          condition: "Deposit fails, including insufficient wallet balance or locker space",
          response:
            "❌ Your Nickel could not be deposited into the Bank Locker. Please check your wallet balance and available locker space."
        }
      ]
    }
  },
  {
    name: "lockerwithdraw",
    description: "Withdraw Nickel from a matured Bank Locker deposit.",
    usage: "/lockerwithdraw deposit:<deposit number>",
    category: "Economy",

    details: [
      "Can only be used inside a Discord server.",
      "Requires the deposit option, which must be an integer of at least 1.",
      "Requires the economyAccountService to be available.",
      "Loads the current server's Bank Locker and retrieves deposits that have not already been withdrawn.",
      "Orders eligible deposits by maturity time, earliest first, before selecting the requested one-based deposit index.",
      "The selected deposit must exist and must have matured before withdrawal can proceed.",
      "If the selected deposit has not matured, the command displays its relative maturity time and leaves it locked.",
      "Withdraws the selected matured deposit through the economy account service.",
      "Displays the returned principal, interest, and total credited to the wallet.",
      "The response is ephemeral, so it is visible only to the command user.",
      "The current /locker display does not number deposits, although this command expects a deposit number; selection follows the sorted, non-withdrawn deposit list.",
      "An unexpected withdrawal error produces a generic failure response and directs the user to check /locker."
    ],

    example: {
      input: "/lockerwithdraw deposit:1",
      response:
        "💰 Locker Withdrawal\n" +
        "Your matured Nickel has been returned to your wallet, YourDisplayName.\n" +
        "💰 Principal: 1,000 Nickel\n" +
        "📈 Interest: +20 Nickel\n" +
        "💵 Total: 1,020 Nickel"
    },

    discordDemo: {
      color: 0xC9A227,
      author: "QUILL & INK  •  BANKING",
      title: "💰 Locker Withdrawal",
      description:
        "Your matured Nickel has been returned to your wallet, @user.",
      fields: [
        {
          name: "💰 Principal",
          value: "1,000 Nickel",
          inline: true
        },
        {
          name: "📈 Interest",
          value: "+20 Nickel",
          inline: true
        },
        {
          name: "💵 Total",
          value: "1,020 Nickel",
          inline: true
        }
      ],
      footer: "Quill & Ink • Bank Locker",

      errors: [
        {
          condition: "Used outside a server",
          response:
            "❌ This command can only be used in a server."
        },
        {
          condition: "Economy service unavailable",
          response:
            "❌ Economy service is currently unavailable."
        },
        {
          condition: "Deposit index does not identify an active deposit",
          response:
            "❌ That deposit could not be found. Use `/locker` to see your current deposits."
        },
        {
          condition: "Selected deposit has not matured",
          response:
            "⏳ This Nickel is still locked.\n\nYou can withdraw it when the deposit matures."
        },
        {
          condition: "Withdrawal processing fails",
          response:
            "❌ This Bank Locker withdrawal could not be completed. Please use `/locker` to check your deposits and try again."
        }
      ]
    }
  },
  {
    name: "pay",
    description: "Send Nickel to another member.",
    usage: "/pay member:<member> amount:<amount>",
    category: "Economy",

    details: [
      "Can only be used inside a Discord server.",
      "Requires a member option and an amount option.",
      "The amount must be an integer of at least 1 Nickel.",
      "Rejects payments to yourself and to bot accounts.",
      "The recipient must be a member of the current server.",
      "Requires the database service to be available.",
      "The sender must already have an economy account in the current server.",
      "Automatically creates the recipient's server economy account with a zero Nickel wallet if one does not exist.",
      "Charges a 2% transaction fee, calculated using integer division and rounded down to whole Nickel.",
      "The total amount charged is the requested payment plus the transaction fee.",
      "Uses the sender's current server wallet first, then charges their global Opera Card for any remaining cost.",
      "If the Opera Card is needed but cannot be found, the payment fails.",
      "The sender must have enough combined wallet and Opera Card funds to cover the payment and fee.",
      "Uses a database transaction for account lookup, balance deductions, and recipient wallet crediting.",
      "Conditional balance updates help prevent concurrent transactions from spending the same funds.",
      "The recipient receives the requested payment amount; the transaction fee is not included in the recipient's credit.",
      "The success response shows the recipient, payment amount, fee, total charged, and whichever funding sources were used.",
      "The response is ephemeral, so it is visible only to the command user."
    ],

    example: {
      input: "/pay member:@Alex amount:1000",
      response:
        "💸 Payment Successful\n" +
        "You successfully sent 1,000 Nickel to @Alex.\n" +
        "👤 Recipient: @Alex\n" +
        "💰 Amount Sent: 1,000 Nickel\n" +
        "🧾 Transaction Fee: 20 Nickel\n" +
        "💸 Total Charged: 1,020 Nickel\n" +
        "👛 Wallet: 1,020 Nickel"
    },

    discordDemo: {
      color: 0xC9A227,
      author: "QUILL & INK  •  NICKEL ECONOMY",
      title: "💸 Payment Successful",
      description:
        "You successfully sent 1,000 Nickel to @Alex.",
      fields: [
        {
          name: "👤 Recipient",
          value: "@Alex",
          inline: true
        },
        {
          name: "💰 Amount Sent",
          value: "1,000 Nickel",
          inline: true
        },
        {
          name: "🧾 Transaction Fee",
          value: "20 Nickel",
          inline: true
        },
        {
          name: "💸 Total Charged",
          value: "1,020 Nickel",
          inline: true
        },
        {
          name: "👛 Wallet",
          value: "1,020 Nickel",
          inline: true
        }
      ],
      footer: "Quill & Ink • Nickel Economy",

      errors: [
        {
          condition: "Used outside a server",
          response:
            "❌ This command can only be used in a server."
        },
        {
          condition: "Recipient is the sender",
          response:
            "❌ You cannot pay yourself."
        },
        {
          condition: "Recipient is a bot",
          response:
            "❌ You cannot pay a bot."
        },
        {
          condition: "Recipient is not a member of the server",
          response:
            "❌ That member is not in this server."
        },
        {
          condition: "Database service unavailable",
          response:
            "❌ Database service is unavailable."
        },
        {
          condition: "Sender economy account missing",
          response:
            "❌ Your economy account could not be found. Please use an economy command first to initialize your account."
        },
        {
          condition: "Insufficient wallet funds and Opera Card missing",
          response:
            "❌ You don't have enough Nickel in your wallet, and your Opera Card could not be found to cover the remaining amount."
        },
        {
          condition: "Insufficient combined funds",
          response:
            "❌ You don't have enough Nickel to complete this payment."
        },
        {
          condition: "Unexpected transaction or processing error",
          response:
            "❌ Something went wrong while processing the payment. Please try again."
        }
      ]
    }
  },
  {
    name: "anchor",
    description: "Create and manage persistent Anchor messages.",
    usage: "/anchor create",
    category: "Community",

    details: [
      "Requires the Manage Server permission by default.",
      "Marked as a premium command.",
      "Can only be used inside a Discord server.",
      "Provides the create subcommand for creating an Anchor message in the current channel.",
      "Opens a modal rather than creating the message immediately.",
      "The modal requires a title of up to 256 characters and a description of up to 4,000 characters.",
      "The title URL is optional and accepts up to 2,048 characters.",
      "The image URL is optional and accepts up to 2,048 characters.",
      "The footer is optional and accepts up to 2,048 characters.",
      "The description field supports links according to its placeholder text.",
      "The modal submission is identified using the custom ID anchor_create:<user ID>.",
      "This command only displays the creation form; the actual saving and publishing behavior depends on the modal submission handler."
    ],

    example: {
      input: "/anchor create",
      response:
        "⚓ Create Anchor\n" +
        "Title: Community Guidelines\n" +
        "Description: Welcome to our community! Please read the rules before participating.\n" +
        "Title URL: https://example.com/rules\n" +
        "Image URL: Optional\n" +
        "Footer: Community Guidelines"
    },

    discordDemo: {
      color: 0xC9A227,
      author: "QUILL & INK  •  ANCHOR",
      title: "⚓ Create Anchor",
      description:
        "Create a persistent Anchor message in this channel.\n\n" +
        "**Title** (required)\n" +
        "Community Guidelines\n\n" +
        "**Description** (required)\n" +
        "Welcome to our community! Please read the rules before participating.\n\n" +
        "**Title URL** (optional)\n" +
        "https://example.com/rules\n\n" +
        "**Image URL** (optional)\n" +
        "Not provided\n\n" +
        "**Footer** (optional)\n" +
        "Community Guidelines",
      footer: "Quill & Ink • Anchor",

      errors: [
        {
          condition: "Used outside a server",
          response:
            "❌ This command can only be used in a server."
        }
      ]
    }
  },
  {
    name: "birthday",
    description: "Manage birthdays and birthday settings.",
    usage: "/birthday set month:<month> day:<day> [year:<year>]",
    category: "Community",

    aliases: [],

    details: [
      "Can only be used inside a Discord server.",
      "Requires the database service to be available.",
      "Uses BirthdayService for birthday records and server configuration.",
      "All command responses are ephemeral, so they are visible only to the command user.",
      "The set subcommand registers a birthday using a required month from 1 to 12, a required day from 1 to 31, and an optional year from 1 to 9999.",
      "The service validates the birthday, including calendar-date validity, before accepting it.",
      "The view subcommand displays your registered birthday and whether that birthday record is enabled.",
      "The remove subcommand removes your registered birthday from the current server.",
      "The list subcommand displays registered server birthdays, with 10 entries per page and Previous/Next buttons.",
      "Birthday list buttons can only be used by the member who opened the list.",
      "The config enabled subcommand enables or disables birthday processing for the server.",
      "The config timezone subcommand sets the timezone used for birthday processing.",
      "The config announcement subcommand configures birthday announcement enablement, an optional announcement channel, and an optional custom message.",
      "The config role subcommand configures whether a birthday role is enabled and which role is granted.",
      "The config dm subcommand configures birthday direct messages and an optional custom message.",
      "The config prize subcommand configures birthday Nickel rewards, including enablement and an optional positive reward amount.",
      "All configuration subcommands require the Manage Server permission.",
      "The config view subcommand displays the current tracker status, timezone, announcement settings, birthday role, DM settings, and reward settings.",
      "Configuration changes are delegated to BirthdayService. Actual announcement delivery, role assignment, DM delivery, and reward-claim processing are not implemented in this command file.",
      "The registered birthday's enabled status is distinct from the server-wide tracker configuration."
    ],

    example: {
      input: "/birthday set month:10 day:17 year:2005",
      response:
        "Your birthday has been set to October 17, 2005."
    },

    discordDemo: {
      color: 0xC9A227,
      author: "QUILL & INK  •  BIRTHDAY TRACKER",
      title: "Your Birthday",
      description:
        "Your registered birthday is October 17, 2005.",
      fields: [
        {
          name: "Status",
          value: "Enabled",
          inline: true
        }
      ],
      footer: "Quill & Ink • Birthday Tracker",

      errors: [
        {
          condition: "Used outside a server",
          response:
            "This command can only be used inside a server."
        },
        {
          condition: "Database service unavailable",
          response:
            "The birthday database service is currently unavailable."
        },
        {
          condition: "Birthday record not found",
          response:
            "You do not have a birthday registered in this server."
        },
        {
          condition: "Invalid birthday month",
          response:
            "The birthday month must be between 1 and 12."
        },
        {
          condition: "Invalid birthday day",
          response:
            "The birthday day must be between 1 and 31."
        },
        {
          condition: "Invalid calendar date",
          response:
            "That is not a valid calendar date."
        },
        {
          condition: "Invalid birth year",
          response:
            "The birth year must be between 1 and 9999."
        },
        {
          condition: "Invalid timezone",
          response:
            "Please provide a valid non-empty timezone."
        },
        {
          condition: "Announcement enabled without a channel",
          response:
            "You must provide an announcement channel when announcements are enabled."
        },
        {
          condition: "Birthday role enabled without a role",
          response:
            "You must provide a role when the birthday role is enabled."
        },
        {
          condition: "Birthday rewards enabled without a positive amount",
          response:
            "You must provide a positive Nickel amount when birthday rewards are enabled."
        },
        {
          condition: "Birthday DMs enabled without a message",
          response:
            "You must provide a DM message when birthday DMs are enabled."
        },
        {
          condition: "Configuration attempted without Manage Server permission",
          response:
            "You need the Manage Server permission to configure the Birthday Tracker."
        },
        {
          condition: "Unexpected processing error",
          response:
            "Something went wrong while processing the birthday command."
        }
      ]
    }
  },
  {
    name: "setbulletinchannel",
    description: "Set the channel where bulletin messages are saved.",
    usage: "/setbulletinchannel channel:<channel>",
    category: "Community",

    details: [
      "Requires the Manage Server permission by default.",
      "Marked as a premium command.",
      "Can only be used inside a Discord server.",
      "Requires a channel option.",
      "Only normal server text channels and announcement channels are accepted.",
      "Validates that the selected channel exists in the current server's channel cache and has an accepted channel type.",
      "Requires the database service to be available.",
      "Uses BulletinService to save the selected channel ID for the server.",
      "The command does not itself publish bulletin messages; it configures the channel used by the bulletin system.",
      "The success response mentions the selected channel.",
      "Responses are ephemeral, so they are visible only to the command user."
    ],

    example: {
      input: "/setbulletinchannel channel:#bulletin",
      response:
        "✅ Bulletin channel set to #bulletin."
    },

    discordDemo: {
      color: 0xC9A227,
      author: "QUILL & INK  •  BULLETIN",
      title: "📌 Bulletin Channel Updated",
      description:
        "The channel used to save bulletin messages has been configured.",
      fields: [
        {
          name: "📢 Selected Channel",
          value: "#bulletin",
          inline: true
        },
        {
          name: "🔐 Access",
          value: "Premium",
          inline: true
        }
      ],
      footer: "Quill & Ink • Bulletin",

      errors: [
        {
          condition: "Used outside a server",
          response:
            "❌ This command can only be used in a server."
        },
        {
          condition: "Selected channel is invalid or not an accepted text channel",
          response:
            "❌ Please select a valid text channel."
        },
        {
          condition: "Database service unavailable",
          response:
            "❌ Database service is unavailable."
        }
      ]
    }
  },
  {
    name: "setbulletinemoji",
    description: "Set the emoji and reaction count required to nominate messages.",
    usage: "/setbulletinemoji",
    category: "Community",

    details: [
      "Requires the Manage Server permission by default.",
      "Marked as a premium command.",
      "Can only be used inside a Discord server.",
      "Must be used in a normal Discord server text channel.",
      "Requires the database service and BulletinService.",
      "A bulletin channel must already be configured using /setbulletinchannel.",
      "Prompts the invoking user to send a nomination emoji in the current channel within 30 seconds.",
      "The emoji is collected from the user's next message; the command checks that the message content is not empty.",
      "After receiving the emoji, prompts the user to provide the required reaction count.",
      "The reaction count must be a whole number between 1 and 100, inclusive.",
      "Saves the emoji and reaction threshold through BulletinService.",
      "After successfully saving, attempts to delete the two messages used to configure the emoji and threshold.",
      "Message deletion failures are ignored.",
      "Updates the original command response with the saved configuration.",
      "The initial prompt and subsequent updates are ephemeral only for the initial interaction response; the emoji and threshold must be sent as ordinary channel messages.",
      "The command does not explicitly validate that the submitted text is a single valid Unicode or custom Discord emoji.",
      "The command does not explicitly check whether the invoking user has Manage Server permission inside its execute method; the slash command declares that permission as its default."
    ],

    example: {
      input: "/setbulletinemoji",
      response:
        "🎯 Send the emoji you want to use for bulletin nominations in this channel within 30 seconds.\n\n" +
        "Example emoji: ⭐\n" +
        "Required reactions: 5\n\n" +
        "✅ Bulletin configuration saved!\n\n" +
        "🎯 Nomination emoji: ⭐\n" +
        "🔢 Required reactions: 5"
    },

    discordDemo: {
      color: 0xC9A227,
      author: "QUILL & INK  •  BULLETIN",
      title: "🎯 Bulletin Nomination Settings",
      description:
        "Configure the reaction required to nominate messages for the bulletin.",
      fields: [
        {
          name: "🎯 Nomination Emoji",
          value: "⭐",
          inline: true
        },
        {
          name: "🔢 Required Reactions",
          value: "5",
          inline: true
        },
        {
          name: "🔐 Access",
          value: "Premium",
          inline: true
        }
      ],
      footer: "Quill & Ink • Bulletin",

      errors: [
        {
          condition: "Used outside a server",
          response:
            "❌ This command can only be used in a server."
        },
        {
          condition: "Used outside a text-based channel",
          response:
            "❌ This command must be used in a text channel."
        },
        {
          condition: "Channel is not a normal text channel",
          response:
            "❌ Please use this command in a normal text channel."
        },
        {
          condition: "Database service unavailable",
          response:
            "❌ Database service is unavailable."
        },
        {
          condition: "Bulletin channel has not been configured",
          response:
            "❌ Set the bulletin channel first using `/setbulletinchannel`."
        },
        {
          condition: "Emoji was not provided within 30 seconds",
          response:
            "❌ You didn't send an emoji in time."
        },
        {
          condition: "Emoji message is empty",
          response:
            "❌ Please send an emoji."
        },
        {
          condition: "Reaction count was not provided within 30 seconds",
          response:
            "❌ You didn't provide a reaction count in time."
        },
        {
          condition: "Reaction count is not a whole number between 1 and 100",
          response:
            "❌ Please provide a whole number between **1 and 100**."
        },
        {
          condition: "Saving the emoji or threshold fails",
          response:
            "❌ I couldn't save the Bulletin configuration."
        }
      ]
    }
  },
  {
    name: "confessionchanneladd",
    description:
      "Configure the server's public channel for approved anonymous confessions.",
    usage: "/confessionchanneladd channel:<channel>",
    category: "Community",
    details: [
      "Requires the Manage Server permission by default.",
      "Select a server text channel where approved confessions will be published.",
      "The command configures the confession channel and creates a private moderation thread through ConfessionService.",
      "The command replies privately after configuration succeeds or fails.",
      "Requires the database service and an available ConfessionService implementation."
    ],
    example: {
      input: "/confessionchanneladd channel:#confessions",
      response:
        "Confessions are now configured in #confessions. A private moderation thread has also been created."
    },
    discordDemo: {
      color: 0x5865f2,
      author: "Confession Configuration",
      title: "Confession channel configured",
      description:
        "Confessions are now configured in #confessions. A private moderation thread has also been created.",
      fields: [
        {
          name: "Public channel",
          value: "#confessions",
          inline: true
        },
        {
          name: "Moderation",
          value: "Private moderation thread created",
          inline: true
        }
      ],
      footer: "Confession settings"
    }
  },
  {
    name: "confessions",
    description:
      "Submit an anonymous confession through a private modal.",
    usage: "/confessions submit",
    category: "Community",
    details: [
      "The submit subcommand is used inside a server.",
      "Requires the server's confession configuration to exist before a submission can begin.",
      "Opens an Anonymous Confession modal with a required paragraph field named content.",
      "The confession text must contain between 1 and 4000 characters.",
      "The command itself only opens the modal. Submission processing, moderation, and publication are handled elsewhere and are not confirmed by this command file.",
      "The command's server and configuration error replies are ephemeral."
    ],
    example: {
      input: "/confessions submit",
      response:
        "A private Anonymous Confession form opens with a required text field where you can write your confession."
    },
    discordDemo: {
      color: 0x5865f2,
      author: "Anonymous Confession",
      title: "Anonymous Confession",
      description:
        "Write your confession in the form below. The field is required and supports up to 4000 characters.",
      fields: [
        {
          name: "Your confession",
          value: "Write your confession...",
          inline: false
        }
      ],
      footer: "Submission and moderation are handled after the form is submitted.",
      errors: [
        {
          condition: "Used outside a server",
          response:
            "This command can only be used in a server."
        },
        {
          condition: "Confessions are not configured",
          response:
            "Confessions have not been configured in this server yet."
        }
      ]
    }
  },

  {
    name: "giveaway",
    description:
      "Open the Giveaway Manager to create, configure, monitor, and review persistent server giveaways.",
    usage: "/giveaway",
    category: "Community",
    aliases: [],

    details: [
      "This is a premium command and can only be used inside a Discord server.",
      "The /giveaway command opens a private, interactive Giveaway Manager dashboard.",
      "The dashboard is available to server administrators and members with a configured Giveaway Manager role.",
      "The dashboard provides five sections: Home, Create Giveaway, Active Giveaways, Server Configuration, and Giveaway History.",
      "Giveaway information, participants, entry bonuses, finalists, and winners are stored in the database.",
      "The Create Giveaway section begins by asking the manager to select a server text channel.",
      "After selecting a channel, a modal collects the giveaway title, description, prize, duration, and number of winners.",
      "The giveaway title can contain up to 256 characters.",
      "The giveaway description can contain up to 1000 characters.",
      "The prize description can contain up to 200 characters.",
      "Duration accepts minutes (m), hours (h), and days (d), such as 30m, 2h, or 7d.",
      "The minimum giveaway duration is 1 minute.",
      "The maximum giveaway duration is 30 days.",
      "The number of winners must be between 1 and 10.",
      "A private preview is displayed before publication.",
      "The manager must confirm publication using the Publish Giveaway button.",
      "Giveaway previews expire after 15 minutes if they are not confirmed.",
      "Published giveaways appear in the selected channel as an embed with an Enter Giveaway button and a View Entries button.",
      "Members use Enter Giveaway to participate and View Entries to inspect the participant list.",
      "Giveaway entry eligibility is checked using the rules saved for that giveaway.",
      "Eligibility can include minimum Discord account age, minimum server membership age, minimum level, required roles, excluded roles, and server booster status.",
      "A participant must have at least one configured required role when required roles are configured.",
      "Members with a blocked role cannot enter, including members who otherwise have a bypass role.",
      "Configured bypass roles skip the other eligibility requirements.",
      "Server-wide default eligibility settings are copied into newly created giveaways.",
      "Existing giveaways retain their saved eligibility settings when server defaults are changed.",
      "Server Configuration includes blocked roles, bypass roles, and Giveaway Manager roles.",
      "Selecting roles in these configuration menus replaces the existing list for that setting.",
      "The Default Eligibility panel configures account age, server membership age, minimum level, booster-only access, required roles, and excluded roles.",
      "The Entry Bonuses panel configures additional entries for matching roles and levels.",
      "Role entry bonuses stack when a participant has multiple configured bonus roles.",
      "Only the highest matching level entry bonus applies to a participant.",
      "Role and level entry bonuses must be between 1 and 10000 additional entries.",
      "Configured level bonuses support levels from 1 to 100000.",
      "Entry bonus configuration changes apply to newly created giveaways; existing giveaways retain their saved bonus configuration.",
      "The Active Giveaways section lists ongoing giveaways and supports pagination.",
      "Managers can inspect an active giveaway's prize, host, participant count, winner count, end time, and giveaway ID.",
      "The participant view displays the entries associated with the selected giveaway and supports pagination.",
      "Managers can cancel an active giveaway from its details panel after confirming the cancellation.",
      "The Giveaway History section provides access to completed and cancelled giveaways.",
      "Historical giveaway details include their results, winners, and finalists.",
      "Managers can reroll an individual winner position from a completed giveaway.",
      "A reroll selects a replacement using weighted entries from eligible participants, excluding existing winners.",
      "Giveaways are automatically checked for expiration every 60 seconds.",
      "When a giveaway expires, the system recalculates participant entries and checks eligibility again before selecting winners.",
      "The top 10 eligible participants by effective entries are saved as finalists.",
      "Winners are selected through a weighted draw using eligible participants' effective entries.",
      "The final results are published to the giveaway channel and saved in the database.",
      "The giveaway system preserves selected winners if result publication needs to be retried.",
      "Giveaway management interactions are restricted to the user who opened the dashboard.",
      "Management permissions are checked again when dashboard actions are performed.",
      "The dashboard and its management responses are private to the manager where appropriate."
    ],

    example: {
      input: "/giveaway",
      response:
        "The private Giveaway Manager dashboard opens.\n\n" +
        "Available sections:\n" +
        "• Create Giveaway\n" +
        "• Active Giveaways\n" +
        "• Server Configuration\n" +
        "• Giveaway History\n\n" +
        "Choose a section to manage your server's giveaways."
    },

    discordDemo: {
      color: 0xC9A227,
      author: "QUILL & INK  •  GIVEAWAYS",
      title: "🎉 Giveaway Manager",
      description:
        "Welcome to the Giveaway Manager.\n\n" +
        "Choose a section below to manage your server's giveaways.\n\n" +
        "🎁 **Create Giveaway**\n" +
        "Set up and publish a new giveaway.\n\n" +
        "📋 **Active Giveaways**\n" +
        "Browse ongoing giveaways, inspect participants, or cancel a giveaway.\n\n" +
        "⚙️ **Server Configuration**\n" +
        "Manage eligibility rules, access roles, and entry bonuses.\n\n" +
        "📜 **Giveaway History**\n" +
        "Review completed giveaways, winners, finalists, and rerolls.",

      fields: [
        {
          name: "🔐 Access",
          value: "Server Administrators and configured Giveaway Manager roles",
          inline: false
        },
        {
          name: "💾 Storage",
          value: "Persistent database-backed giveaways",
          inline: true
        },
        {
          name: "⭐ Plugin",
          value: "Premium • Version 2.0.0",
          inline: true
        }
      ],

      footer: "Quill & Ink • Private Giveaway Management",

      errors: [
        {
          condition: "Used outside a server",
          response:
            "The giveaway dashboard can only be used inside a server."
        },
        {
          condition: "Database service unavailable",
          response:
            "The giveaway database service is unavailable."
        },
        {
          condition: "Member does not have giveaway management access",
          response:
            "You don't have permission to manage giveaways."
        },
        {
          condition: "Dashboard interaction belongs to another user",
          response:
            "This dashboard belongs to someone else."
        },
        {
          condition: "No valid text channel selected",
          response:
            "Please select a valid text channel."
        },
        {
          condition: "Selected channel is no longer available",
          response:
            "The selected channel is no longer available."
        },
        {
          condition: "Empty title, description, or prize",
          response:
            "Title, description, and prize cannot be empty."
        },
        {
          condition: "Invalid duration format or duration outside the allowed range",
          response:
            "Invalid duration. Use minutes, hours, or days, such as `30m`, `2h`, or `7d`. Maximum duration is 30 days."
        },
        {
          condition: "Winner count is not a whole number between 1 and 10",
          response:
            "Winner count must be a whole number between 1 and 10."
        },
        {
          condition: "Giveaway preview has expired",
          response:
            "This preview has expired. Please start again."
        },
        {
          condition: "Manager permission was removed before publication",
          response:
            "You no longer have permission to manage giveaways."
        },
        {
          condition: "Giveaway publication fails",
          response:
            "Unable to publish this giveaway."
        },
        {
          condition: "Active giveaway cannot be found",
          response:
            "That active giveaway could not be found."
        },
        {
          condition: "Participant is not eligible",
          response:
            "You do not meet the eligibility requirements for this giveaway."
        },
        {
          condition: "Participant has a blocked role",
          response:
            "You have a role that is blocked from entering this giveaway."
        },
        {
          condition: "Giveaway has already ended or is no longer active",
          response:
            "This giveaway is no longer active."
        },
        {
          condition: "No eligible participants are available for a reroll",
          response:
            "There are no eligible participants available for a reroll."
        },
        {
          condition: "Requested winner position does not exist",
          response:
            "That winner number does not exist."
        },
        {
          condition: "Unexpected component interaction error",
          response:
            "Something went wrong while processing this giveaway."
        }
      ]
    }
  },

  {
    name: "leaderboard",
    description:
      "View monthly server leaderboards for leveling, economy, earnings, and game statistics.",
    usage:
      "/leaderboard category:leveling\n" +
      "/leaderboard category:richest\n" +
      "/leaderboard category:most_wagered\n" +
      "/leaderboard category:biggest_winner\n" +
      "/leaderboard category:most_games\n" +
      "/leaderboard category:most_wins\n" +
      "/leaderboard category:most_losses\n" +
      "/leaderboard category:game_winnings game:<game>\n" +
      "/leaderboard category:game_losses game:<game>\n" +
      "/leaderboard category:game_draws game:<game>\n" +
      "/leaderboard category:top_earners",
    category: "Economy",
    aliases: [],

    details: [
      "Displays leaderboard rankings for members in the current server.",
      "The category option is required.",
      "Leaderboard statistics use the current calendar month in UTC.",
      "The leveling category ranks members by XP, with level used as a secondary sorting criterion.",
      "The richest category ranks members by their combined wallet and locker balances.",
      "The most_wagered category ranks members by their total Nickel wagered.",
      "The biggest_winner category ranks members by their net winnings from games.",
      "The most_games category ranks members by the number of recorded games played.",
      "The most_wins category ranks members by recorded game wins.",
      "The most_losses category ranks members by recorded game losses.",
      "The game_winnings category ranks members by their net winnings in a selected game.",
      "The game_losses category ranks members by their total net losses in a selected game, displayed as a positive amount.",
      "The game_draws category ranks members by the number of recorded draws in a selected game.",
      "The top_earners category ranks members by their total earnings.",
      "Game-specific categories require selecting a game from the available game list.",
      "The available game list is based on game types with recorded wager activity.",
      "Game statistics are calculated from GameWagerRecord records.",
      "Game winnings and losses use the net result recorded for each game.",
      "Wins, losses, draws, and games played are calculated from their respective recorded outcomes.",
      "Cancelled games are not counted as completed wins, losses, or draws.",
      "Results are sorted in descending order of their calculated score.",
      "Each leaderboard page displays up to 10 members.",
      "The leaderboard uses medal formatting for the top three positions.",
      "Scores are formatted according to their category, including XP, levels, Nickel, and game counts.",
      "Previous and Next buttons allow navigation between leaderboard pages.",
      "Only the member who invoked the command can use its pagination buttons.",
      "Pagination controls expire after 120 seconds.",
      "The leaderboard displays the relevant monthly period in its footer.",
      "If no qualifying records exist, the command displays an appropriate empty leaderboard response."
    ],

    example: {
      input: "/leaderboard category:richest",
      response:
        "🏆 Server Leaderboard\n\n" +
        "💰 Richest Members\n" +
        "🥇 1. MemberOne — 25,000 Nickel\n" +
        "🥈 2. MemberTwo — 18,500 Nickel\n" +
        "🥉 3. MemberThree — 12,000 Nickel\n" +
        "4. MemberFour — 9,500 Nickel\n\n" +
        "Period: Current Month (UTC)\n" +
        "Page 1"
    },

    discordDemo: {
      color: 0xC9A227,
      author: "QUILL & INK  •  LEADERBOARD",
      title: "🏆 Server Leaderboard",
      description:
        "💰 **Richest Members**\n\n" +
        "🥇 **1. MemberOne** — 25,000 Nickel\n" +
        "🥈 **2. MemberTwo** — 18,500 Nickel\n" +
        "🥉 **3. MemberThree** — 12,000 Nickel\n" +
        "4. MemberFour — 9,500 Nickel\n" +
        "5. MemberFive — 8,000 Nickel\n" +
        "6. MemberSix — 7,500 Nickel\n" +
        "7. MemberSeven — 6,000 Nickel\n" +
        "8. MemberEight — 5,500 Nickel\n" +
        "9. MemberNine — 4,000 Nickel\n" +
        "10. MemberTen — 3,500 Nickel",

      fields: [
        {
          name: "📅 Ranking Period",
          value: "Current Month (UTC)",
          inline: true
        },
        {
          name: "📄 Page",
          value: "1",
          inline: true
        }
      ],

      footer: "Quill & Ink • Leaderboards",

      errors: [
        {
          condition: "Used outside a server",
          response:
            "This command can only be used inside a server."
        },
        {
          condition: "Database service unavailable",
          response:
            "The leaderboard database service is currently unavailable."
        },
        {
          condition: "Invalid leaderboard category",
          response:
            "Please select a valid leaderboard category."
        },
        {
          condition: "Game category used without selecting a game",
          response:
            "Please select a game to view its leaderboard."
        },
        {
          condition: "Selected game has no recorded activity",
          response:
            "There are no recorded results for this game yet."
        },
        {
          condition: "No leaderboard records",
          response:
            "There are no leaderboard records available for this period."
        },
        {
          condition: "Member tries to use another user's pagination controls",
          response:
            "Only the person who opened this leaderboard can use these buttons."
        },
        {
          condition: "Pagination controls expired",
          response:
            "These leaderboard controls have expired. Please run the command again."
        },
        {
          condition: "Failed to retrieve leaderboard data",
          response:
            "Unable to load leaderboard data. Please try again later."
        },
        {
          condition: "Unexpected processing error",
          response:
            "Something went wrong while loading the leaderboard."
        }
      ]
    }
  },
  {
    name: "leveling",
    description:
      "Configure level-up announcements, their channels, message templates, embed appearance, and previews.",
    usage: "/leveling <subcommand>",
    category: "Leveling",
    details: [
      "**enable / disable:** Turn level-up announcements on or off.",
      "**channel action:<add|remove> channel:<channel>:** Add or remove a text or announcement channel used for level-up announcements.",
      "**channels:** List configured announcement channels.",
      "**message message:<text>:** Set the announcement description template, up to 4000 characters.",
      "**title title:<text>:** Set the embed title template, up to 256 characters.",
      "**image url:<URL>:** Set the announcement banner image URL, up to 2000 characters.",
      "**color color:<hex>:** Set the embed color using a six-digit hexadecimal value, such as #48D7FF.",
      "**footer footer:<text>:** Set the embed footer template, up to 2048 characters.",
      "**thumbnail enabled:<true|false>:** Toggle the user's avatar as the embed thumbnail.",
      "**timestamp enabled:<true|false>:** Toggle the embed timestamp.",
      "**preview:** Generate a preview using the current settings, the invoking member's details, and their next level.",
      "Supported placeholders are {user}, {userid}, {username}, {displayname}, {avatar}, {server}, {servericon}, {membercount}, and {level}.",
      "The default title is 🎉 Level Up!; the default message is {user} leveled up to **Level {level}**!; the default color is #48D7FF.",
      "The command declares Manage Server as its default required permission.",
      "The command reads and writes guild configuration and leveling channel records through the database service."
    ],
    example: {
      input:
        "/leveling message message:{user} reached Level {level}!",
      response:
        "✅ The level-up announcement message has been updated."
    },
    discordDemo: {
      color: 0x48d7ff,
      author: "Leveling Configuration",
      title: "🎉 Level Up!",
      description:
        "<@123456789012345678> leveled up to **Level 12**!",
      fields: [
        {
          name: "Template",
          value: "`{user} leveled up to **Level {level}**!`",
          inline: false
        },
        {
          name: "Available placeholders",
          value:
            "`{user}`, `{userid}`, `{username}`, `{displayname}`, `{avatar}`, `{server}`, `{servericon}`, `{membercount}`, `{level}`",
          inline: false
        }
      ],
      footer: "Example preview • actual appearance depends on your configuration",
      errors: [
        {
          condition: "Used outside a server",
          response:
            "❌ This command can only be used in a server."
        },
        {
          condition: "Database service unavailable",
          response:
            "❌ Database service is unavailable."
        },
        {
          condition: "An unsupported channel type is selected",
          response:
            "❌ Please select a text or announcement channel."
        },
        {
          condition: "An invalid color is supplied",
          response:
            "❌ Invalid color. Please use a six-digit hex color such as `#48D7FF`."
        },
        {
          condition: "A database configuration update fails",
          response:
            "❌ Failed to update the leveling configuration. Please try again later."
        },
        {
          condition: "Preview generation fails",
          response:
            "❌ Failed to generate the level-up announcement preview. Please try again later."
        }
      ]
    }
  },
  {
    name: "autorole",
    description: "Configure the automatic role system for new server members.",
    usage: "/autorole set role:<role> | /autorole disable | /autorole view",
    category: "Moderation",
    details: [
      "/autorole set role:<role> saves the role that new members should automatically receive.",
      "The @everyone role and managed or integration roles cannot be selected.",
      "The selected role must be below the bot's highest role in the server's role hierarchy.",
      "/autorole disable clears the configured automatic role so new members will no longer receive it.",
      "/autorole view displays whether Auto Role is disabled, enabled, or needs attention.",
      "The view command checks whether the configured role still exists and whether the bot can assign it.",
      "The command requires the Manage Server permission and can only be used inside a server.",
      "Configuration is stored in the server's guild configuration."
    ],
    example: {
      input: "/autorole set role:@Member",
      response: "New members will now automatically receive @Member. The configuration has been saved successfully."
    },
    discordDemo: {
      color: 0x57F287,
      author: "Quill & Ink • Server Management",
      title: "✦ Auto Role Configured",
      description: "New members will now automatically receive @Member.\n\nThe configuration has been saved successfully.",
      fields: [
        {
          name: "Auto Role",
          value: "@Member",
          inline: true
        },
        {
          name: "Status",
          value: "🟢 Enabled",
          inline: true
        }
      ],
      footer: "Configured by Moderator"
    }
  },
  {
    name: "ban",
    description: "Ban a member from the server and create a moderation case.",
    usage: "/ban user:<user> [reason:<reason>]",
    category: "Moderation",
    details: [
      "The user option is required. The reason is optional.",
      "If no reason is provided, the command uses 'No reason provided'. A blank reason also falls back to this default.",
      "You cannot ban yourself.",
      "The target must currently be a member of the server.",
      "The bot must be able to ban the target. Role hierarchy or other Discord restrictions may prevent the action.",
      "The command requires the Ban Members permission.",
      "After a successful ban, the command creates a moderation case containing the server, target user, moderator, action, and reason.",
      "The successful response displays the user's details, moderator, moderation case number, and reason.",
      "If Discord rejects the ban, the command reports the failure and does not create a moderation case.",
      "If the ban succeeds but moderation case creation fails, the command reports that the member was banned successfully and that the case could not be created.",
      "The command can only be used inside a server."
    ],
    example: {
      input: "/ban user:@Member reason:Repeated harassment",
      response: "@Member has been banned from the server. The confirmation includes the user, moderator, moderation case number, and reason."
    },
    discordDemo: {
      color: 0x57F287,
      author: "Quill & Ink • Moderation",
      title: "🔨 Member Banned",
      description: "@Member has been banned from the server.",
      fields: [
        {
          name: "User",
          value: "Member#0000 (`123456789012345678`)",
          inline: true
        },
        {
          name: "Moderator",
          value: "Moderator#0000",
          inline: true
        },
        {
          name: "Case",
          value: "`B-12`",
          inline: true
        },
        {
          name: "Reason",
          value: "Repeated harassment"
        }
      ],
      footer: "Quill & Ink • Moderation",
      errors: [
        {
          condition: "The command is used outside a server.",
          response: "❌ Server Only — This command can only be used in a server."
        },
        {
          condition: "The database service is unavailable.",
          response: "❌ Database Unavailable — The database service is currently unavailable. Please try again later."
        },
        {
          condition: "The moderator tries to ban themselves.",
          response: "⚠️ Invalid Target — You cannot ban yourself."
        },
        {
          condition: "The selected user is not currently a server member.",
          response: "⚠️ Member Not Found — The selected user is not currently a member of this server."
        },
        {
          condition: "The bot cannot ban the target because of role hierarchy or another Discord restriction.",
          response: "⚠️ Cannot Ban Member — The bot cannot ban the selected user."
        },
        {
          condition: "Discord rejects the ban action.",
          response: "❌ Ban Failed — The bot couldn't ban the selected user. Discord rejected the moderation action."
        },
        {
          condition: "The ban succeeds but moderation case creation fails.",
          response: "🔨 Member Banned — The member was banned successfully, but the moderation case could not be created."
        }
      ]
    }
  },
  {
    name: "case",
    description: "View a moderation case recorded in the current server.",
    usage: "/case number:<number>",
    category: "Moderation",
    details: [
      "The number option is required and must be at least 1.",
      "Looks up a moderation case using both the current server ID and the case number.",
      "Displays the case number, moderation action, affected user, moderator, reason, and creation date.",
      "The date field includes both the full timestamp and a relative time display.",
      "The response is visible only to the person who ran the command.",
      "Requires the Moderate Members permission and can only be used inside a server.",
      "A case created in another server cannot be retrieved through this command."
    ],
    example: {
      input: "/case number:12",
      response: "Displays Moderation Case #12 with its action, user, moderator, reason, and date."
    },
    discordDemo: {
      color: 0x5865F2,
      author: "Quill & Ink • Moderation",
      title: "📋 Moderation Case",
      description: "**Case #12**",
      fields: [
        {
          name: "Action",
          value: "`BAN`",
          inline: true
        },
        {
          name: "User",
          value: "@Member",
          inline: true
        },
        {
          name: "Moderator",
          value: "@Moderator",
          inline: true
        },
        {
          name: "Reason",
          value: "Repeated harassment"
        },
        {
          name: "Date",
          value: "October 17, 2026, 12:00 PM\nA moment ago"
        }
      ],
      footer: "Quill & Ink • Example Server",
      errors: [
        {
          condition: "The command is used outside a server.",
          response: "❌ Server Only — This command can only be used in a server."
        },
        {
          condition: "The database service is unavailable.",
          response: "❌ Database Unavailable — The database service is currently unavailable. Please try again later."
        },
        {
          condition: "The case number does not exist in the current server.",
          response: "❌ Case Not Found — No moderation case with the requested number exists in this server."
        },
        {
          condition: "The database lookup fails.",
          response: "❌ Case Lookup Failed — I couldn't retrieve that moderation case. Please try again later."
        }
      ]
    }
  },
  {
    name: "clearwarn",
    description: "Remove a specific warning from a member in the current server.",
    usage: "/clearwarn warning:<warning ID>",
    category: "Moderation",
    details: [
      "The warning option is required and accepts the warning ID as text.",
      "Leading and trailing whitespace are removed from the supplied warning ID.",
      "Looks up the warning using both its ID and the current server ID.",
      "If the warning exists, deletes it from the database.",
      "The success response identifies the affected member, warning ID, and original reason.",
      "Requires the Moderate Members permission and can only be used inside a server.",
      "This command removes the warning record; the source does not show any additional action against the member."
    ],
    example: {
      input: "/clearwarn warning:warn_abc123",
      response: "Warning warn_abc123 has been removed successfully. The confirmation includes the member and original reason."
    },
    discordDemo: {
      color: 0x57F287,
      author: "Quill & Ink • Moderation",
      title: "✅ Warning Removed",
      description: "Warning `warn_abc123` has been removed successfully.",
      fields: [
        {
          name: "Member",
          value: "@Member",
          inline: true
        },
        {
          name: "Warning ID",
          value: "`warn_abc123`",
          inline: true
        },
        {
          name: "Original Reason",
          value: "Repeated rule violations"
        }
      ],
      footer: "Removed by Moderator",
      errors: [
        {
          condition: "The command is used outside a server.",
          response: "❌ Server Only — This command can only be used in a server."
        },
        {
          condition: "The database service is unavailable.",
          response: "❌ Database Unavailable — The database service is currently unavailable. Please try again later."
        },
        {
          condition: "No warning with that ID exists in the current server.",
          response: "⚠️ Warning Not Found — No warning with the supplied ID exists in this server."
        },
        {
          condition: "The warning lookup fails.",
          response: "❌ Warning Lookup Failed — I couldn't retrieve that warning. Please try again later."
        },
        {
          condition: "Deleting the warning fails.",
          response: "❌ Removal Failed — I couldn't remove the warning. Please try again later."
        }
      ]
    }
  },
  {
    name: "kick",
    description: "Kick a member from the server and record a moderation case.",
    usage: "/kick user:<user> [reason:<reason>]",
    category: "Moderation",
    details: [
      "The user option is required. The reason is optional.",
      "If the reason is omitted or contains only whitespace, the command uses 'No reason provided'.",
      "You cannot kick yourself or the bot itself.",
      "The selected user must currently be a member of the server.",
      "The bot must be able to kick the target. Role hierarchy or other Discord restrictions may prevent the action.",
      "Requires the Kick Members permission and can only be used inside a server.",
      "The database service must be available before the kick is attempted.",
      "After a successful kick, the command creates a moderation case with action KICK, the target user, moderator, server, and reason.",
      "The success response includes the user, moderator, case number, and reason.",
      "If Discord rejects the kick, no moderation case is created.",
      "If the kick succeeds but case creation fails, the command reports the successful kick and warns that the case could not be recorded."
    ],
    example: {
      input: "/kick user:@Member reason:Repeated harassment",
      response: "@Member has been kicked from the server. The confirmation includes the user, moderator, moderation case number, and reason."
    },
    discordDemo: {
      color: 0x57F287,
      author: "Quill & Ink • Moderation",
      title: "👢 Member Kicked",
      description: "@Member has been kicked from the server.",
      fields: [
        {
          name: "User",
          value: "Member#0000 (`123456789012345678`)",
          inline: true
        },
        {
          name: "Moderator",
          value: "Moderator#0000",
          inline: true
        },
        {
          name: "Case",
          value: "`K-12`",
          inline: true
        },
        {
          name: "Reason",
          value: "Repeated harassment"
        }
      ],
      footer: "Quill & Ink • Moderation",
      errors: [
        {
          condition: "The command is used outside a server.",
          response: "❌ Server Only — This command can only be used in a server."
        },
        {
          condition: "The moderator attempts to kick themselves.",
          response: "⚠️ Invalid Target — You cannot kick yourself."
        },
        {
          condition: "The moderator attempts to kick the bot itself.",
          response: "⚠️ Invalid Target — I can't kick myself."
        },
        {
          condition: "The target is not currently a member of the server.",
          response: "⚠️ Member Not Found — The selected user is not currently a member of this server."
        },
        {
          condition: "The bot cannot kick the target because of role hierarchy or another Discord restriction.",
          response: "⚠️ Cannot Kick Member — I can't kick the selected user."
        },
        {
          condition: "The database service is unavailable.",
          response: "❌ Database Unavailable — The database service is currently unavailable. Please try again later."
        },
        {
          condition: "Discord rejects the kick action.",
          response: "❌ Kick Failed — I couldn't kick the selected user. Discord rejected the moderation action."
        },
        {
          condition: "The kick succeeds but moderation case creation fails.",
          response: "👢 Member Kicked — The member was kicked successfully, but the moderation case could not be created."
        }
      ]
    }
  },
  {
    name: "purge",
    description: "Bulk-delete messages from the current text channel and record a moderation case.",
    usage: "/purge amount:<1-100>",
    category: "Moderation",
    details: [
      "The amount option is required and must be between 1 and 100.",
      "The command must be used inside a server and in a text-based channel that supports bulk deletion.",
      "Uses Discord bulk deletion with the filter that skips messages older than 14 days.",
      "The success response reports the actual number of messages deleted, which may be lower than the requested amount.",
      "Requires the Manage Messages permission.",
      "The database service must be available before the purge is performed.",
      "After deletion, the command creates a moderation case with action PURGE, the executing moderator as both the case user and moderator, and a reason describing the number of deleted messages and channel.",
      "The success response includes the channel, actual deletion count, case number, and moderator.",
      "The success response is visible only to the person who ran the command.",
      "If deletion fails, the command reports the failure and does not create a moderation case.",
      "If deletion succeeds but case creation fails, the command still reports the deletion and warns that the case could not be recorded."
    ],
    example: {
      input: "/purge amount:25",
      response: "Successfully deleted the eligible messages from the current channel. The confirmation shows the actual count and moderation case number."
    },
    discordDemo: {
      color: 0x57F287,
      author: "Quill & Ink • Moderation",
      title: "🧹 Messages Purged",
      description: "Successfully deleted **23** message(s) from #general.",
      fields: [
        {
          name: "Channel",
          value: "#general",
          inline: true
        },
        {
          name: "Deleted",
          value: "23",
          inline: true
        },
        {
          name: "Case",
          value: "`P-13`",
          inline: true
        },
        {
          name: "Moderator",
          value: "Moderator#0000"
        }
      ],
      footer: "Quill & Ink • Moderation",
      errors: [
        {
          condition: "The command is used outside a server.",
          response: "❌ Server Only — This command can only be used in a server."
        },
        {
          condition: "The command is used in a non-text-based channel.",
          response: "⚠️ Unsupported Channel — This command can only be used in a text-based channel."
        },
        {
          condition: "The channel does not support bulk deletion.",
          response: "⚠️ Cannot Delete Messages — I can't bulk delete messages in this channel."
        },
        {
          condition: "The database service is unavailable.",
          response: "❌ Database Unavailable — The database service is currently unavailable. The purge was not performed."
        },
        {
          condition: "Discord rejects the bulk deletion request.",
          response: "❌ Purge Failed — I couldn't delete the messages. Please check my permissions and try again."
        },
        {
          condition: "Messages are deleted but moderation case creation fails.",
          response: "🧹 Messages Purged — The messages were deleted successfully, but the moderation case could not be recorded."
        }
      ]
    }
  },
  {
    name: "lock",
    description: "Lock the current text channel by denying @everyone permission to send messages.",
    usage: "/lock [reason:<reason>]",
    category: "Moderation",
    details: [
      "The reason is optional. If omitted or blank, the command uses 'Channel locked by moderator.'.",
      "Can only be used inside a server and in a standard Discord TextChannel.",
      "Requires the Manage Channels permission.",
      "The bot edits the @everyone permission overwrite to set SendMessages to false.",
      "The database service must be available before the channel is locked.",
      "After locking the channel, the command creates a moderation case with action LOCK. The case reason includes the channel ID and the supplied reason.",
      "The success response shows the channel, moderator, moderation case number, and reason.",
      "If the channel permission update fails, the command reports a lock failure.",
      "If the channel is locked but case creation fails, the command still reports that the channel was locked successfully."
    ],
    example: {
      input: "/lock reason:Scheduled maintenance",
      response: "The current channel has been locked. The confirmation includes the channel, moderator, case number, and reason."
    },
    discordDemo: {
      color: 0x57F287,
      author: "Quill & Ink • Moderation",
      title: "🔒 Channel Locked",
      description: "#general has been locked.",
      fields: [
        {
          name: "Channel",
          value: "#general",
          inline: true
        },
        {
          name: "Moderator",
          value: "Moderator#0000",
          inline: true
        },
        {
          name: "Case",
          value: "`L-14`",
          inline: true
        },
        {
          name: "Reason",
          value: "Scheduled maintenance"
        }
      ],
      footer: "Quill & Ink • Moderation",
      errors: [
        {
          condition: "The command is used outside a server.",
          response: "❌ Server Only — This command can only be used in a server."
        },
        {
          condition: "The current channel is not a standard TextChannel.",
          response: "⚠️ Unsupported Channel — This channel cannot be locked."
        },
        {
          condition: "The database service is unavailable.",
          response: "❌ Database Unavailable — The database service is currently unavailable. Please try again later."
        },
        {
          condition: "The bot cannot change the channel permissions.",
          response: "❌ Channel Lock Failed — I couldn't lock this channel. Please check my channel permissions."
        },
        {
          condition: "The channel was locked but moderation case creation failed.",
          response: "🔒 Channel Locked — The channel was locked successfully, but the moderation case could not be created."
        }
      ]
    }
  },
  {
    name: "setmodlog",
    description: "Configure the server's moderation log channel.",
    usage: "/setmodlog channel:<text channel>",
    category: "Moderation",
    details: [
      "The channel option is required and accepts a standard server text channel.",
      "The command verifies that the selected channel is a GuildText channel and a Discord TextChannel.",
      "Saves the selected channel ID to the server's guild configuration as moderationLogId.",
      "Requires the Manage Server permission and can only be used inside a server.",
      "The confirmation is visible only to the person who ran the command.",
      "If saving the configuration fails, the command reports a configuration error.",
      "This command configures moderationLogId. Other logging code may use a separate general logging channel, so this setting should not be assumed to control every type of event log."
    ],
    example: {
      input: "/setmodlog channel:#moderation-logs",
      response: "Moderation cases will now be logged in #moderation-logs."
    },
    discordDemo: {
      color: 0x57F287,
      author: "Quill & Ink • Server Management",
      title: "📋 Moderation Logs Configured",
      description: "Moderation cases will now be logged in #moderation-logs.",
      fields: [
        {
          name: "Log Channel",
          value: "#moderation-logs",
          inline: true
        }
      ],
      footer: "Configured by Moderator",
      errors: [
        {
          condition: "The command is used outside a server.",
          response: "❌ Server Only — This command can only be used in a server."
        },
        {
          condition: "The selected channel is not a standard server text channel.",
          response: "⚠️ Invalid Channel — Please select a normal text channel for moderation logs."
        },
        {
          condition: "The database service is unavailable.",
          response: "❌ Database Unavailable — The database service is currently unavailable. Please try again later."
        },
        {
          condition: "Saving the moderation log configuration fails.",
          response: "❌ Configuration Failed — I couldn't save the moderation log configuration. Please try again later."
        }
      ]
    }
  },
  {
    name: "slowmode",
    description: "Set or disable the message slowmode delay in the current text channel.",
    usage: "/slowmode seconds:<0-21600>",
    category: "Moderation",
    details: [
      "The seconds option is required and must be between 0 and 21600, equivalent to six hours.",
      "Can only be used inside a server and in a standard Discord TextChannel.",
      "Requires the Manage Channels permission.",
      "Setting seconds to 0 disables slowmode.",
      "If the requested delay already matches the current setting, the command reports that slowmode is unchanged.",
      "The command updates the channel's rate limit through Discord.",
      "The success response is posted in the channel and identifies whether slowmode was updated or disabled.",
      "If the update fails, the command reports an error and advises checking the bot's permissions.",
      "When the logging plugin is enabled and its general logging channel is configured, the command attempts to log the previous delay, new delay, and moderator.",
      "Slowmode logs use the general loggingChannelId, not moderationLogId.",
      "Logging failures do not reverse or invalidate a successful slowmode change.",
      "This command does not create a moderation case in the supplied implementation."
    ],
    example: {
      input: "/slowmode seconds:10",
      response: "Slowmode is now 10 second(s) in #general."
    },
    discordDemo: {
      color: 0x5865F2,
      author: "Quill & Ink • Moderation",
      title: "🐌 Slowmode Updated",
      description: "Slowmode is now **10 second(s)** in #general.",
      footer: "Changed by Moderator",
      errors: [
        {
          condition: "The command is used outside a server.",
          response: "❌ Server Only — This command can only be used in a server."
        },
        {
          condition: "The current channel is not a standard text channel.",
          response: "⚠️ Invalid Channel — This command can only be used in a standard text channel."
        },
        {
          condition: "The requested delay is already configured.",
          response: "ℹ️ Slowmode Unchanged — Slowmode is already set to the requested value."
        },
        {
          condition: "Discord rejects the slowmode update.",
          response: "❌ Slowmode Update Failed — I couldn't change slowmode. Please check my permissions and try again."
        }
      ]
    }
  },
  {
    name: "unlock",
    description: "Unlock the current channel by removing the @everyone SendMessages denial.",
    usage: "/unlock [reason:<reason>]",
    category: "Moderation",
    details: [
      "The reason is optional. If omitted or blank, the command uses 'Channel unlocked by moderator.'.",
      "The reason is truncated when necessary to keep the Discord audit-log reason within 512 characters.",
      "Can only be used inside a server and in a channel that supports permission overwrites.",
      "Requires the Manage Channels permission.",
      "The database service must be available before the channel is unlocked.",
      "The command edits the @everyone permission overwrite to set SendMessages to null, removing this explicit override rather than explicitly setting it to true.",
      "After unlocking the channel, the command creates a moderation case with action UNLOCK. The case reason includes the channel ID and reason.",
      "The success response includes the channel, moderator, case number, and reason.",
      "If changing the channel permissions fails, the command reports an unlock failure.",
      "If the channel is unlocked but case creation fails, the command reports the successful unlock and warns that the case was not recorded."
    ],
    example: {
      input: "/unlock reason:Maintenance completed",
      response: "The current channel has been successfully unlocked. The confirmation includes the channel, moderator, case number, and reason."
    },
    discordDemo: {
      color: 0x57F287,
      author: "Quill & Ink • Moderation",
      title: "🔓 Channel Unlocked",
      description: "This channel has been successfully unlocked.",
      fields: [
        {
          name: "Channel",
          value: "#general",
          inline: true
        },
        {
          name: "Moderator",
          value: "@Moderator",
          inline: true
        },
        {
          name: "Case",
          value: "`UL-15`",
          inline: true
        },
        {
          name: "Reason",
          value: "Maintenance completed"
        }
      ],
      footer: "Quill & Ink • Moderation",
      errors: [
        {
          condition: "The command is used outside a server.",
          response: "❌ Server Only — This command can only be used in a server."
        },
        {
          condition: "The current channel does not support permission overwrites.",
          response: "⚠️ Invalid Channel — This channel cannot be unlocked."
        },
        {
          condition: "The database service is unavailable.",
          response: "❌ Database Unavailable — The database service is currently unavailable, so the channel was not unlocked."
        },
        {
          condition: "The bot cannot change the channel permissions.",
          response: "❌ Unlock Failed — I couldn't unlock this channel. Check my permissions and channel configuration."
        },
        {
          condition: "The channel was unlocked but moderation case creation failed.",
          response: "⚠️ Channel Unlocked — The channel was successfully unlocked, but the moderation case could not be recorded."
        }
      ]
    }
  },
  {
    name: "lock",
    description: "Locks the current text channel by preventing @everyone from sending messages. Records a moderation case when possible.",
    usage: "/lock [reason]",
    category: "Moderation",
    details: [
      "Requires the Manage Channels permission.",
      "Can only be used in a server's standard text channel.",
      "Sets the @everyone role's Send Messages permission to false.",
      "The optional reason is used for the channel permission change and moderation case.",
      "If no reason is provided, the default is 'Channel locked by moderator.'.",
      "Creates a moderation case with the LOCK action and displays its case number with the L- prefix.",
      "If the channel is locked but case creation fails, the command reports that the lock succeeded and the case was not recorded.",
      "Requires the database service to be available before attempting to lock the channel."
    ],
    example: {
      input: "/lock reason:Temporary lockdown during an incident",
      response: "🔒 Channel Locked\nThis channel has been locked.\nChannel: #general\nModerator: ModeratorName\nCase: L-12\nReason: Temporary lockdown during an incident"
    },
    discordDemo: {
      color: 0x57F287,
      author: "Quill & Ink • Moderation",
      title: "🔒 Channel Locked",
      description: "#general has been locked.",
      fields: [
        {
          name: "Channel",
          value: "#general",
          inline: true
        },
        {
          name: "Moderator",
          value: "ModeratorName",
          inline: true
        },
        {
          name: "Case",
          value: "L-12",
          inline: true
        },
        {
          name: "Reason",
          value: "Temporary lockdown during an incident"
        }
      ],
      footer: "Quill & Ink • Moderation",
      errors: [
        {
          condition: "Used outside a server",
          response: "❌ Server Only — This command can only be used in a server."
        },
        {
          condition: "Current channel is not a standard text channel",
          response: "⚠️ Unsupported Channel — This channel cannot be locked."
        },
        {
          condition: "Database service is unavailable",
          response: "❌ Database Unavailable — The database service is currently unavailable. Please try again later."
        },
        {
          condition: "The channel permission update fails",
          response: "❌ Channel Lock Failed — I couldn't lock this channel. Please check my channel permissions."
        },
        {
          condition: "Channel locking succeeds but moderation case creation fails",
          response: "🔒 Channel Locked — The channel was locked successfully, but the moderation case could not be created."
        }
      ]
    }
  },
  {
    name: "setmodlog",
    description: "Configures the text channel where moderation cases are sent.",
    usage: "/setmodlog channel:<text-channel>",
    category: "Moderation",
    details: [
      "Requires the Manage Server permission.",
      "Can only be used in a server.",
      "Requires a normal server text channel; other channel types are rejected.",
      "Saves the selected channel ID to the server's moderationLogId configuration field.",
      "Creates the server configuration if one does not already exist.",
      "The confirmation is sent privately to the command user.",
      "This command configures the moderation-case destination, which is separate from the general logging channel used by automatic event logging."
    ],
    example: {
      input: "/setmodlog channel:#moderation-logs",
      response: "📋 Moderation Logs Configured\nModeration cases will now be logged in #moderation-logs.\nLog Channel: #moderation-logs"
    },
    discordDemo: {
      color: 0x57F287,
      author: "Quill & Ink",
      title: "📋 Moderation Logs Configured",
      description: "Moderation cases will now be logged in #moderation-logs.",
      fields: [
        {
          name: "Log Channel",
          value: "#moderation-logs",
          inline: true
        }
      ],
      footer: "Configured by ModeratorName",
      errors: [
        {
          condition: "Used outside a server",
          response: "❌ Server Only — This command can only be used in a server."
        },
        {
          condition: "The selected channel is not a normal text channel",
          response: "⚠️ Invalid Channel — Please select a normal text channel for moderation logs."
        },
        {
          condition: "Database service is unavailable",
          response: "❌ Database Unavailable — The database service is currently unavailable. Please try again later."
        },
        {
          condition: "Saving the configuration fails",
          response: "❌ Configuration Failed — I couldn't save the moderation log configuration. Please try again later."
        }
      ]
    }
  },
  {
    name: "slowmode",
    description: "Sets or disables the per-user slowmode delay in the current text channel.",
    usage: "/slowmode seconds:<0-21600>",
    category: "Moderation",
    details: [
      "Requires the Manage Channels permission.",
      "Can only be used in a server's standard text channel.",
      "The required seconds value must be between 0 and 21600, inclusive.",
      "A value of 0 disables slowmode; positive values set the delay in seconds.",
      "If the requested value is already active, the command responds that slowmode is unchanged without making another update.",
      "The change is applied through Discord's channel rate-limit setting.",
      "After a successful change, the command attempts to send a confirmation and separately log the change.",
      "If the Logging plugin is enabled and the general logging channel is configured and available, a log embed includes the previous value, new value, and moderator.",
      "Slowmode changes use the general loggingChannelId, not moderationLogId.",
      "Logging failures do not undo the slowmode change."
    ],
    example: {
      input: "/slowmode seconds:10",
      response: "🐌 Slowmode Updated\nSlowmode is now 10 second(s) in #general."
    },
    discordDemo: {
      color: 0x5865F2,
      author: "Quill & Ink • Moderation",
      title: "🐌 Slowmode Updated",
      description: "Slowmode is now 10 second(s) in #general.",
      footer: "Changed by ModeratorName",
      errors: [
        {
          condition: "Used outside a server",
          response: "❌ Server Only — This command can only be used in a server."
        },
        {
          condition: "Current channel is not a standard text channel",
          response: "⚠️ Invalid Channel — This command can only be used in a standard text channel."
        },
        {
          condition: "The requested value is already active",
          response: "ℹ️ Slowmode Unchanged — Slowmode is already set to 10 second(s)."
        },
        {
          condition: "Discord rejects the slowmode update",
          response: "❌ Slowmode Update Failed — I couldn't change slowmode. Please check my permissions and try again."
        }
      ]
    }
  },
  {
    name: "unlock",
    description: "Removes the @everyone Send Messages permission override from the current channel and records a moderation case when possible.",
    usage: "/unlock [reason]",
    category: "Moderation",
    details: [
      "Requires the Manage Channels permission.",
      "Can only be used in a server.",
      "Requires a channel that supports permission overwrites.",
      "Resets the @everyone Send Messages override to null; it does not explicitly set it to true.",
      "The optional reason is recorded with the channel ID in the moderation case and used as the Discord audit-log reason.",
      "If no reason is provided, the default is 'Channel unlocked by moderator.'.",
      "The audit-log reason is truncated when it exceeds 512 characters.",
      "Creates a moderation case with the UNLOCK action and displays its case number with the UL- prefix.",
      "Requires the database service to be available before changing the channel.",
      "If unlocking succeeds but case creation fails, the command reports the successful unlock separately from the failed case recording."
    ],
    example: {
      input: "/unlock reason:Incident resolved",
      response: "🔓 Channel Unlocked\nThis channel has been successfully unlocked.\nChannel: #general\nModerator: ModeratorName\nCase: UL-13\nReason: Incident resolved"
    },
    discordDemo: {
      color: 0x57F287,
      author: "Quill & Ink • Moderation",
      title: "🔓 Channel Unlocked",
      description: "This channel has been successfully unlocked.",
      fields: [
        {
          name: "Channel",
          value: "#general",
          inline: true
        },
        {
          name: "Moderator",
          value: "ModeratorName",
          inline: true
        },
        {
          name: "Case",
          value: "UL-13",
          inline: true
        },
        {
          name: "Reason",
          value: "Incident resolved"
        }
      ],
      footer: "Quill & Ink • Moderation",
      errors: [
        {
          condition: "Used outside a server",
          response: "❌ Server Only — This command can only be used in a server."
        },
        {
          condition: "Current channel does not support permission overwrites",
          response: "⚠️ Invalid Channel — This channel cannot be unlocked."
        },
        {
          condition: "Database service is unavailable",
          response: "❌ Database Unavailable — The database service is currently unavailable, so the channel was not unlocked."
        },
        {
          condition: "The permission update fails",
          response: "❌ Unlock Failed — I couldn't unlock this channel. Check my permissions and channel configuration."
        },
        {
          condition: "Unlock succeeds but moderation case creation fails",
          response: "⚠️ Channel Unlocked — The channel was successfully unlocked, but the moderation case could not be recorded."
        }
      ]
    }
  },
  {
    name: "timeout",
    description: "Applies a timeout to a server member for a specified duration.",
    usage: "/timeout user:<member> duration:<minutes> [reason]",
    category: "Moderation",
    details: [
      "Requires the Moderate Members permission.",
      "Can only be used in a server.",
      "The target must be a current server member.",
      "Duration is required and must be between 1 and 40320 minutes (up to 28 days).",
      "The optional reason defaults to 'No reason provided'.",
      "The audit-log reason is truncated when it exceeds 512 characters.",
      "You cannot timeout yourself or the bot.",
      "A moderator cannot timeout a member whose highest role is equal to or higher than theirs, unless the moderator is the server owner.",
      "The bot must be able to moderate the target member.",
      "Requires the database service to be available before applying the timeout.",
      "Creates a moderation case with the TIMEOUT action and displays its case number with the T- prefix.",
      "If the timeout succeeds but case creation fails, the command reports that the timeout was applied but the case was not recorded."
    ],
    example: {
      input: "/timeout user:@Member duration:30 reason:Repeated disruption",
      response: "⏱️ Member Timed Out\n@Member has been timed out successfully.\nUser: @Member\nDuration: 30 minute(s)\nModerator: @Moderator\nCase: T-14\nReason: Repeated disruption"
    },
    discordDemo: {
      color: 0x57F287,
      author: "Quill & Ink • Moderation",
      title: "⏱️ Member Timed Out",
      description: "@Member has been timed out successfully.",
      fields: [
        {
          name: "User",
          value: "@Member",
          inline: true
        },
        {
          name: "Duration",
          value: "30 minute(s)",
          inline: true
        },
        {
          name: "Moderator",
          value: "@Moderator",
          inline: true
        },
        {
          name: "Case",
          value: "T-14",
          inline: true
        },
        {
          name: "Reason",
          value: "Repeated disruption"
        }
      ],
      footer: "Quill & Ink • Moderation",
      errors: [
        {
          condition: "Used outside a server",
          response: "❌ Server Only — This command can only be used in a server."
        },
        {
          condition: "The user is not in the server",
          response: "⚠️ Member Not Found — That user is not in this server."
        },
        {
          condition: "The moderator targets themselves",
          response: "⚠️ Invalid Target — You can't timeout yourself."
        },
        {
          condition: "The bot is selected as the target",
          response: "⚠️ Invalid Target — I can't timeout myself."
        },
        {
          condition: "The moderator's server membership cannot be verified",
          response: "❌ Permission Check Failed — I couldn't verify your server permissions."
        },
        {
          condition: "The target's highest role is equal to or above the moderator's",
          response: "⚠️ Role Hierarchy — You can't timeout that member because their highest role is equal to or higher than yours."
        },
        {
          condition: "The bot cannot moderate the target",
          response: "⚠️ Cannot Timeout Member — I can't timeout that member. They may have a higher role than me."
        },
        {
          condition: "Database service is unavailable",
          response: "❌ Database Unavailable — The database service is currently unavailable, so the timeout was not applied."
        },
        {
          condition: "Discord rejects the timeout",
          response: "❌ Timeout Failed — I couldn't timeout that member. Please check my permissions and role hierarchy."
        },
        {
          condition: "Timeout succeeds but moderation case creation fails",
          response: "⚠️ Timeout Applied — Case Not Recorded — The member was successfully timed out, but the moderation case could not be recorded."
        }
      ]
    }
  },
  {
    name: "untimeout",
    description: "Removes an active timeout from a server member.",
    usage: "/untimeout user:<member> [reason]",
    category: "Moderation",
    details: [
      "Requires the Moderate Members permission.",
      "Can only be used in a server.",
      "The target must be a current server member with an active timeout.",
      "The optional reason defaults to 'No reason provided.'.",
      "The audit-log reason is truncated when it exceeds 512 characters.",
      "You cannot remove your own timeout with this command or target the bot.",
      "A moderator cannot modify a member whose highest role is equal to or higher than theirs, unless the moderator is the server owner.",
      "The bot must be able to moderate the target member.",
      "If the member has no active timeout, the command responds without changing anything.",
      "Requires the database service to be available before removing the timeout.",
      "Creates a moderation case with the UNTIMEOUT action and displays its case number with the UT- prefix.",
      "If timeout removal succeeds but case creation fails, the command reports the successful removal separately."
    ],
    example: {
      input: "/untimeout user:@Member reason:Appeal accepted",
      response: "🔓 Timeout Removed\nThe timeout has been successfully removed from @Member.\nUser: @Member\nModerator: @Moderator\nCase: UT-15\nReason: Appeal accepted"
    },
    discordDemo: {
      color: 0x57F287,
      author: "Quill & Ink • Moderation",
      title: "🔓 Timeout Removed",
      description: "The timeout has been successfully removed from @Member.",
      fields: [
        {
          name: "User",
          value: "@Member",
          inline: true
        },
        {
          name: "Moderator",
          value: "@Moderator",
          inline: true
        },
        {
          name: "Case",
          value: "UT-15",
          inline: true
        },
        {
          name: "Reason",
          value: "Appeal accepted"
        }
      ],
      footer: "Quill & Ink • Moderation",
      errors: [
        {
          condition: "Used outside a server",
          response: "❌ Server Only — This command can only be used in a server."
        },
        {
          condition: "The user is not in the server",
          response: "⚠️ Member Not Found — That user is not in this server."
        },
        {
          condition: "The moderator targets themselves",
          response: "⚠️ Invalid Target — You can't remove your own timeout using this command."
        },
        {
          condition: "The bot is selected as the target",
          response: "⚠️ Invalid Target — I can't remove my own timeout."
        },
        {
          condition: "The moderator's server membership cannot be verified",
          response: "❌ Permission Check Failed — I couldn't verify your server permissions."
        },
        {
          condition: "The target's highest role is equal to or above the moderator's",
          response: "⚠️ Role Hierarchy — You can't modify that member because their highest role is equal to or higher than yours."
        },
        {
          condition: "The bot cannot moderate the target",
          response: "⚠️ Cannot Modify Member — I can't modify that member. They may have a higher role than me."
        },
        {
          condition: "The target has no active timeout",
          response: "ℹ️ No Active Timeout — The selected member is not currently timed out."
        },
        {
          condition: "Database service is unavailable",
          response: "❌ Database Unavailable — The database service is currently unavailable, so the timeout was not removed."
        },
        {
          condition: "Discord rejects the timeout removal",
          response: "❌ Timeout Removal Failed — I couldn't remove the timeout. Check my permissions and role hierarchy."
        },
        {
          condition: "Timeout removal succeeds but case creation fails",
          response: "⚠️ Timeout Removed — Case Not Recorded — The member's timeout was successfully removed, but the moderation case could not be recorded."
        }
      ]
    }
  },
  {
    name: "warn",
    description: "Issues and saves a warning for a server member, then attempts to create a moderation case.",
    usage: "/warn user:<member> reason:<reason>",
    category: "Moderation",
    details: [
      "Requires the Moderate Members permission.",
      "Can only be used in a server.",
      "Both the target user and reason are required.",
      "The target must be a current server member.",
      "You cannot warn yourself or the bot.",
      "A moderator cannot warn a member whose highest role is equal to or higher than theirs, unless the moderator is the server owner.",
      "The reason is trimmed and truncated to 512 characters if necessary.",
      "Requires the database service to be available.",
      "The warning is saved in the database before the moderation case is created.",
      "Creates a moderation case with the WARN action and displays its case number with the W- prefix.",
      "The success response includes the warning ID and reason.",
      "If saving the warning fails, the command reports that no warning was applied.",
      "If the warning is saved but case creation fails, the command reports that the warning exists even though its moderation case was not recorded."
    ],
    example: {
      input: "/warn user:@Member reason:Repeated disruption",
      response: "⚠️ Member Warned\n@Member has been successfully warned.\nUser: @Member\nModerator: @Moderator\nCase: W-16\nWarning ID: warning-id\nReason: Repeated disruption"
    },
    discordDemo: {
      color: 0x57F287,
      author: "Quill & Ink • Moderation",
      title: "⚠️ Member Warned",
      description: "@Member has been successfully warned.",
      fields: [
        {
          name: "User",
          value: "@Member",
          inline: true
        },
        {
          name: "Moderator",
          value: "@Moderator",
          inline: true
        },
        {
          name: "Case",
          value: "W-16",
          inline: true
        },
        {
          name: "Warning ID",
          value: "warning-id",
          inline: true
        },
        {
          name: "Reason",
          value: "Repeated disruption"
        }
      ],
      footer: "Quill & Ink • Moderation",
      errors: [
        {
          condition: "Used outside a server",
          response: "❌ Server Only — This command can only be used in a server."
        },
        {
          condition: "The user is not in the server",
          response: "⚠️ Member Not Found — That user is not in this server."
        },
        {
          condition: "The moderator targets themselves",
          response: "⚠️ Invalid Target — You can't warn yourself."
        },
        {
          condition: "The bot is selected as the target",
          response: "⚠️ Invalid Target — I can't warn myself."
        },
        {
          condition: "The moderator's server membership cannot be verified",
          response: "❌ Permission Check Failed — I couldn't verify your server permissions."
        },
        {
          condition: "The target's highest role is equal to or above the moderator's",
          response: "⚠️ Role Hierarchy — You can't warn that member because their highest role is equal to or higher than yours."
        },
        {
          condition: "Database service is unavailable",
          response: "❌ Database Unavailable — The database service is currently unavailable, so the warning was not recorded."
        },
        {
          condition: "Saving the warning fails",
          response: "❌ Warning Failed — I couldn't save the warning to the database. No warning was applied."
        },
        {
          condition: "Warning is saved but moderation case creation fails",
          response: "⚠️ Warning Saved — Case Not Recorded — The member was successfully warned, but the moderation case could not be recorded."
        }
      ]
    }
  },


  {
    name: "premium-ticket",
    description: "Configure the Premium Ticket system, manage ticket categories, and authorize staff roles or individual members.",
    usage: [
      "/premium-ticket setup",
      "/premium-ticket panel-recover",
      "/premium-ticket category add name:<name> description:<description>",
      "/premium-ticket category remove name:<name>",
      "/premium-ticket category list",
      "/premium-ticket staff role-add role:<role>",
      "/premium-ticket staff role-remove role:<role>",
      "/premium-ticket staff role-list",
      "/premium-ticket staff member-add member:<member>",
      "/premium-ticket staff member-remove member:<member>",
      "/premium-ticket staff member-list"
    ].join("\n"),
    category: "Tickets",
    details: [
      "Requires the Manage Server permission by default and is marked as a premium-access command.",
      "All command responses are private to the command user.",
      "The setup subcommand creates a new Premium Ticket panel in the current channel. It cannot be used if an active panel already exists.",
      "The panel-recover subcommand recreates an existing active Premium Ticket panel in the current channel and updates its database channel and message references.",
      "Panel recovery preserves the existing panel record and its associated ticket categories and tickets.",
      "After updating the database, panel recovery attempts to delete the previous panel message. If deletion fails, the replacement panel remains active and the old message may need to be removed manually.",
      "Category add requires a name of up to 100 characters and a description of up to 500 characters.",
      "Category remove accepts the category name to remove.",
      "Category list displays configured categories with their descriptions. Missing descriptions are displayed as 'No description'.",
      "Staff role-add authorizes a server role to access Premium Tickets; role-remove removes that authorization.",
      "Staff role-list displays configured staff roles.",
      "Staff member-add authorizes an individual user; member-remove removes that authorization.",
      "Staff member-list displays configured individual staff members.",
      "The command delegates category, staff, and panel operations to PremiumTicketsService.",
      "If an operation fails, the command catches the error, logs it, and displays its error message. If the error is not an Error instance, it displays 'An unexpected error occurred.'"
    ],
    example: {
      input: "/premium-ticket panel-recover",
      response: "✅ Premium Ticket panel recovered in this channel. The previous panel message was removed."
    },
    discordDemo: {
      color: 0x57F287,
      author: "Quill & Ink • Premium Tickets",
      title: "Premium Ticket Management",
      description: "The Premium Ticket panel has been recovered and is now active in this channel.",
      footer: "Premium Ticket Management",
      errors: [
        {
          condition: "Used outside a server",
          response: "❌ This command can only be used in a server."
        },
        {
          condition: "The current channel is unavailable during setup or recovery",
          response: "❌ This command must be used in a channel."
        },
        {
          condition: "An active panel already exists during setup",
          response: "❌ This server already has an active Premium Ticket panel."
        },
        {
          condition: "No active panel exists during recovery",
          response: "❌ No active Premium Ticket panel was found to recover."
        },
        {
          condition: "Multiple active panels exist during recovery",
          response: "❌ Multiple active Premium Ticket panels were found. Please resolve the duplicate records before recovering the panel."
        },
        {
          condition: "The bot lacks the required permissions in the destination channel",
          response: "❌ The bot needs permission to view the channel, send messages, and embed links."
        },
        {
          condition: "The replacement panel is created but the previous message cannot be deleted",
          response: "⚠️ The Premium Ticket panel was recovered, but the previous panel message could not be removed. Please delete it manually."
        },
        {
          condition: "No categories have been configured",
          response: "📭 No Premium Ticket categories have been configured yet."
        },
        {
          condition: "No staff roles have been configured",
          response: "📭 No Premium Ticket staff roles have been configured."
        },
        {
          condition: "No individual staff members have been configured",
          response: "📭 No individual Premium Ticket staff members have been configured."
        },
        {
          condition: "A service operation fails",
          response: "❌ The command displays the error message returned by the failed operation, or 'An unexpected error occurred.' for a non-Error value."
        }
      ]
    }
  },

  {
    name: "setreactionrole",
    description: "Create an interactive dashboard to configure emoji-based server roles and publish the saved reaction role message.",
    usage: "/setreactionrole channel:<text-or-announcement-channel>",
    category: "Roles",
    details: [
      "Requires the Manage Roles permission. The command also explicitly checks the invoking member's Manage Roles permission.",
      "Can only be used inside a server.",
      "Requires the Reaction Roles plugin to be enabled for the server.",
      "Requires the database service and guild plugin service to be available.",
      "The selected destination must be a server text channel or announcement channel.",
      "The bot must have View Channel, Send Messages, Embed Links, and Add Reactions permissions in the destination channel, plus the server-level Manage Roles permission.",
      "Creates a configuration dashboard with Add Role, Remove Role, and Save buttons.",
      "Only the user who created the dashboard can interact with its configuration buttons.",
      "The dashboard configuration expires after 15 minutes if it is not saved or encounters a save error.",
      "Add Role opens a role selector. Role selection must be completed within 60 seconds.",
      "The @everyone role, managed or integration roles, and roles at or above the bot's highest role are rejected.",
      "After selecting a role, the dashboard creator must send a non-empty emoji value in the destination channel within 60 seconds.",
      "Emoji input is limited to 100 characters. The source performs a length check but does not otherwise fully validate that the input is a single valid emoji.",
      "The same emoji cannot be assigned to different roles in the pending configuration. An existing role's emoji can be updated.",
      "Remove Role lets the dashboard creator select and remove a configured role from the pending configuration.",
      "Save requires at least one configured role and revalidates role existence, managed status, and bot role hierarchy before writing.",
      "Saving calls ReactionRoleService.createReactionRole for each configured role and then replaces the dashboard with the final reaction role message.",
      "The final message instructs members to react to receive a role and remove their reaction to remove it.",
      "If saving fails, the command logs the error, replaces the dashboard with a failure notice when possible, and stops the collector.",
      "If configuration expires, the dashboard is replaced with an expiration notice."
    ],
    example: {
      input: "/setreactionrole channel:#get-roles",
      response: "✅ Reaction role dashboard created in #get-roles.\n\nThe dashboard lets you add roles, choose emojis, remove configured roles, and save the final reaction role message."
    },
    discordDemo: {
      color: 0x5865F2,
      author: "Quill & Ink • Reaction Roles",
      title: "🎭 Reaction Roles",
      description: "Configure the roles members can receive through reactions.\n\n📍 Channel: #get-roles\n👤 Configured by: @Moderator",
      fields: [
        {
          name: "Configured Roles • 2",
          value: "📚 → @Reader\n🎨 → @Artist"
        },
        {
          name: "How it works",
          value: "1. Click Add Role.\n2. Select a server role.\n3. Send the emoji for that role.\n4. Repeat for additional roles.\n5. Click Save when finished.\n\nMembers can react to receive the configured role."
        }
      ],
      footer: "Quill & Ink • Reaction Roles",
      errors: [
        {
          condition: "Used outside a server",
          response: "❌ This command can only be used inside a server."
        },
        {
          condition: "The invoking member lacks Manage Roles",
          response: "❌ You need the Manage Roles permission to configure reaction roles."
        },
        {
          condition: "Database service is unavailable",
          response: "❌ The database service is currently unavailable."
        },
        {
          condition: "Guild plugin service is unavailable",
          response: "❌ The guild plugin service is currently unavailable."
        },
        {
          condition: "Reaction Roles plugin is disabled",
          response: "❌ The Reaction Roles plugin is disabled for this server."
        },
        {
          condition: "The selected channel cannot be found",
          response: "❌ I couldn't find the selected channel."
        },
        {
          condition: "The bot lacks destination channel permissions",
          response: "❌ I don't have the required permissions in that channel. The command lists the missing permissions."
        },
        {
          condition: "The bot lacks Manage Roles",
          response: "❌ I need the Manage Roles permission to assign reaction roles."
        },
        {
          condition: "The bot cannot create the dashboard message",
          response: "❌ I couldn't create the reaction role dashboard. Please make sure I can View Channel, Send Messages, and Embed Links there."
        },
        {
          condition: "Another user attempts to configure the dashboard",
          response: "❌ Only the administrator who created this dashboard can configure it."
        },
        {
          condition: "The selected role is @everyone",
          response: "❌ The @everyone role cannot be used as a reaction role."
        },
        {
          condition: "The selected role is managed",
          response: "❌ Managed/integration roles cannot be assigned by Quill & Ink."
        },
        {
          condition: "The selected role is at or above the bot's highest role",
          response: "❌ I cannot manage that role. My highest role must be above it."
        },
        {
          condition: "The emoji value exceeds 100 characters",
          response: "❌ That emoji value is too long. Please send a single Unicode or Discord custom emoji."
        },
        {
          condition: "The emoji is already assigned to a different pending role",
          response: "❌ That emoji is already being used for another role."
        },
        {
          condition: "Save is clicked with no configured roles",
          response: "❌ Add at least one role before saving."
        },
        {
          condition: "A configured role is invalid during saving or a save operation fails",
          response: "⚠️ Reaction Roles could not be completely saved. Please check the bot console and verify my role/channel permissions."
        },
        {
          condition: "The configuration collector expires",
          response: "⏰ Reaction role configuration expired. Run /setreactionrole again to create a new dashboard."
        }
      ]
    }
  },

  {
    name: "ticket",
    description: "Professional support ticket system for Quill & Ink.",
    usage:
      "/ticket set channel" +
      "\n" +
      "/ticket basic manage",
    category: "Tickets",
    details: [
      "Can only be used inside a server.",
      "Requires the Tickets plugin to be enabled for the server.",
      "Both configuration commands require Manage Server permission.",

      "The set channel subcommand configures the Basic Ticket panel in a selected server text channel.",
      "Only one enabled Basic Ticket panel can be configured per server.",
      "The panel displays a Create Ticket button that members can use to open private support threads.",
      "Basic Ticket panels are stored separately from Premium Ticket panels using the BASIC tier.",

      "The basic manage subcommand opens an ephemeral staff management dashboard.",
      "The dashboard displays the currently configured Basic Ticket staff role and individual staff member.",
      "Only one staff role and one individual staff member can be configured per server.",
      "Administrators can add or remove the configured staff role using the role selector.",
      "Administrators can add or remove the configured individual staff member using the user selector.",
      "A second staff role or individual staff member cannot be added while one is already configured.",
      "The configured staff role and individual member are stored separately from Premium Ticket staff configuration.",

      "When a member clicks Create Ticket, the bot creates a private thread under the configured Basic Ticket panel channel.",
      "The ticket creator is added to the private thread.",
      "Members belonging to the configured staff role are added individually to the private thread.",
      "The configured individual staff member is also added to the private thread.",
      "Staff members are deduplicated before being added.",
      "The thread name uses ticket- followed by a sanitized, lowercase username, limited to 20 characters. If sanitization produces an empty value, the last six characters of the user's ID are used.",
      "Each ticket is stored in the database with its guild ID, thread ID, creator ID, and a null category ID.",
      "Basic Tickets use the shared Ticket database model but are distinguished from Premium Tickets by their null category ID.",
      "A user cannot create another Basic Ticket while they already have an open Basic Ticket in the same server.",
      "The ticket thread receives a support embed welcoming the creator and asking them to describe their issue.",
      "The ticket welcome message includes a Close Ticket button.",
      "If ticket initialization fails, the bot attempts to remove the partially created database record and delete the thread.",

      "The Close Ticket button can only close an existing open Basic Ticket.",
      "The ticket creator or a member configured as Basic Ticket staff can close the ticket.",
      "Configured staff authorization checks both the individual staff member and membership in the configured staff role.",
      "Premium Ticket staff configuration does not grant Basic Ticket staff authorization.",
      "Closing a ticket posts a closure notice, locks and archives the private thread, and records the closing member and closure time in the database.",
      "Closed Basic Tickets remain stored in the database with CLOSED status.",

      "Basic Tickets use private threads rather than creating separate text channels.",
      "The bot needs the appropriate channel and thread permissions to create, manage, and send messages in ticket threads.",
      "Ticket creation and closure do not create moderation cases."
    ],
    example: {
      input: "/ticket set channel",
      response: "✅ Basic Ticket panel created successfully in #support."
    },

    discordDemo: {
      color: 0x5865F2,
      author: "Quill & Ink • Support",
      title: "Support Tickets",
      description:
        "Need assistance? Click the button below to create a private support ticket.\n\n" +
        "[ Create Ticket ]",
      footer: "Basic Tickets",
      errors: [
        {
          condition: "Used outside a server",
          response: "This command can only be used inside a server."
        },
        {
          condition: "Tickets plugin is disabled",
          response: "The Tickets plugin is disabled for this server."
        },
        {
          condition: "Member lacks Manage Server permission",
          response: "You need Manage Server permission to configure Basic Tickets."
        },
        {
          condition: "A Basic Ticket panel already exists",
          response: "A Basic Ticket panel is already configured in this server."
        },
        {
          condition: "The selected channel is unavailable or lacks required permissions",
          response: "The panel could not be created. Check the selected channel and bot permissions."
        },
        {
          condition: "No Basic Ticket panel is configured",
          response: "The Basic Ticket panel has not been configured."
        },
        {
          condition: "The member already has an open Basic Ticket",
          response: "You already have an open Basic Ticket."
        },
        {
          condition: "The ticket creator is no longer a server member",
          response: "You must be a server member to create a ticket."
        },
        {
          condition: "The ticket is no longer open or does not exist",
          response: "This Basic Ticket is no longer open or does not exist."
        },
        {
          condition: "The member is neither the ticket creator nor configured Basic Ticket staff",
          response: "Only the ticket creator or configured Basic Ticket staff can close this ticket."
        }
      ]
    },
  },
  {
    name: "rob",
    description: "Attempt to rob another member by starting a private, timed robbery session with a game challenge.",
    usage: "/rob member:<member>",
    category: "Economy & Games",
    details: [
      "Requires a server; cannot be used in DMs.",
      "The target must be another non-bot member of the current server.",
      "You cannot rob yourself or a bot.",
      "You cannot start another robbery while you already have an active robbery.",
      "The robbery system must be available for the command to proceed.",
      "Creates a robbery session with a 10-minute duration and a private text channel for the robbery.",
      "The robbery channel denies View Channel to @everyone and grants access to the initiating robber and the bot. The provided source does not add an explicit permission overwrite for the target.",
      "The initial challenge depends on the current robbery game. Supported challenges in this command include Lock Combination, Guess the Colour, Binary Decryption, Guess the Character, and Police Escape.",
      "Lock Combination displays available clues and provides an Enter Combination button. The message warns that only one attempt is allowed.",
      "Guess the Colour displays a hexadecimal colour value and provides a Guess Colour button. The full hexadecimal value is revealed after the remaining reveal delay, normally 10 seconds.",
      "Binary Decryption displays a binary sequence and provides a Decrypt Binary button. The message warns that only one attempt is allowed.",
      "Guess the Character displays three clues, an optional category, and a Guess Character button. The message warns that only one attempt is allowed.",
      "Police Escape displays a maze image with directional controls, the maze level, hidden bomb count, and instructions about movement and trivia questions.",
      "When the notification service is available, the command notifies the target about the robbery.",
      "On success, the command privately replies with the target and a link to the robbery room.",
      "If robbery setup fails, the command attempts to delete the created channel and cancel the session."
    ],
    example: {
      input: "/rob member:@Example",
      response: "🚨 Robbery started!\n\n🎯 Target: @Example\n🔐 Robbery room: #robbery-..."
    },
    discordDemo: {
      color: 0xD8AD55,
      author: "Quill & Ink",
      title: "🚨 Robbery started!",
      description: "🎯 Target: @Example\n🔐 Robbery room: #robbery-session",
      footer: "Private command response",
      errors: [
        {
          condition: "Used outside a server",
          response: "❌ This command can only be used in a server."
        },
        {
          condition: "The selected member is the command user",
          response: "❌ You cannot rob yourself."
        },
        {
          condition: "The selected member is a bot",
          response: "❌ You cannot rob a bot."
        },
        {
          condition: "The selected user is not a member of this server",
          response: "❌ That member is not in this server."
        },
        {
          condition: "The robbery manager is unavailable",
          response: "❌ The robbery system is currently unavailable."
        },
        {
          condition: "The command user already has an active robbery",
          response: "❌ You already have an active robbery."
        },
        {
          condition: "Robbery setup fails",
          response: "❌ The robbery could not be started. Please try again later."
        }
      ]
    }
  },
  {
    name: "pressure",
    description: "Create a public, persistent Pressure multiplayer game table in the current channel.",
    usage: "/pressure",
    category: "Games",
    details: [
      "Can only be used inside a server.",
      "Restricted to server administrators, with both a slash-command permission restriction and a runtime permission check.",
      "Requires a channel ID so the public table can be created in the current channel.",
      "Creates an empty table. The command user does not automatically join, no host is created, and no match starts automatically.",
      "Players join using the JOIN TABLE button.",
      "The initial table shows zero occupied seats, a buy-in range of 100–10,000 Nickel, and a prompt to join.",
      "The table advertises a four-player game built around High Pressure or Super Pressure hands, managing Nickel, and passing cards clockwise.",
      "The initial table includes JOIN TABLE, CASH OUT, and HOW TO PLAY buttons. CASH OUT starts disabled.",
      "The table is represented by a persistent public message, and its message ID is stored in the session.",
      "The command refuses to create another table when an active persistent table already exists in the same guild and channel.",
      "PressureService manages authoritative table state, PressureTableRenderer creates the table visual, and an optional lifecycle callback lets PressurePlugin apply dedicated channel permissions after the message is created.",
      "If rendering, message creation, or the lifecycle callback fails, the command attempts to remove the temporary session. If the public message was created but the lifecycle callback fails, it also attempts to delete that message."
    ],
    example: {
      input: "/pressure",
      response: "🎴 PRESSURE\n\nFour players. One table. Every decision increases the pressure.\n\nBuild a High Pressure or Super Pressure hand while managing your Nickel and passing cards clockwise.\n\n🎴 Seats: 0 / 4\n💰 Buy-in: 100–10,000 Nickel\n\nThe table is ready.\nSelect JOIN TABLE to enter the game."
    },
    discordDemo: {
      color: 0xD8AD55,
      author: "Quill & Ink",
      title: "🎴 PRESSURE",
      description: "Four players. One table. Every decision increases the pressure.\n\nBuild a High Pressure or Super Pressure hand while managing your Nickel and passing cards clockwise.\n\n🎴 Seats: 0 / 4\n💰 Buy-in: 100–10,000 Nickel\n\nThe table is ready.\nSelect JOIN TABLE to enter the game.",
      fields: [
        {
          name: "Available Controls",
          value: "🎴 JOIN TABLE\n💰 CASH OUT (initially disabled)\n❔ HOW TO PLAY"
        }
      ],
      footer: "Pressure • Quill & Ink",
      errors: [
        {
          condition: "Used outside a server",
          response: "🎴 Pressure can only be created inside a server."
        },
        {
          condition: "The user is not a server administrator",
          response: "🔒 Pressure tables can only be created by server administrators."
        },
        {
          condition: "The current channel cannot be identified",
          response: "🎴 Pressure could not determine the current game channel."
        },
        {
          condition: "A table already exists in the current channel",
          response: "🎴 Pressure already has a table in this channel.\n\nThe existing table must be removed before creating another one."
        }
      ]
    }
  },
  {
    name: "pressure remove",
    description:
      "Remove the Pressure table from the current channel and restore the channel's previous permissions.",
    usage: "/pressure remove",
    category: "Games & Administration",
    details: [
      "Removes the Pressure table from the current channel.",
      "Restores the channel permissions that were in place before the table was created.",
    ],
  },
  {
    name: "tcg",
    description: "Create a persistent Quill & Ink Trading Card Game table in the current text channel.",
    usage: "/tcg",
    category: "Games",
    details: [
      "Can only be used inside a server and in a standard text channel.",
      "Creates a TCG table for the current guild and channel.",
      "A table already exists in the same channel if the service reports TABLE_ALREADY_EXISTS; the command then refuses to create a duplicate.",
      "The initial lobby contains Join, Leave, Start, and How to Play buttons.",
      "Leave and Start are initially disabled. Join and How to Play are enabled.",
      "The table buttons include the table ID in their custom IDs so interactions can identify the corresponding table.",
      "The command stores the Discord message ID against the table after the initial reply succeeds.",
      "An optional lifecycle callback allows the plugin to perform additional table-creation work after the message ID is stored.",
      "If table creation or the lifecycle callback fails, the command attempts to cancel and delete the temporary table state.",
      "If the interaction has already been replied to or deferred when an error occurs, the command attempts to replace the reply with a table-creation failure message."
    ],
    example: {
      input: "/tcg",
      response: "A persistent TCG lobby is created in the current text channel with Join, Leave, Start, and How to Play buttons."
    },
    discordDemo: {
      color: 0x5865F2,
      author: "Quill & Ink",
      title: "TCG Lobby",
      description: "The persistent Quill & Ink TCG table is ready.",
      fields: [
        {
          name: "Available Controls",
          value: "🟢 Join\n⚪ Leave (initially disabled)\n🔵 Start (initially disabled)\n❔ How to Play"
        }
      ],
      footer: "Quill & Ink TCG",
      errors: [
        {
          condition: "Used outside a server",
          response: "❌ TCG commands can only be used in a server."
        },
        {
          condition: "Used outside a standard text channel",
          response: "❌ TCG commands can only be used in a text channel."
        },
        {
          condition: "A TCG table already exists in this channel",
          response: "❌ A TCG table already exists in this channel."
        },
        {
          condition: "Table creation or its lifecycle callback fails",
          response: "❌ The TCG table could not be created. Any temporary table state was rolled back."
        }
      ]
    }
  },
  {
    name: "tcg-remove",
    description: "Request removal of the TCG table in the current text channel and restoration of the channel's normal permissions.",
    usage: "/tcg-remove",
    category: "Games & Administration",
    details: [
      "Can only be used inside a server and in a standard text channel.",
      "Requires Manage Channels permission.",
      "Requests cleanup for the TCG table belonging to the current guild and channel.",
      "If no table exists in the current channel, the command reports that there is no TCG table to remove.",
      "If cleanup is accepted, the command confirms that removal has started, the active match has been stopped, the channel will be cleaned up, and normal permissions will be restored.",
      "The command explicitly states that removal will not create a replacement TCG table.",
      "The actual cleanup is delegated to the supplied removal callback.",
      "If cleanup is already running for the channel, the command reports that condition instead of starting another cleanup.",
      "The command replies ephemerally with its status or error message."
    ],
    example: {
      input: "/tcg-remove",
      response: "🧹 TCG removal started. The active match has been stopped, the channel will be cleaned up, and its normal permissions will be restored. No new TCG table will be created."
    },
    discordDemo: {
      color: 0x5865F2,
      author: "Quill & Ink",
      title: "🧹 TCG removal started",
      description: "The active match has been stopped, the channel will be cleaned up, and its normal permissions will be restored.\n\nNo new TCG table will be created.",
      footer: "Private command response",
      errors: [
        {
          condition: "Used outside a server",
          response: "❌ TCG commands can only be used in a server."
        },
        {
          condition: "Used outside a standard text channel",
          response: "❌ TCG commands can only be used in a text channel."
        },
        {
          condition: "The user lacks Manage Channels permission",
          response: "❌ You need Manage Channels permission to remove the TCG table."
        },
        {
          condition: "No TCG table exists in the current channel",
          response: "❌ No TCG table exists in this channel."
        },
        {
          condition: "Cleanup is already running",
          response: "❌ TCG cleanup is already running for this channel."
        },
        {
          condition: "Removal fails",
          response: "❌ The TCG table could not be removed."
        }
      ]
    }
  },

  {
    name: "store",
    description: "Set up and recover the persistent server Store, manage categories and items, and configure staff authorized to manage Store purchases.",
    usage: "/store setup | /store recover | /store edit action:<action> | /store staff <subcommand>",
    category: "Economy & Store",
    details: [
      "Requires a server and an available database service.",
      "The setup and recover subcommands require Manage Server permission and a server text channel.",
      "Use /store setup to create the persistent Store panel. A server can have only one configured Store panel through this command.",
      "A newly created Store panel welcomes members and explains that they can browse categories and spend Nickel on available items.",
      "After setup, use /store edit to add categories and items.",
      "Use /store recover to recreate a missing Store panel without resetting Store data. An existing Store configuration is required.",
      "Store recovery preserves categories, items, prices, stock, staff configuration, purchases, and inventory.",
      "The edit subcommand requires authorization through configured Store staff or administrator status. The Store must already be configured.",
      "Available edit actions are category-add, category-remove, item-add, item-edit, and item-remove.",
      "Adding a category requires a non-empty name. An optional image URL may be provided.",
      "Removing a category hides it from the Store and also hides its active items. Existing purchase and inventory records remain preserved.",
      "Adding an item requires item-code, name, description, price, type, and category-id. An optional image URL may be supplied.",
      "Item prices must be whole numbers greater than zero and are denominated in Nickel.",
      "Native items require an initial stock amount. External items must not have a stock value because they use external fulfillment.",
      "Stock must be a whole number of zero or greater and cannot exceed 2,147,483,647.",
      "Item codes identify items and must be unique within the server. The service enforces item and category validation.",
      "Use item-edit with an existing item-code and at least one field to change. Supported fields include name, description, price, stock, type, category-id, and image-url.",
      "External items cannot be assigned Store stock. The Store service enforces the final stock rules when item types change.",
      "Removing an item makes it unavailable in the Store while preserving existing purchase and inventory records.",
      "Category and item changes refresh the persistent Store panel.",
      "The staff subcommand group requires Manage Server permission.",
      "Use /store staff role-add to authorize a role to manage Store purchases, and role-remove to revoke that role's authorization.",
      "Use /store staff role-list to display configured Store staff roles.",
      "Use /store staff member-add to authorize an individual user, and member-remove to revoke that user's authorization.",
      "Use /store staff member-list to display configured individual Store staff members.",
      "Use /store edit action:category-remove without category-id to display active categories and their IDs.",
      "Setup and recovery create a new panel message in the current text channel. Recovery updates the existing Store configuration to use the recreated panel."
    ],
    example: {
      input: "/store edit action:item-add item-code:VIP name:VIP Pass description:Unlock VIP perks price:500 type:NATIVE category-id:<category-id> stock:10",
      response: "✅ Item added.\n\nVIP Pass is now available in the Store.\n\nCode: VIP\nPrice: 500 Nickel\nType: NATIVE\nStock: 10"
    },
    discordDemo: {
      color: 0xD8AD55,
      author: "Quill & Ink",
      title: "🛒 Quill Store",
      description: "Welcome to the server Store.\n\nBrowse the available categories and items below and spend your Nickel on the things your server has to offer.",
      fields: [
        {
          name: "🛍️ Browse the Store",
          value: "Explore available categories and items, then spend Nickel on the things your server offers.",
          inline: false
        },
        {
          name: "⚙️ Store Management",
          value: "`/store setup`\n`/store recover`\n`/store edit`",
          inline: true
        },
        {
          name: "🛡️ Staff Management",
          value: "`/store staff role-add`\n`/store staff member-add`\n`/store staff role-list`\n`/store staff member-list`",
          inline: true
        }
      ],
      footer: "Quill & Ink • Store",
      errors: [
        {
          condition: "Used outside a server",
          response: "❌ This command can only be used in a server."
        },
        {
          condition: "The database service is unavailable",
          response: "❌ Database service is unavailable."
        },
        {
          condition: "Setup or recovery is attempted without Manage Server permission",
          response: "❌ You need Manage Server to set up or recover the Store."
        },
        {
          condition: "The current channel is not a server text channel",
          response: "❌ The Store panel must be created in a server text channel."
        },
        {
          condition: "A Store is already configured during setup",
          response: "❌ This server already has a Store panel in the configured channel."
        },
        {
          condition: "Recovery is attempted before Store setup",
          response: "❌ This server does not have a Store configured. Use `/store setup` first."
        },
        {
          condition: "The user is not authorized to manage the Store",
          response: "❌ You are not authorized to manage this Store."
        },
        {
          condition: "The Store is not configured when editing",
          response: "❌ This server does not have a Store yet. Use `/store setup` first."
        },
        {
          condition: "A category is added without a name",
          response: "❌ Category name required.\n\nProvide the category name using the `name` option."
        },
        {
          condition: "An item is added without all required details",
          response: "❌ Item details incomplete.\n\nAdd an item with: `item-code`, `name`, `description`, `price`, `type`, and `category-id`."
        },
        {
          condition: "The item price is not a whole number or is zero or negative",
          response: "❌ The item price must be a whole number of Nickel greater than zero."
        },
        {
          condition: "Stock is not a whole number of zero or greater",
          response: "❌ Stock must be a whole number of 0 or greater."
        },
        {
          condition: "Stock exceeds the maximum supported value",
          response: "❌ Stock cannot exceed 2,147,483,647."
        },
        {
          condition: "A Native item is added without stock",
          response: "❌ Native items require an initial stock amount."
        },
        {
          condition: "Stock is provided for an External item",
          response: "❌ External items do not use Store stock. Remove the `stock` option."
        },
        {
          condition: "An item is edited without an item code",
          response: "❌ Item code required.\n\nUse the item's current `item-code` to identify which item should be edited."
        },
        {
          condition: "An item edit provides no fields to change",
          response: "❌ Provide at least one field to change."
        },
        {
          condition: "A staff management action is attempted without Manage Server permission",
          response: "❌ You need Manage Server to manage Store staff."
        }
      ]
    }
  },

  {
    name: "dice",
    description: "Wager Nickel on predicting the total of two six-sided dice. Choose an exact total or a range and win a probability-based payout if the result matches.",
    usage: "/dice direction:<exact|between> target:<2-12> wager:<20-500> [target2:<2-12>]",
    category: "Economy & Games",
    details: [
      "Can only be played in a server.",
      "Choose `exact` to predict one total or `between` to predict an inclusive range.",
      "The target must be between 2 and 12.",
      "The wager must be between 20 and 500 Nickel.",
      "For an exact prediction, provide `target` and do not provide `target2`.",
      "For a range prediction, provide `target` as the lower bound and `target2` as the upper bound. The upper bound must be greater than or equal to the lower bound.",
      "The game rolls two six-sided dice and adds their values.",
      "Only one active Dice game is allowed per player in the same server.",
      "The wager is withdrawn before the dice are rolled. The game also records the qualifying wager for the player.",
      "The payout multiplier is based on the number of winning combinations out of 36 possible two-dice combinations. The inverse-probability multiplier is capped at 10×, then halved and rounded down to two decimal places.",
      "A winning prediction receives the calculated total return. A losing prediction receives zero return.",
      "The result embed displays the prediction, dice values and total, wager, multiplier, total return, and net profit.",
      "A winning result shows the calculated multiplier. A losing result displays a dash for the multiplier.",
      "If an error occurs after the wager is collected, the command does not automatically refund the wager because settlement may already have succeeded. The player is instructed to contact a moderator before retrying.",
      "The game resolves immediately through the slash command and does not use gameplay buttons or modal interactions."
    ],
    example: {
      input: "/dice direction:exact target:7 wager:100",
      response: "🎲 Dice\n\nYour prediction was correct.\n\nPrediction: Exact: 7\nDice result: 3 + 4 = 7\nWager: 100 Nickel\nMultiplier: 3.00×\nTotal return: 300 Nickel\nNet profit: 200 Nickel"
    },
    discordDemo: {
      color: 0x35B7A4,
      author: "Quill & Ink • Games",
      title: "🎲 Dice",
      description: "Your prediction was correct.",
      fields: [
        {
          name: "Prediction",
          value: "Exact: **7**",
          inline: true
        },
        {
          name: "Dice result",
          value: "3 + 4 = **7**",
          inline: true
        },
        {
          name: "Wager",
          value: "100 Nickel",
          inline: true
        },
        {
          name: "Multiplier",
          value: "3.00×",
          inline: true
        },
        {
          name: "Total return",
          value: "300 Nickel",
          inline: true
        },
        {
          name: "Net profit",
          value: "200 Nickel",
          inline: true
        }
      ],
      footer: "Quill & Ink • Games",
      errors: [
        {
          condition: "Used outside a server",
          response: "Dice can only be played in a server."
        },
        {
          condition: "The wager is outside the allowed range",
          response: "Your wager must be between 20 and 500 Nickel."
        },
        {
          condition: "target2 is supplied for an exact prediction",
          response: "The `target2` option is only used with `between`."
        },
        {
          condition: "A between prediction is missing target2",
          response: "Choose `target2` as the upper end of your range."
        },
        {
          condition: "target2 is lower than target",
          response: "`target2` must be greater than or equal to `target`."
        },
        {
          condition: "An invalid prediction direction is supplied",
          response: "Choose either `exact` or `between`."
        },
        {
          condition: "The player already has an active Dice game in this server",
          response: "You already have an active Dice game."
        },
        {
          condition: "The game fails before collecting the wager",
          response: "The game couldn't start. Your wager was not collected."
        },
        {
          condition: "The game fails after collecting the wager",
          response: "The game encountered a problem after collecting your wager. Please contact a moderator before retrying."
        }
      ]
    }
  },
  {
    name: "oddoreven",
    description: "Challenge another human player to a two-person Odd or Even game. Both players wager Nickel, choose opposite sides, and privately lock in a number from 1 to 5.",
    usage: "/oddoreven player:<player> wager:<20-500>",
    category: "Economy & Games",
    aliases: [],
    details: [
      "Can only be played in a server.",
      "Choose another human player. You cannot challenge yourself or a bot.",
      "Each player wagers the same amount, between 20 and 500 Nickel. The total pot is twice the individual wager.",
      "The challenge is posted publicly with buttons for choosing Odd or Even.",
      "The two players must choose opposite sides. Once both sides are selected, each player can privately choose a number from 1 to 5.",
      "Each player can select a side only once and lock in a number only once.",
      "Number choices are private while the opponent is choosing.",
      "The two numbers are added together. An even total wins for the player who chose Even; an odd total wins for the player who chose Odd.",
      "The winning player receives the entire pot through the game's settlement service.",
      "Wagers are not collected until both players have locked in their numbers.",
      "When both numbers are locked in, the game withdraws both wagers and records qualifying wagers for both players before settling the result.",
      "The challenge expires after five minutes. If it expires before settlement, no Nickel is collected.",
      "The game has a maximum of 500 active sessions.",
      "The result message shows both players' selected sides and numbers, the sum and parity, the pot, and whether settlement completed or had already been processed.",
      "If settlement fails, the game removes the controls and displays a warning asking the players to contact a server moderator before retrying."
    ],
    example: {
      input: "/oddoreven player:@Example wager:100",
      response: "🎲 Odd or Even Challenge\n\nYou challenged Example!\n\nWager per player: 100 Nickel\nTotal pot: 200 Nickel\n\nBoth players must choose opposite sides, then privately lock in a number from 1 to 5.\nThe numbers are added together. The matching side wins the entire pot.\n\n⏳ This challenge expires in 5 minutes. No wager is taken before both numbers are locked in."
    },
    discordDemo: {
      color: 0x39C5BB,
      author: "Quill & Ink • Games",
      title: "🎲 Odd or Even Challenge",
      description: "**You** challenged **Example**!\n\n**Wager per player:** 100 Nickel\n**Total pot:** 200 Nickel\n\nBoth players must choose opposite sides, then privately lock in a number from **1 to 5**.\nThe numbers are added together. The matching side wins the entire pot.\n\n⏳ This challenge expires in **5 minutes**. No wager is taken before both numbers are locked in.",
      fields: [
        {
          name: "Choose a side",
          value: "🔵 Odd\n🟢 Even",
          inline: true
        },
        {
          name: "Choose a number",
          value: "1 · 2 · 3 · 4 · 5\n\nYour number remains private until the result.",
          inline: true
        },
        {
          name: "Example result",
          value: "You chose 3 and your opponent chose 4.\nTotal: 3 + 4 = **7 (ODD)**\nThe player who chose Odd wins the 200 Nickel pot.",
          inline: false
        }
      ],
      footer: "Choose your side below. Your number will remain private until the result.",
      errors: [
        {
          condition: "Used outside a server",
          response: "Odd or Even can only be played in a server."
        },
        {
          condition: "The wager is outside the allowed range",
          response: "Your wager must be between 20 and 500 Nickel."
        },
        {
          condition: "The opponent is a bot or the command user",
          response: "Choose another human player."
        },
        {
          condition: "The maximum number of active sessions has been reached",
          response: "Too many games are active right now. Try again shortly."
        },
        {
          condition: "A game control is invalid",
          response: "This game control is invalid."
        },
        {
          condition: "The challenge has expired or already finished",
          response: "This Odd or Even game has expired or already finished."
        },
        {
          condition: "The challenge expires before the player finishes",
          response: "This challenge has expired. No wager was collected."
        },
        {
          condition: "The control is used in a different server",
          response: "This game belongs to a different server."
        },
        {
          condition: "Someone other than the two challenged players uses a control",
          response: "Only the two challenged players can use these controls."
        },
        {
          condition: "The player attempts to choose a side after side selection closes",
          response: "Side selection is already closed."
        },
        {
          condition: "The player tries to choose a side more than once",
          response: "You've already chosen your side."
        },
        {
          condition: "Both players attempt to choose the same side",
          response: "Your opponent chose ODD or EVEN. You must choose the opposite side."
        },
        {
          condition: "An invalid side is selected",
          response: "Invalid side selection."
        },
        {
          condition: "The player attempts to choose a number before choosing a side or after locking in a number",
          response: "You cannot choose a number at this stage, or you've already locked yours in."
        },
        {
          condition: "The selected number is outside 1 to 5",
          response: "Choose a number from 1 to 5."
        },
        {
          condition: "An unknown game action is received",
          response: "Unknown game action."
        },
        {
          condition: "Automatic settlement fails",
          response: "⚠️ The game could not be settled automatically. Please contact a server moderator before retrying."
        }
      ]
    }
  },

  {
    name: "rps",
    description: "Play Rock, Paper, Scissors for Nickel against another player or the bank.",
    usage: "/rps wager:<50-1000> mode:<pvp|pvb> choice:<rock|paper|scissors> [player:<player>]",
    category: "Economy & Games",
    details: [
      "Can only be played in a server.",
      "Choose a wager between 50 and 1,000 Nickel.",
      "Choose Player vs Player (pvp) or Player vs Bank (pvb), then select Rock, Paper, or Scissors.",
      "For Player vs Player, the player option is required. You cannot challenge yourself or a bot.",
      "A PvP challenge displays the challenger's chosen move and asks the challenged player to select their move using buttons.",
      "Only the challenged player can use the PvP move buttons.",
      "PvP challenges expire after 60 seconds. If a challenge expires before the opponent chooses, no wager is collected.",
      "PvP wagers are collected from both players only after the challenged player chooses a move.",
      "In PvP, the winner receives the pot, which is twice the individual wager. A draw returns both wagers through the settlement service.",
      "For Player vs Bank, the bank randomly chooses Rock, Paper, or Scissors after the player's wager is withdrawn.",
      "Against the bank, a win returns 2× the wager in total, a draw returns the original wager, and a loss returns zero.",
      "Qualifying wagers are recorded for players when the game proceeds to settlement.",
      "The result shows the moves, wager, outcome, and settlement status.",
      "If settlement fails, the game displays a warning and asks the player to contact a server moderator before retrying.",
      "The game supports up to 500 active PvP challenges."
    ],
    example: {
      input: "/rps wager:100 mode:pvb choice:rock",
      response: "🎮 Rock, Paper, Scissors — vs Bank\n\nYour move: 🪨 Rock\nBank's move: ✂️ Scissors\nWager: 100 Nickel\n\n🎉 You won! Your total return is 2× your wager.\n\nSettlement: Completed"
    },
    discordDemo: {
      color: 0x39C5BB,
      author: "Quill & Ink • Games",
      title: "🎮 Rock, Paper, Scissors — vs Bank",
      description: "🎉 You won! Your total return is 2× your wager.",
      fields: [
        {
          name: "Your move",
          value: "🪨 Rock",
          inline: true
        },
        {
          name: "Bank's move",
          value: "✂️ Scissors",
          inline: true
        },
        {
          name: "Wager",
          value: "100 Nickel",
          inline: true
        },
        {
          name: "Result",
          value: "🎉 You won! Your total return is 2× your wager.",
          inline: false
        },
        {
          name: "Settlement",
          value: "Completed",
          inline: true
        }
      ],
      footer: "Choose your move before the bank reveals its own.",
      errors: [
        {
          condition: "Used outside a server",
          response: "RPS can only be played in a server."
        },
        {
          condition: "The move is invalid",
          response: "Choose Rock, Paper, or Scissors."
        },
        {
          condition: "The wager is outside the allowed range",
          response: "Your wager must be between 50 and 1000 Nickel."
        },
        {
          condition: "An invalid game mode is supplied",
          response: "Choose either Player vs Player or Player vs Bank."
        },
        {
          condition: "PvP is selected without specifying a player",
          response: "Please tag a player when choosing Player vs Player."
        },
        {
          condition: "The challenged player is a bot or the command user",
          response: "Choose another human player for your challenge."
        },
        {
          condition: "The active PvP session limit is reached",
          response: "Too many RPS games are active right now. Try again shortly."
        },
        {
          condition: "A move button is invalid or expired",
          response: "That RPS control is invalid or expired. Start a new game."
        },
        {
          condition: "The game has expired or finished",
          response: "This RPS game has expired or already finished."
        },
        {
          condition: "A player other than the challenged player uses a PvP move button",
          response: "These move buttons are reserved for the challenged player."
        },
        {
          condition: "A move button is used in another server",
          response: "This game belongs to a different server."
        },
        {
          condition: "PvP settlement fails",
          response: "⚠️ The match could not be completed automatically. Please contact a server moderator before retrying."
        },
        {
          condition: "Player vs Bank execution or settlement fails",
          response: "⚠️ The game could not be completed automatically. Please contact a server moderator before retrying."
        }
      ]
    }
  },

  {
    name: "slots",
    description: "Spin the Quill & Ink slot machine by wagering Nickel on a single-player game with symbol combinations and calculated payouts.",
    usage: "/slots wager:<20-500>",
    category: "Economy & Games",
    details: [
      "Can only be played in a server.",
      "The wager must be between 20 and 500 Nickel.",
      "Only one active Slots game is allowed per player in the same server.",
      "The wager is withdrawn before the slot result is generated.",
      "The game records the player's qualifying wager.",
      "Slot outcomes, winning combinations, multipliers, and payouts are calculated by SlotService.",
      "The result shows the wager, winning symbol and count when applicable, multiplier, total return, and net profit.",
      "A winning combination has a positive payout. If there is no winning combination, the result shows No match and a dash for the multiplier.",
      "The game attempts to render the reels as an image attachment. If image rendering or delivery fails, it attempts to display a text-only result instead.",
      "If the result has already been settled but cannot be delivered, the command advises checking the balance before retrying.",
      "If a failure occurs after collecting the wager but before settlement is confirmed, a moderator may need to verify settlement status. The player is advised not to retry until it has been checked.",
      "The game resolves immediately from the slash command and does not use gameplay buttons."
    ],
    example: {
      input: "/slots wager:100",
      response: "🎰 Quill & Ink • Slots\n\nA winning combination!\n\nWager: 100 Nickel\nCombination: [Winning symbol] × 3\nMultiplier: 2.00×\nTotal return: 200 Nickel\nNet profit: 100 Nickel\n\nReels: [symbol] │ [symbol] │ [symbol]"
    },
    discordDemo: {
      color: 0x35B7A4,
      author: "Quill & Ink • Games",
      title: "🎰 Quill & Ink • Slots",
      description: "A winning combination!",
      fields: [
        {
          name: "Wager",
          value: "100 Nickel",
          inline: true
        },
        {
          name: "Combination",
          value: "Winning symbol × 3",
          inline: true
        },
        {
          name: "Multiplier",
          value: "2.00×",
          inline: true
        },
        {
          name: "Total return",
          value: "200 Nickel",
          inline: true
        },
        {
          name: "Net profit",
          value: "100 Nickel",
          inline: true
        },
        {
          name: "Reels",
          value: "🎲 │ 🎲 │ 🎲",
          inline: false
        }
      ],
      footer: "Quill & Ink • Games",
      errors: [
        {
          condition: "Used outside a server",
          response: "Slots can only be played in a server."
        },
        {
          condition: "The wager is outside the allowed range",
          response: "Your wager must be between 20 and 500 Nickel."
        },
        {
          condition: "The player already has an active Slots game in this server",
          response: "You already have an active Slots game."
        },
        {
          condition: "The game fails before collecting the wager",
          response: "Slots couldn't start. Your wager was not collected."
        },
        {
          condition: "The game fails after collecting the wager but before settlement is confirmed",
          response: "Slots encountered a problem after collecting your wager. The settlement status may need to be checked by a moderator. Please do not retry until it has been verified."
        },
        {
          condition: "Settlement succeeds but the result cannot be delivered",
          response: "Your Slots game was settled, but the result could not be delivered. Please check your balance before retrying."
        }
      ]
    }
  },
  {
    name: "logging",
    description: "Configure and inspect server logging settings.",
    usage: "/logging set channel:<channel> | /logging view | /logging disable",
    category: "Moderation & Administration",
    details: [
      "Requires the Manage Server permission by default.",
      "/logging set saves a standard text channel as the logging destination and enables voice logging.",
      "/logging view displays whether logging is enabled and the current settings for member joins, member leaves, message deletions, message edits, voice events, and moderation.",
      "/logging disable clears the configured logging channel and disables voice logging.",
      "The command requires the database service. Configuration changes are saved through the guild configuration database record.",
      "Command responses are ephemeral, so only the person running the command sees them.",
      "If no configuration exists yet, /logging view reports that logging has not been configured."
    ],
    example: {
      input: "/logging set channel:#server-logs",
      response: "📋 Logging Configured\n\nServer logging has been configured successfully.\n\nLog destination: #server-logs\n\nLog Channel: #server-logs\nVoice Logging: 🟢 Enabled"
    },
    discordDemo: {
      color: 0x57F287,
      author: "Quill & Ink",
      title: "📋 Logging Configured",
      description: "Server logging has been configured successfully.\n\n**Log destination:** #server-logs",
      fields: [
        {
          name: "Log Channel",
          value: "#server-logs",
          inline: true
        },
        {
          name: "Voice Logging",
          value: "🟢 Enabled",
          inline: true
        }
      ],
      footer: "Configured by ServerAdmin",
      errors: [
        {
          condition: "Used outside a server",
          response: "❌ This command can only be used in a server."
        },
        {
          condition: "Database service is unavailable",
          response: "❌ The database service is currently unavailable."
        },
        {
          condition: "The selected channel is not a standard text channel",
          response: "❌ Please select a standard text channel."
        },
        {
          condition: "Saving the logging configuration fails",
          response: "❌ I couldn't save the logging configuration. Please try again."
        },
        {
          condition: "No logging configuration exists when viewing settings",
          response: "ℹ️ Logging has not been configured for this server yet."
        },
        {
          condition: "Loading the logging configuration fails",
          response: "❌ I couldn't load the logging configuration."
        },
        {
          condition: "Disabling logging fails",
          response: "❌ I couldn't disable server logging. Please try again."
        }
      ]
    }
  },
  {
    name: "plugin",
    description: "Manage Quill & Ink plugins and control which plugins are enabled for your server.",
    usage: "/plugin list | /plugin enable plugin:<plugin-id> | /plugin disable plugin:<plugin-id>",
    category: "Moderation & Administration",
    details: [
      "Requires the Manage Server permission by default.",
      "/plugin list displays registered plugins, their IDs, versions, and whether each is enabled for the current server. The list shows five plugins per page and provides Previous and Next buttons.",
      "The plugin list pagination buttons can be used by the person who invoked the command. The collector expires after two minutes.",
      "/plugin enable plugin:<plugin-id> enables a registered plugin for the server. If it is already enabled, the command reports that no change was needed.",
      "/plugin disable plugin:<plugin-id> disables a registered plugin for the server. If it is already disabled, the command reports that no change was needed.",
      "Plugin IDs are trimmed and converted to lowercase before lookup.",
      "Enabling and disabling use the guild plugin manager, and the command checks the resulting status before reporting success.",
      "The command requires both the plugin manager and guild plugin manager services.",
      "Command responses are ephemeral for the list operation and most validation or failure responses. Successful enable and disable responses are public.",
      "The plugin list only shows currently registered plugins. A plugin ID that does not match a loaded plugin is rejected without changing anything."
    ],
    example: {
      input: "/plugin enable plugin:automod",
      response: "✦ Plugin Activated\n\nAutoMod is now active for this server.\n\nPlugin: automod\nVersion: v1.0.0\nStatus: 🟢 Enabled"
    },
    discordDemo: {
      color: 0x57F287,
      author: "Quill & Ink • Plugin Manager",
      title: "✦ Plugin Activated",
      description: "AutoMod is now active for this server.\n\nThe plugin is ready to provide its features.",
      fields: [
        {
          name: "Plugin",
          value: "automod",
          inline: true
        },
        {
          name: "Version",
          value: "v1.0.0",
          inline: true
        },
        {
          name: "Status",
          value: "🟢 Enabled",
          inline: true
        }
      ],
      footer: "Quill & Ink • Server Configuration",
      errors: [
        {
          condition: "Used outside a server",
          response: "The Plugin Manager can only be used inside a server."
        },
        {
          condition: "Plugin management services are unavailable",
          response: "The plugin management system is currently unavailable. Please try again shortly. If the problem persists, check the bot logs."
        },
        {
          condition: "The plugin registry is empty",
          response: "No plugins available. There are currently no loaded plugins to manage."
        },
        {
          condition: "The supplied plugin ID is empty after trimming",
          response: "✦ Invalid Plugin\n\nPlease provide a valid plugin ID."
        },
        {
          condition: "The requested plugin ID does not match a loaded plugin",
          response: "✦ Plugin Not Found\n\nNo loaded plugin matches the supplied ID. Use /plugin list to browse the plugins currently available to this server.\n\nNo changes were made."
        },
        {
          condition: "The plugin is already enabled",
          response: "✦ Already Active\n\nThe plugin is already enabled for this server. No changes were necessary."
        },
        {
          condition: "The plugin is already disabled",
          response: "✦ Already Inactive\n\nThe plugin is already disabled for this server. No changes were necessary."
        },
        {
          condition: "Plugin activation fails or enabled status is not confirmed",
          response: "✦ Activation Failed\n\nI couldn't enable the plugin. No successful activation was confirmed."
        },
        {
          condition: "Plugin deactivation fails or disabled status is not confirmed",
          response: "✦ Deactivation Failed\n\nI couldn't disable the plugin. No successful deactivation was confirmed."
        },
        {
          condition: "The plugin list cannot be retrieved",
          response: "✦ Plugin Library Error\n\nI couldn't retrieve the plugin library right now. Please try again shortly. If the issue continues, check the bot logs."
        }
      ]
    }
  },
  {
    name: "setup",
    description: "Open the Quill & Ink server administration console to access plugin management, command information, Premium features, and the setup guide.",
    usage: "/setup",
    category: "Moderation & Administration",
    details: [
      "Requires the Manage Server permission by default.",
      "Opens an administration embed displaying the current server name and information about Quill & Ink configuration.",
      "The Plugins button uses the setup_plugins custom ID, the Commands button uses setup_commands, and the Premium button uses setup_premium.",
      "The Close Console button uses the setup_close custom ID.",
      "When QUILL_SETUP_FORM_URL is configured, a Guide & Setup link button is included. Otherwise, the embed indicates that the official setup guide is unavailable and the link button is omitted.",
      "The command displays navigation buttons, but their actual actions are handled elsewhere and are not defined in this command file.",
      "The command can only be used inside a server."
    ],
    example: {
      input: "/setup",
      response: "The Quill & Ink Console\n\nA refined command centre for your server.\n\nConfigure your installation, manage its features, and unlock the full Quill & Ink experience from one place.\n\n✦ SERVER: Your Server\n✦ ACCESS: Server Management\n✦ PREMIUM: Elevated features available\n\nTHE COLLECTION\nManage installed plugins, review available commands, configure your server, and explore Premium features designed to extend Quill & Ink."
    },
    discordDemo: {
      color: 0xD4AF37,
      author: "QUILL & INK · ADMINISTRATION",
      title: "The Quill & Ink Console",
      description: "A refined command centre for your server.\n\nConfigure your installation, manage its features, and unlock the full Quill & Ink experience from one place.",
      fields: [
        {
          name: "✦ SERVER",
          value: "Your Server\nAdministration & Configuration",
          inline: true
        },
        {
          name: "✦ ACCESS",
          value: "Server Management",
          inline: true
        },
        {
          name: "✦ PREMIUM",
          value: "Elevated features available",
          inline: true
        },
        {
          name: "THE COLLECTION",
          value: "Manage installed plugins, review available commands, configure your server, and explore Premium features designed to extend Quill & Ink."
        },
        {
          name: "DOCUMENTATION",
          value: "The official setup guide contains detailed information about Quill & Ink, recommended configuration, and available features."
        }
      ],
      footer: "Quill & Ink · Server Administration",
      errors: [
        {
          condition: "Used outside a server",
          response: "This command can only be used in a server."
        }
      ]
    }
  },
  {
    name: "welcome",
    description: "Configure welcome channels, customize welcome messages, manage welcome DMs, preview messages, and inspect current welcome settings.",
    usage: "/welcome set channel:<channel> | /welcome message text:<text> | /welcome preview | /welcome dm state:<on|off> | /welcome dmmessage text:<text> | /welcome view | /welcome disable",
    category: "Moderation & Administration",
    details: [
      "Requires the Manage Server permission by default.",
      "/welcome set channel:<channel> configures a standard text channel for welcome messages.",
      "/welcome message text:<text> saves the welcome message used for channel greetings and displays a preview.",
      "/welcome preview displays the configured welcome message with placeholders replaced using the command invoker and current server information.",
      "/welcome dm state:<on|off> enables or disables welcome direct messages for new members.",
      "/welcome dmmessage text:<text> saves the welcome DM message and displays a preview.",
      "/welcome view displays the configured welcome channel, DM status, channel message, and DM message.",
      "/welcome disable clears the welcome channel and disables welcome DMs. The command does not clear the saved message templates.",
      "Supported placeholders are {user}, {username}, {server}, and {memberCount}. They are replaced with a mention of the command invoker, their username, the server name, and the current server member count, respectively.",
      "Unknown placeholders are rejected and the response lists the supported placeholders.",
      "Message text must contain between 1 and 2000 characters according to the slash-command option. The command trims the submitted text before saving it.",
      "The command requires the database service and saves settings in the server's guild configuration.",
      "Responses are ephemeral. The command defers its response before checking the server and database."
    ],
    example: {
      input: "/welcome message text:Welcome {user} to {server}! You are member {memberCount}.",
      response: "✏️ Welcome Message Updated\n\nYour welcome message has been saved.\n\nPreview\nWelcome @ExampleUser to Your Server! You are member 125."
    },
    discordDemo: {
      color: 0x5865F2,
      author: "Quill & Ink",
      title: "👋 Welcome Message Preview",
      description: "Welcome @ExampleUser to Your Server! You are member 125.",
      footer: "This is how the configured message will appear.",
      errors: [
        {
          condition: "Used outside a server",
          response: "❌ This command can only be used in a server."
        },
        {
          condition: "Database service is unavailable",
          response: "❌ The database service is unavailable."
        },
        {
          condition: "A non-standard text channel is selected for /welcome set",
          response: "❌ Please select a normal text channel."
        },
        {
          condition: "The message contains unsupported placeholders",
          response: "❌ Unknown placeholder(s): {unknown}. Supported placeholders: {user}, {username}, {server}, {memberCount}"
        },
        {
          condition: "Preview is requested before a welcome message is configured",
          response: "ℹ️ No welcome message has been configured yet.\n\nUse /welcome message to create one."
        },
        {
          condition: "No welcome configuration exists when viewing settings",
          response: "The welcome system has not been configured yet."
        },
        {
          condition: "An unrecognized welcome subcommand reaches the fallback",
          response: "❌ Unknown welcome subcommand."
        },
        {
          condition: "An unexpected error occurs while processing the command",
          response: "❌ Something went wrong while updating the welcome system."
        }
      ]
    }
  },
  {
    name: "profile",
    description: "View a server-scoped profile with level, XP, rank, streak, highest role, join date, wallet balance, and profile image.",
    usage: "/profile [user:<user>]",
    category: "Utility & Information",
    details: [
      "If no user is specified, the command displays the invoker's profile. Otherwise, it displays the selected user's profile.",
      "Profiles are scoped to the current server. The command creates a default profile record if one does not exist, initialized with level 1, XP 0, total XP 0, and streak 0.",
      "The displayed profile includes server name, username, avatar, level, current XP, next-level XP, total XP, server rank, membership join date, highest role, daily streak, and wallet balance.",
      "The next-level XP value is calculated as the current level squared multiplied by 100.",
      "Server rank is calculated by counting profiles in the same server with more total XP and adding one.",
      "If the selected user is not a current server member or cannot be fetched, the join date displays as Not a current member and the role displays as Member.",
      "If no economy account exists, the wallet balance defaults to zero and the daily streak defaults to zero.",
      "The profile is rendered as a PNG image and sent as profile.png.",
      "When viewing their own profile, the invoker receives Claim Daily and View Card buttons. These controls are not included when viewing another user's profile.",
      "The command requires the database service and a working ProfileRenderer.",
      "The command can only be used inside a server."
    ],
    example: {
      input: "/profile",
      response: "A generated profile.png image showing your server profile, level, XP progress, rank, streak, highest role, join date, and wallet balance.\n\nButtons: 🎁 Claim Daily · 💳 View Card"
    },
    discordDemo: {
      color: 0x5865F2,
      author: "Quill & Ink • Profile",
      title: "Your Server Profile",
      description: "A generated profile card displays your avatar and server-specific progress.",
      fields: [
        {
          name: "Level",
          value: "12",
          inline: true
        },
        {
          name: "Rank",
          value: "#4",
          inline: true
        },
        {
          name: "Current XP",
          value: "850",
          inline: true
        },
        {
          name: "Total XP",
          value: "8,450",
          inline: true
        },
        {
          name: "Daily Streak",
          value: "5",
          inline: true
        },
        {
          name: "Wallet",
          value: "2,500 Nickel",
          inline: true
        }
      ],
      footer: "Illustrative profile preview; actual values come from the server database.",
      errors: [
        {
          condition: "Used outside a server",
          response: "❌ This command can only be used in a server."
        },
        {
          condition: "Database service is unavailable",
          response: "❌ The database service is currently unavailable."
        },
        {
          condition: "Profile rendering or another profile operation fails",
          response: "❌ I couldn't generate that profile right now. Please try again later."
        }
      ]
    }
  },
  {
    name: "profile-role",
    description: "Set, remove, or view a user's permanent custom role displayed on their profile.",
    usage: "/profile-role set user:<user> role:<role> | /profile-role remove user:<user> | /profile-role view user:<user>",
    category: "Utility & Information",
    details: [
      "Requires the Manage Server permission by default.",
      "/profile-role set saves the selected Discord role as the user's custom profile role for the current server.",
      "/profile-role remove removes the user's configured custom profile role. Their profile then uses their earned role.",
      "/profile-role view retrieves the user's configured profile role and displays its name if the Discord role still exists.",
      "The role configuration is scoped to the current server and user.",
      "If no custom role is configured, the command reports that the user does not have one.",
      "If the configured Discord role no longer exists in the server's role cache, the command warns that the saved role cannot be found.",
      "The command requires the database service and uses ProfileRoleStore to manage profile-role data.",
      "The command can only be used inside a server."
    ],
    example: {
      input: "/profile-role set user:@ExampleUser role:@Author",
      response: "✅ @ExampleUser will now display Author on their profile."
    },
    discordDemo: {
      color: 0x57F287,
      author: "Quill & Ink",
      title: "Profile Role Updated",
      description: "@ExampleUser will now display Author on their profile.",
      fields: [
        {
          name: "User",
          value: "@ExampleUser",
          inline: true
        },
        {
          name: "Custom Profile Role",
          value: "Author",
          inline: true
        }
      ],
      footer: "Profile role configuration saved.",
      errors: [
        {
          condition: "Used outside a server",
          response: "❌ This command can only be used in a server."
        },
        {
          condition: "Database service is unavailable",
          response: "❌ The database service is currently unavailable."
        },
        {
          condition: "Removing a role when the user has no custom profile role",
          response: "❌ @ExampleUser does not have a custom profile role."
        },
        {
          condition: "Viewing a user without a configured custom profile role",
          response: "ℹ️ @ExampleUser does not have a custom profile role."
        },
        {
          condition: "The saved Discord role no longer exists",
          response: "⚠️ @ExampleUser has a configured profile role, but that Discord role no longer exists."
        },
        {
          condition: "An error occurs while managing the profile role",
          response: "❌ I couldn't update the profile role right now. Please try again."
        }
      ]
    }
  },
  {
    name: "globalleaderboard",
    description:
      "View the global economy leaderboard and compare the wealth of servers using Quill & Ink.",
    usage: "/globalleaderboard",
    category: "Economy",
    aliases: [],

    details: [
      "Displays a global leaderboard comparing server economies.",
      "Unlike /leaderboard, this command ranks servers rather than individual members.",
      "The leaderboard displays server names as normal text in the embed.",
      "Each server entry displays its Nickel balance and economy allocation information.",
      "The Quill Bank balance is included in the global economy overview.",
      "Total wealth is calculated using the displayed economy balances and allocations.",
      "Servers are ranked according to their total recorded wealth.",
      "The leaderboard displays up to 8 servers per page.",
      "Previous and Next buttons allow navigation between pages.",
      "The leaderboard is displayed as a Discord embed.",
      "The command uses global economy data rather than restricting results to the current server.",
      "The leaderboard is useful for comparing the economic progress of participating servers."
    ],

    example: {
      input: "/globalleaderboard",
      response:
        "🌍 Global Economy Leaderboard\n\n" +
        "🥇 1. Server One — 150,000 Nickel\n" +
        "🥈 2. Server Two — 120,000 Nickel\n" +
        "🥉 3. Server Three — 95,000 Nickel\n\n" +
        "🏦 Quill Bank: 500,000 Nickel\n" +
        "💰 Total Global Wealth: 865,000 Nickel\n\n" +
        "Page 1"
    },

    discordDemo: {
      color: 0xC9A227,
      author: "QUILL & INK  •  GLOBAL ECONOMY",
      title: "🌍 Global Economy Leaderboard",
      description:
        "A worldwide overview of server economies across Quill & Ink.\n\n" +
        "🥇 **1. Server One** — 150,000 Nickel\n" +
        "🥈 **2. Server Two** — 120,000 Nickel\n" +
        "🥉 **3. Server Three** — 95,000 Nickel\n" +
        "4. Server Four — 80,000 Nickel\n" +
        "5. Server Five — 65,000 Nickel\n" +
        "6. Server Six — 50,000 Nickel\n" +
        "7. Server Seven — 35,000 Nickel\n" +
        "8. Server Eight — 20,000 Nickel",

      fields: [
        {
          name: "🏦 Quill Bank",
          value: "500,000 Nickel",
          inline: true
        },
        {
          name: "💰 Total Global Wealth",
          value: "1,115,000 Nickel",
          inline: true
        },
        {
          name: "📄 Page",
          value: "1",
          inline: true
        }
      ],

      footer: "Quill & Ink • Global Economy",

      errors: [
        {
          condition: "Database service unavailable",
          response:
            "The global economy database is currently unavailable."
        },
        {
          condition: "No server economy records",
          response:
            "There are no server economy records available yet."
        },
        {
          condition: "Failed to retrieve global economy data",
          response:
            "Unable to load the global economy leaderboard. Please try again later."
        },
        {
          condition: "Pagination controls expired",
          response:
            "These leaderboard controls have expired. Please run the command again."
        },
        {
          condition: "Member tries to use another user's pagination controls",
          response:
            "Only the person who opened this leaderboard can use these buttons."
        },
        {
          condition: "Unexpected processing error",
          response:
            "Something went wrong while loading the global leaderboard."
        }
      ]
    }
  },

  {
    name: "summon-channel",
    description: "Configure the private discussion channel used by Summon.",
    usage: "/summon-channel channel:<text channel>",
    category: "Moderation",

    details: [
      "Requires the Manage Server permission.",
      "Available only inside a Discord server.",
      "Accepts a regular text channel from the current server.",
      "Requires the bot to have Manage Roles.",
      "The bot also needs View Channel, Send Messages, Create Private Threads, Send Messages in Threads and Manage Threads in the selected channel.",
      "Creates the Summoned role if it does not already exist.",
      "Configures the selected channel as the parent for private Summon discussion threads.",
      "Applies role-based channel restrictions to limit summoned members to the Summon discussion area.",
      "Records the original role permission configuration so it can be restored later.",
      "Restores the previous configuration before applying a changed channel or access role.",
      "Cannot change the channel or access role while a Summon session is active or being retrieved.",
      "The bot's highest role must be above the Summoned role.",
      "Configuration is saved to the database."
    ],

    example: {
      input: "/summon-channel channel:#staff-summons",
      response:
        "Summon Channel Configured\n" +
        "#staff-summons is now the designated Summon discussion channel.\n\n" +
        "Parent Channel: #staff-summons\n" +
        "Access Role: @Summoned\n" +
        "Configured By: @Moderator\n\n" +
        "How It Works\n" +
        "Members with the Summoned role will be restricted to the Summon discussion area and their private discussion threads. Their normal channel access will be restored when the role is removed."
    },

    discordDemo: {
      color: 0x57F287,
      author: "QUILL & INK",
      title: "Summon Channel Configured",
      description:
        "#staff-summons is now the designated Summon discussion channel.",
      fields: [
        {
          name: "Parent Channel",
          value: "#staff-summons",
          inline: true
        },
        {
          name: "Access Role",
          value: "@Summoned",
          inline: true
        },
        {
          name: "Configured By",
          value: "@Moderator",
          inline: true
        },
        {
          name: "How It Works",
          value:
            "Members with the Summoned role will be restricted to the Summon discussion area and their private discussion threads. Their normal channel access will be restored when the role is removed."
        }
      ],
      footer: "Quill & Ink • Summon",
      errors: [
        {
          condition: "Used outside a server",
          response: "This command can only be used in a server."
        },
        {
          condition: "Missing Manage Server permission",
          response: "You need the Manage Server permission to configure Summon."
        },
        {
          condition: "Invalid channel",
          response: "Please select a regular text channel from this server."
        },
        {
          condition: "Bot missing Manage Roles",
          response: "I need the Manage Roles permission to configure Summon's access role."
        },
        {
          condition: "Bot missing channel permissions",
          response:
            "I need View Channel, Send Messages, Create Private Threads, Send Messages in Threads, and Manage Threads in the selected channel."
        },
        {
          condition: "Database unavailable",
          response: "The database service is unavailable. Please try again later."
        },
        {
          condition: "Summon database models unavailable",
          response: "Summon's database models are not available yet. Please check the database setup."
        },
        {
          condition: "Bot role hierarchy issue",
          response: "Please move the bot's highest role above the Summoned role, then run this command again."
        },
        {
          condition: "Active or retrieving sessions",
          response:
            "The Summon channel or access role cannot be changed while a session is active or being retrieved. Finish all existing sessions first."
        },
        {
          condition: "Unexpected configuration failure",
          response:
            "I couldn't complete the Summon configuration. The saved permission snapshot has been retained where possible. Check the bot logs before trying again."
        }
      ]
    }
  },
  {
    name: "summon user",
    description: "Summon a member into a private moderation session.",
    usage: "/summon user member:<member> reason:<reason>",
    category: "Moderation",

    details: [
      "Requires the Moderate Members permission.",
      "Available only inside a Discord server.",
      "Requires a target member and a reason.",
      "The reason cannot exceed 500 characters.",
      "Bots cannot be summoned.",
      "Moderators cannot summon themselves.",
      "The server owner cannot be summoned.",
      "Members with Administrator permission cannot be summoned.",
      "Requires a configured Summon channel. Administrators can configure one using /summon-channel.",
      "The bot must have View Channel, Send Messages, Create Private Threads, Send Messages in Threads, Manage Threads and Manage Roles.",
      "The bot's highest role must be above the Summoned role.",
      "Creates a private discussion thread for the moderator and summoned member.",
      "Assigns the Summoned role to the target member.",
      "Applies the configured access restrictions while the session is active.",
      "Saves the session and its identifying information in the database.",
      "The successful response is ephemeral and includes the reason, discussion thread and session ID."
    ],

    example: {
      input: '/summon user member:@Alex reason:"Private moderation discussion"',
      response:
        "Summon Session Created\n" +
        "Successfully summoned Alex#0001.\n\n" +
        "Reason\n" +
        "Private moderation discussion\n\n" +
        "Discussion\n" +
        "#summon-alex\n\n" +
        "Session ID\n" +
        "session-id"
    },

    discordDemo: {
      color: 0x57F287,
      author: "QUILL & INK",
      title: "Summon Session Created",
      description: "Successfully summoned **Alex#0001**.",
      fields: [
        {
          name: "Reason",
          value: "Private moderation discussion"
        },
        {
          name: "Discussion",
          value: "#summon-alex"
        },
        {
          name: "Session ID",
          value: "session-id"
        }
      ],
      errors: [
        {
          condition: "Used outside a server",
          response: "This command can only be used inside a server."
        },
        {
          condition: "Missing Moderate Members permission",
          response: "You need the Moderate Members permission to use this command."
        },
        {
          condition: "Target is a bot",
          response: "Bots cannot be summoned or retrieved."
        },
        {
          condition: "Target is the command user",
          response: "You cannot summon or retrieve yourself."
        },
        {
          condition: "Empty reason",
          response: "Please provide a valid reason for the summon."
        },
        {
          condition: "Target is server owner",
          response: "The server owner cannot be summoned."
        },
        {
          condition: "Target has Administrator permission",
          response: "Members with Administrator permission cannot be summoned."
        },
        {
          condition: "No Summon channel configured",
          response: "No Summon channel is configured. Ask an administrator to run `/summon-channel` first."
        },
        {
          condition: "Configured channel missing or invalid",
          response:
            "The configured Summon channel is missing or is not a regular text channel. Run `/summon-channel` to configure a valid channel."
        },
        {
          condition: "Missing bot permissions",
          response:
            "Summon Permissions Missing — I cannot create a Summon session because these bot permissions are missing. Grant the missing permissions and ensure the bot's highest role is above the Summoned role."
        },
        {
          condition: "Summon operation failed",
          response:
            "Summon Operation Failed — The requested operation could not be completed. The embed identifies the failed step and recommended action."
        },
        {
          condition: "Partially completed operation",
          response:
            "Summon Requires Recovery — Do not blindly retry this operation. Check the session and member role first. Recovery may already be pending."
        }
      ]
    }
  },
  {
    name: "summon retrieve",
    description: "End a member's active summon and restore their permissions.",
    usage: "/summon retrieve member:<member>",
    category: "Moderation",

    details: [
      "Requires the Moderate Members permission.",
      "Available only inside a Discord server.",
      "Requires the target member.",
      "Bots cannot be summoned or retrieved.",
      "Moderators cannot retrieve themselves.",
      "Retrieves the target member's active Summon session.",
      "Removes the Summoned role from the member.",
      "Restores the member's normal channel permissions using the saved permission configuration.",
      "Finalizes the retrieval status in the database.",
      "The successful response identifies the moderator who retrieved the member and the session ID.",
      "If retrieval fails partway through, the error response identifies the failed operation and provides a recovery recommendation.",
      "The response is ephemeral."
    ],

    example: {
      input: "/summon retrieve member:@Alex",
      response:
        "Summon Session Retrieved\n" +
        "The Summon session for @Alex has been retrieved.\n\n" +
        "Retrieved By: @Moderator\n" +
        "Session ID: session-id"
    },

    discordDemo: {
      color: 0x57F287,
      author: "QUILL & INK",
      title: "Summon Session Retrieved",
      description:
        "The Summon session for @Alex has been retrieved.",
      fields: [
        {
          name: "Retrieved By",
          value: "@Moderator",
          inline: true
        },
        {
          name: "Session ID",
          value: "session-id",
          inline: true
        }
      ],
      errors: [
        {
          condition: "Used outside a server",
          response: "This command can only be used inside a server."
        },
        {
          condition: "Missing Moderate Members permission",
          response: "You need the Moderate Members permission to use this command."
        },
        {
          condition: "Target is a bot",
          response: "Bots cannot be summoned or retrieved."
        },
        {
          condition: "Target is the command user",
          response: "You cannot summon or retrieve yourself."
        },
        {
          condition: "No active session or retrieval failure",
          response:
            "Summon Operation Failed — The requested operation could not be completed. Check the failed step and recommended action in the diagnostic embed."
        },
        {
          condition: "Partially completed retrieval",
          response:
            "Summon Requires Recovery — Do not blindly retry this operation. Check the session and member role first. Recovery may already be pending."
        }
      ]
    }
  },
  {
    name: "verification set",
    description: "Configure image-based CAPTCHA verification for new members.",
    usage: "/verification set channel:<channel>",
    category: "Moderation",
    details: [
      "Requires Manage Server permission.",
      "Accepts a text or announcement channel from the current server.",
      "Configures the verification channel and Unverified role.",
      "New members receive the Unverified role and must complete CAPTCHA verification before accessing the rest of the server.",
      "Existing members are not affected.",
      "The response is ephemeral."
    ],
    example: {
      input: "/verification set channel:#verify",
      response: "Verification Configured\n#verify is now the server's verification channel.\n\nVerification Channel: #verify\nUnverified Role: @Unverified\n\nNew Members: New members will receive the Unverified role and must complete the CAPTCHA to access the rest of the server.\n\nExisting Members: Existing members are not affected by this configuration."
    },
    discordDemo: {
      color: 0x57F287,
      author: "QUILL & INK",
      title: "Verification Configured",
      description: "#verify is now the server's verification channel.",
      fields: [
        { name: "Verification Channel", value: "#verify", inline: true },
        { name: "Unverified Role", value: "@Unverified", inline: true },
        { name: "New Members", value: "New members will receive the Unverified role and must complete the CAPTCHA to access the rest of the server." },
        { name: "Existing Members", value: "Existing members are not affected by this configuration." }
      ],
      footer: "Quill & Ink • Verification",
      errors: [
        { condition: "Outside a server", response: "Verification can only be configured inside a server." },
        { condition: "Missing permission", response: "You need the Manage Server permission to manage verification." },
        { condition: "Invalid channel", response: "Please select a text or announcement channel from this server." },
        { condition: "Service unavailable", response: "Verification is currently unavailable. Please try again later." },
        { condition: "Unexpected failure", response: "Verification Operation Failed — I couldn't complete that verification operation. Check the bot logs for details." }
      ]
    }
  },
  {
    name: "verification status",
    description: "View the current member verification configuration.",
    usage: "/verification status",
    category: "Moderation",
    details: [
      "Requires Manage Server permission.",
      "Displays the configured verification channel.",
      "Displays the Unverified role.",
      "Shows whether verification is active.",
      "The response is ephemeral."
    ],
    example: {
      input: "/verification status",
      response: "Verification Status\nMember verification is currently enabled.\n\nChannel: #verify\nUnverified Role: @Unverified\nConfiguration: Active"
    },
    discordDemo: {
      color: 0x57F287,
      author: "QUILL & INK",
      title: "Verification Status",
      description: "Member verification is currently enabled.",
      fields: [
        { name: "Channel", value: "#verify", inline: true },
        { name: "Unverified Role", value: "@Unverified", inline: true },
        { name: "Configuration", value: "Active", inline: true }
      ],
      footer: "Quill & Ink • Verification",
      errors: [
        { condition: "Not configured", response: "Verification Not Configured — Configure verification using `/verification set`." },
        { condition: "Missing permission", response: "You need the Manage Server permission to manage verification." },
        { condition: "Service unavailable", response: "Verification is currently unavailable. Please try again later." }
      ]
    }
  },
  {
    name: "verification reset",
    description: "Recreate the server's CAPTCHA verification message.",
    usage: "/verification reset",
    category: "Moderation",
    details: [
      "Requires Manage Server permission.",
      "Requires verification to already be configured.",
      "Creates a new verification message in the configured channel.",
      "Provides a direct link to the new message.",
      "Existing verification records and member roles are not reset.",
      "The response is ephemeral."
    ],
    example: {
      input: "/verification reset",
      response: "Verification Message Reset\nA new verification message has been created in #verify.\n\nExisting verification records and member roles were not reset.\n\nNew Message: Jump to message"
    },
    discordDemo: {
      color: 0x57F287,
      author: "QUILL & INK",
      title: "Verification Message Reset",
      description: "A new verification message has been created in #verify.\n\nExisting verification records and member roles were not reset.",
      fields: [
        { name: "New Message", value: "[Jump to message](https://discord.com/channels/SERVER_ID/CHANNEL_ID/MESSAGE_ID)" }
      ],
      errors: [
        { condition: "Not configured", response: "Verification Not Configured — Configure verification before resetting its message." },
        { condition: "Missing permission", response: "You need the Manage Server permission to manage verification." },
        { condition: "Service unavailable", response: "Verification is currently unavailable. Please try again later." },
        { condition: "Unexpected failure", response: "Verification Operation Failed — I couldn't complete that verification operation. Check the bot logs for details." }
      ]
    }
  },
  {
    name: "verification disable",
    description: "Disable member verification and restore saved channel permissions.",
    usage: "/verification disable",
    category: "Moderation",
    details: [
      "Requires Manage Server permission.",
      "Requires verification to be configured.",
      "Restores the saved channel permission configuration.",
      "Removes the Unverified role.",
      "Disables the verification system.",
      "The response is ephemeral."
    ],
    example: {
      input: "/verification disable",
      response: "Verification Disabled\nVerification has been disabled. The saved channel permissions have been restored and the Unverified role has been removed."
    },
    discordDemo: {
      color: 0x57F287,
      author: "QUILL & INK",
      title: "Verification Disabled",
      description: "Verification has been disabled. The saved channel permissions have been restored and the Unverified role has been removed.",
      errors: [
        { condition: "Not configured", response: "Verification Not Configured — This server does not currently have verification enabled." },
        { condition: "Missing permission", response: "You need the Manage Server permission to manage verification." },
        { condition: "Service unavailable", response: "Verification is currently unavailable. Please try again later." },
        { condition: "Unexpected failure", response: "Verification Operation Failed — I couldn't complete that verification operation. Check the bot logs for details." }
      ]
    }
  },
  {
    name: "antiraid enable",
    description: "Activate automated Anti-Raid protection for your server.",
    usage: "/antiraid enable",
    category: "Moderation",
    details: [
      "Requires Manage Server permission.",
      "Activates join monitoring and configured raid detection.",
      "Uses the configured join threshold and detection window.",
      "Uses the configured response presets.",
      "Quarantine must be configured if either response preset uses QUARANTINE.",
      "The response is an embed."
    ],
    example: {
      input: "/antiraid enable",
      response: "🛡️ Anti-Raid Protection Activated\nYour server is now protected by Anti-Raid.\n\nDetection: Configured join threshold and detection window\nAftermath: Configured aftermath duration\nResponse: Configured detection and aftermath actions"
    },
    discordDemo: {
      color: 0x43B581,
      author: "QUILL & INK",
      title: "🛡️ Anti-Raid Protection Activated",
      description: "Your server is now protected by Anti-Raid.",
      fields: [
        { name: "Detection", value: "Configured detection threshold and window", inline: true },
        { name: "Aftermath", value: "Configured aftermath duration", inline: true },
        { name: "Response", value: "Configured detection and aftermath actions", inline: true }
      ],
      footer: "Quill & Ink • Server Security",
      errors: [
        { condition: "Outside a server", response: "This command can only be used inside a server." },
        { condition: "Missing permission", response: "You need Manage Server permission to configure Anti-Raid." },
        { condition: "Database unavailable", response: "The Anti-Raid database service is unavailable." },
        { condition: "Configuration or activation failure", response: "⚠️ Anti-Raid could not complete that request." }
      ]
    }
  },
  {
    name: "antiraid disable",
    description: "Deactivate Anti-Raid protection.",
    usage: "/antiraid disable",
    category: "Moderation",
    details: [
      "Requires Manage Server permission.",
      "Deactivates automated raid protection.",
      "Does not delete the saved configuration.",
      "The response is an embed."
    ],
    example: {
      input: "/antiraid disable",
      response: "⛨ Anti-Raid Protection Disabled\nAnti-Raid protection has been deactivated."
    },
    discordDemo: {
      color: 0xED4245,
      author: "QUILL & INK",
      title: "⛨ Anti-Raid Protection Disabled",
      description: "Anti-Raid protection has been deactivated.",
      footer: "Quill & Ink • Server Security",
      errors: [
        { condition: "Outside a server", response: "This command can only be used inside a server." },
        { condition: "Missing permission", response: "You need Manage Server permission to configure Anti-Raid." },
        { condition: "Database unavailable", response: "The Anti-Raid database service is unavailable." }
      ]
    }
  },
  {
    name: "antiraid status",
    description: "View your server's Anti-Raid security dashboard.",
    usage: "/antiraid status",
    category: "Moderation",
    details: [
      "Requires Manage Server permission.",
      "Displays whether Anti-Raid is active.",
      "Displays the join detection threshold and time window.",
      "Displays detection and aftermath response presets.",
      "Displays the aftermath duration and quarantine role.",
      "Displays the last configuration update.",
      "Identifies missing quarantine setup when a selected preset requires it."
    ],
    example: {
      input: "/antiraid status",
      response: "🛡️ Anti-Raid Security Dashboard\nProtection is active. New joins are being monitored.\n\nSystem Status: ACTIVE\nDetection Threshold: 10 joins\nDetection Window: 10 seconds\nDetection Response: QUARANTINE\nAftermath Response: KICK\nAftermath Duration: 10 minutes\nQuarantine Role: @Quarantined"
    },
    discordDemo: {
      color: 0x43B581,
      author: "QUILL & INK",
      title: "🛡️ Anti-Raid Security Dashboard",
      description: "Protection is active. New joins are being monitored.",
      fields: [
        { name: "System Status", value: "🟢 ACTIVE", inline: true },
        { name: "Detection Threshold", value: "10 joins", inline: true },
        { name: "Detection Window", value: "10 seconds", inline: true },
        { name: "Detection Response", value: "QUARANTINE", inline: true },
        { name: "Aftermath Response", value: "KICK", inline: true },
        { name: "Aftermath Duration", value: "10 minutes", inline: true },
        { name: "Quarantine Role", value: "@Quarantined", inline: true },
        { name: "Configuration", value: "Last updated recently", inline: true }
      ],
      footer: "Quill & Ink • Server Security",
      errors: [
        { condition: "Not configured", response: "Anti-Raid has not been configured for this server yet. Run `/antiraid configure`, configure a quarantine role if needed, and then run `/antiraid enable`." },
        { condition: "Missing permission", response: "You need Manage Server permission to configure Anti-Raid." },
        { condition: "Database unavailable", response: "The Anti-Raid database service is unavailable." }
      ]
    }
  },
  {
    name: "antiraid configure",
    description: "Customize raid detection thresholds and automated responses.",
    usage: "/antiraid configure threshold:<2–500> window:<5–300> aftermath:<1–60> detection_preset:<KICK|BAN|QUARANTINE> aftermath_preset:<KICK|BAN|QUARANTINE>",
    category: "Moderation",
    details: [
      "Requires Manage Server permission.",
      "Threshold accepts 2–500 joins.",
      "Window accepts 5–300 seconds.",
      "Aftermath duration accepts 1–60 minutes.",
      "Detection preset controls the action against members detected during a raid.",
      "Aftermath preset controls the action against members joining during aftermath protection.",
      "Available presets are KICK, BAN and QUARANTINE.",
      "A quarantine role must be configured when either preset uses QUARANTINE.",
      "Saves the configuration to the database."
    ],
    example: {
      input: "/antiraid configure threshold:10 window:10 aftermath:15 detection_preset:QUARANTINE aftermath_preset:KICK",
      response: "⚙️ Anti-Raid Configuration Updated\nYour security settings have been saved.\n\nDetection Threshold: 10 joins within 10s\nActive Aftermath: 15 minutes\nDetection Response: QUARANTINE\nAftermath Response: KICK"
    },
    discordDemo: {
      color: 0x5865F2,
      author: "QUILL & INK",
      title: "⚙️ Anti-Raid Configuration Updated",
      description: "Your security settings have been saved.",
      fields: [
        { name: "Detection Threshold", value: "10 joins within 10s", inline: true },
        { name: "Active Aftermath", value: "15 minutes", inline: true },
        { name: "Detection Response", value: "QUARANTINE", inline: true },
        { name: "Aftermath Response", value: "KICK", inline: true }
      ],
      footer: "Quill & Ink • Server Security",
      errors: [
        { condition: "Outside a server", response: "This command can only be used inside a server." },
        { condition: "Missing permission", response: "You need Manage Server permission to configure Anti-Raid." },
        { condition: "Invalid preset", response: "One or more selected response presets are invalid." },
        { condition: "Quarantine role missing or invalid", response: "A valid quarantine role must be configured when using the QUARANTINE response preset." },
        { condition: "Database unavailable", response: "The Anti-Raid database service is unavailable." }
      ]
    }
  },
  {
    name: "antiraid quarantine-role",
    description: "Set the role used to quarantine members during a raid.",
    usage: "/antiraid quarantine-role role:<role>",
    category: "Moderation",
    details: [
      "Requires Manage Server permission.",
      "Requires the bot to have Manage Roles permission.",
      "The selected role cannot be managed by an integration.",
      "The selected role must be below the bot's highest role.",
      "Saves the selected role as the quarantine role.",
      "The role alone does not isolate members. Configure channel permission overwrites to restrict quarantined members."
    ],
    example: {
      input: "/antiraid quarantine-role role:@Quarantined",
      response: "🔒 Quarantine Role Configured\nThe quarantine role is now @Quarantined.\n\nImportant: Configure channel permission overwrites so quarantined members cannot access restricted channels. Assigning the role alone does not guarantee isolation."
    },
    discordDemo: {
      color: 0x43B581,
      author: "QUILL & INK",
      title: "🔒 Quarantine Role Configured",
      description: "The quarantine role is now @Quarantined.\n\n**Important:** Configure channel permission overwrites so quarantined members cannot access restricted channels. Assigning the role alone does not guarantee isolation.",
      footer: "Quill & Ink • Server Security",
      errors: [
        { condition: "Missing bot Manage Roles permission", response: "I need the Manage Roles permission to configure quarantine." },
        { condition: "Role above bot hierarchy or managed role", response: "I cannot manage that role. Place it below my highest role." },
        { condition: "Database unavailable", response: "The Anti-Raid database service is unavailable." }
      ]
    }
  },
  {
    name: "booster setup",
    description: "Initialize the server's Booster Perks configuration.",
    usage: "/booster setup",
    category: "Community",
    details: [
      "Premium plugin.",
      "Initializes the server's booster configuration.",
      "Creates the configuration needed for automatic booster roles, cards and milestone rewards.",
      "Use `/booster config view` to inspect the configuration."
    ],
    example: {
      input: "/booster setup",
      response: "Booster Configuration Ready\nYour booster configuration has been initialized.\nUse /booster config view to inspect it."
    },
    discordDemo: {
      color: 0xDCC28A,
      author: "QUILL & INK",
      title: "Booster Configuration Ready",
      description: "Your booster configuration has been initialized.\nUse `/booster config view` to inspect it.",
      errors: [
        { condition: "Outside a server", response: "This command can only be used in a server." },
        { condition: "Database unavailable", response: "The database service is currently unavailable." }
      ]
    }
  },
  {
    name: "booster config enabled",
    description: "Enable or disable Booster Perks features.",
    usage: "/booster config enabled enabled:<true|false>",
    category: "Community",
    details: [
      "Premium plugin.",
      "Requires Manage Server permission.",
      "Accepts a required boolean value.",
      "Controls whether booster features are enabled for the server."
    ],
    example: {
      input: "/booster config enabled enabled:true",
      response: "Booster Configuration Updated\nEnabled: Yes"
    },
    discordDemo: {
      color: 0xDCC28A,
      author: "QUILL & INK",
      title: "Booster Configuration Updated",
      description: "The booster configuration has been updated.",
      fields: [{ name: "Enabled", value: "Yes", inline: true }],
      errors: [
        { condition: "Missing permission", response: "You need the Manage Server permission to use this setting." },
        { condition: "Database unavailable", response: "The database service is currently unavailable." }
      ]
    }
  },
  {
    name: "booster config role",
    description: "Set the automatic role given to active server boosters.",
    usage: "/booster config role role:<role>",
    category: "Community",
    details: [
      "Premium plugin.",
      "Requires Manage Server permission.",
      "Sets the role automatically assigned to active boosters.",
      "The bot must have Manage Roles permission.",
      "The role must be below the bot's highest role."
    ],
    example: {
      input: "/booster config role role:@Server Booster",
      response: "Booster role configuration updated."
    },
    discordDemo: {
      color: 0xDCC28A,
      author: "QUILL & INK",
      title: "Booster Configuration Updated",
      description: "The automatic booster role setting has been updated.",
      errors: [
        { condition: "Missing permission", response: "You need the Manage Server permission to use this setting." },
        { condition: "Role hierarchy", response: "I cannot manage that role. Check my Manage Roles permission and role hierarchy." }
      ]
    }
  },
  {
    name: "booster config role-clear",
    description: "Remove the configured automatic booster role.",
    usage: "/booster config role-clear",
    category: "Community",
    details: [
      "Premium plugin.",
      "Requires Manage Server permission.",
      "Removes the automatic booster role configuration.",
      "Does not represent a command to remove all existing member roles."
    ],
    example: {
      input: "/booster config role-clear",
      response: "The automatic booster role setting has been cleared."
    },
    discordDemo: {
      color: 0xDCC28A,
      author: "QUILL & INK",
      title: "Booster Configuration Updated",
      description: "The automatic booster role setting has been cleared.",
      errors: [
        { condition: "Missing permission", response: "You need the Manage Server permission to use this setting." },
        { condition: "Database unavailable", response: "The database service is currently unavailable." }
      ]
    }
  },
  {
    name: "booster config retain-role",
    description: "Choose whether boosters keep their automatic role after their boost ends.",
    usage: "/booster config retain-role enabled:<true|false>",
    category: "Community",
    details: [
      "Premium plugin.",
      "Requires Manage Server permission.",
      "Accepts a required boolean value.",
      "Controls whether the configured booster role remains after a member stops boosting."
    ],
    example: {
      input: "/booster config retain-role enabled:true",
      response: "Booster role retention has been enabled."
    },
    discordDemo: {
      color: 0xDCC28A,
      author: "QUILL & INK",
      title: "Booster Configuration Updated",
      description: "The booster role retention setting has been updated.",
      fields: [{ name: "Retain Role", value: "Enabled", inline: true }],
      errors: [
        { condition: "Missing permission", response: "You need the Manage Server permission to use this setting." },
        { condition: "Database unavailable", response: "The database service is currently unavailable." }
      ]
    }
  },
  {
    name: "booster config card-channel",
    description: "Choose where automatic booster cards are posted.",
    usage: "/booster config card-channel channel:<text channel>",
    category: "Community",
    details: [
      "Premium plugin.",
      "Requires Manage Server permission.",
      "Accepts a text or announcement channel.",
      "The bot requires View Channel, Send Messages and Attach Files in the selected channel."
    ],
    example: {
      input: "/booster config card-channel channel:#boosters",
      response: "Booster card channel configured: #boosters."
    },
    discordDemo: {
      color: 0xDCC28A,
      author: "QUILL & INK",
      title: "Booster Configuration Updated",
      description: "The booster card channel has been configured.",
      fields: [{ name: "Card Channel", value: "#boosters", inline: true }],
      errors: [
        { condition: "Invalid channel", response: "Please choose a valid text channel." },
        { condition: "Missing channel permissions", response: "I need View Channel, Send Messages, and Attach Files in that channel." },
        { condition: "Missing permission", response: "You need the Manage Server permission to use this setting." }
      ]
    }
  },
  {
    name: "booster config card-channel-clear",
    description: "Disable automatic booster card posting.",
    usage: "/booster config card-channel-clear",
    category: "Community",
    details: [
      "Premium plugin.",
      "Requires Manage Server permission.",
      "Clears the configured booster card channel.",
      "Disables automatic card posting to that channel."
    ],
    example: {
      input: "/booster config card-channel-clear",
      response: "Automatic booster card posting has been disabled."
    },
    discordDemo: {
      color: 0xDCC28A,
      author: "QUILL & INK",
      title: "Booster Configuration Updated",
      description: "Automatic booster card posting has been disabled.",
      errors: [
        { condition: "Missing permission", response: "You need the Manage Server permission to use this setting." },
        { condition: "Database unavailable", response: "The database service is currently unavailable." }
      ]
    }
  },
  {
    name: "booster config view",
    description: "View the current Booster Perks configuration.",
    usage: "/booster config view",
    category: "Community",
    details: [
      "Premium plugin.",
      "Requires Manage Server permission.",
      "Displays whether Booster Perks is enabled.",
      "Displays the role retention setting, automatic booster role and card channel."
    ],
    example: {
      input: "/booster config view",
      response: "Booster Configuration\nEnabled: Yes\nRetain Role: No\nBooster Role: @Server Booster\nCard Channel: #boosters",
    },
    discordDemo: {
      color: 0xDCC28A,
      author: "QUILL & INK",
      title: "Booster Configuration",
      description: "The booster configuration details.",
      fields: [
        { name: "Enabled", value: "Yes", inline: true },
        { name: "Retain Role", value: "No", inline: true },
        { name: "Booster Role", value: "@Server Booster", inline: true },
        { name: "Card Channel", value: "#boosters", inline: true }
      ],
      errors: [
        { condition: "Missing permission", response: "You need the Manage Server permission to use this setting." },
        { condition: "Database unavailable", response: "The database service is currently unavailable." }
      ]
    }
  },
  {
    name: "booster rewards add",
    description: "Add or update a role reward for a boost-duration milestone.",
    usage: "/booster rewards add days:<days> role:<role> duration:<minutes>",
    category: "Community",
    details: [
      "Premium plugin.",
      "Requires Manage Server permission.",
      "Days is required and must be at least 1.",
      "Role is required.",
      "Duration is optional and must be at least 1 minute when provided.",
      "Omitting duration makes the reward permanent.",
      "The bot must be able to manage the selected reward role."
    ],
    example: {
      input: "/booster rewards add days:30 role:@Loyal Booster duration:1440",
      response: "Booster milestone reward configured.\nRequired Boost Duration: 30 days\nReward Role: @Loyal Booster\nDuration: 1440 minutes"
    },
    discordDemo: {
      color: 0xDCC28A,
      author: "QUILL & INK",
      title: "Booster Milestone Reward Updated",
      description: "The milestone reward has been configured.",
      fields: [
        { name: "Required Boost Duration", value: "30 days", inline: true },
        { name: "Reward Role", value: "@Loyal Booster", inline: true },
        { name: "Duration", value: "1440 minutes", inline: true }
      ],
      errors: [
        { condition: "Missing permission", response: "You need the Manage Server permission to use this setting." },
        { condition: "Role hierarchy", response: "I cannot manage that reward role. Check my Manage Roles permission and role hierarchy." }
      ]
    }
  },
  {
    name: "booster rewards remove",
    description: "Remove a configured boost-duration milestone reward.",
    usage: "/booster rewards remove days:<days>",
    category: "Community",
    details: [
      "Premium plugin.",
      "Requires Manage Server permission.",
      "Requires a milestone duration of at least one day.",
      "Removes the configured reward for that milestone."
    ],
    example: {
      input: "/booster rewards remove days:30",
      response: "The 30-day booster milestone reward has been removed."
    },
    discordDemo: {
      color: 0xDCC28A,
      author: "QUILL & INK",
      title: "Booster Milestone Reward Removed",
      description: "The selected boost-duration milestone reward has been removed.",
      fields: [{ name: "Milestone", value: "30 days", inline: true }],
      errors: [
        { condition: "Missing permission", response: "You need the Manage Server permission to use this setting." },
        { condition: "Database unavailable", response: "The database service is currently unavailable." }
      ]
    }
  },
  {
    name: "booster rewards list",
    description: "List the configured boost-duration milestone rewards.",
    usage: "/booster rewards list",
    category: "Community",
    details: [
      "Premium plugin.",
      "Displays configured milestone rewards.",
      "Each reward contains its required boost duration, role and duration.",
      "Rewards can be permanent or temporary."
    ],
    example: {
      input: "/booster rewards list",
      response: "Booster Milestone Rewards\n30 days — @Loyal Booster — 1440 minutes\n90 days — @Elite Booster — Permanent"
    },
    discordDemo: {
      color: 0xDCC28A,
      author: "QUILL & INK",
      title: "Booster Milestone Rewards",
      description: "**30 days**\nRole: @Loyal Booster\nDuration: 1440 minutes\n\n**90 days**\nRole: @Elite Booster\nDuration: Permanent",
      errors: [
        { condition: "Database unavailable", response: "The database service is currently unavailable." }
      ]
    }
  },
  {
    name: "booster view",
    description: "View a member's recorded server boosting history.",
    usage: "/booster view user:<member>",
    category: "Community",
    details: [
      "Premium plugin.",
      "The user option is optional; without it, the command displays your own history.",
      "Calculates total recorded boost duration.",
      "Shows whether the member is currently boosting.",
      "Shows the number of recorded boost sessions."
    ],
    example: {
      input: "/booster view user:@Alex",
      response: "Boosting History — Alex\nTotal Boost Time: 30d 4h 15m\nCurrently Boosting: Yes\nRecorded Sessions: 3"
    },
    discordDemo: {
      color: 0xDCC28A,
      author: "QUILL & INK",
      title: "Boosting History — Alex",
      description: "Recorded boosting history for **Alex**.",
      fields: [
        { name: "Total Boost Time", value: "30d 4h 15m", inline: true },
        { name: "Currently Boosting", value: "Yes", inline: true },
        { name: "Recorded Sessions", value: "3", inline: true }
      ],
      errors: [
        { condition: "Database unavailable", response: "The database service is currently unavailable." }
      ]
    }
  },
  {
    name: "booster preview",
    description: "Generate a preview of a member's booster profile card.",
    usage: "/booster preview user:<member>",
    category: "Community",
    details: [
      "Premium plugin.",
      "Requires a member of the current server.",
      "Generates an animated booster card.",
      "The card includes the member's username, display name, avatar, join date, total boost duration, boost leaderboard rank, configured booster role and active milestone roles.",
      "Returns the card as a GIF attachment named booster-card.gif.",
      "The response is ephemeral."
    ],
    example: {
      input: "/booster preview user:@Alex",
      response: "Booster card preview for Alex\n[booster-card.gif attachment]"
    },
    discordDemo: {
      color: 0xDCC28A,
      author: "QUILL & INK",
      title: "Booster Card Preview",
      description: "Booster card preview for **Alex**.\n\n[Animated booster-card.gif attachment]",
      errors: [
        { condition: "User is not a server member", response: "That user is not a member of this server." },
        { condition: "Database unavailable", response: "The database service is currently unavailable." }
      ]
    }
  },
  {
    name: "booster leaderboard",
    description: "View the server's booster leaderboard ranked by total boost duration.",
    usage: "/booster leaderboard",
    category: "Community",
    details: [
      "Premium plugin.",
      "Ranks members by their total recorded boost duration.",
      "Displays up to 20 members per page.",
      "Includes Previous and Next pagination buttons when multiple pages exist.",
      "Only the member who opened the leaderboard can use its buttons.",
      "Pagination controls expire after 120 seconds."
    ],
    example: {
      input: "/booster leaderboard",
      response: "Server Booster Leaderboard\n1. @Alex — 30d 4h 15m\n2. @Morgan — 20d 2h 10m\n\nPage 1 of 1"
    },
    discordDemo: {
      color: 0xDCC28A,
      author: "QUILL & INK",
      title: "Server Booster Leaderboard",
      description: "**1.** @Alex — 30d 4h 15m\n**2.** @Morgan — 20d 2h 10m",
      footer: "Page 1 of 1 • 20 members per page",
      errors: [
        { condition: "No recorded boosters", response: "There are no recorded boosters yet." },
        { condition: "Unauthorized pagination", response: "Only the person who opened this leaderboard can use these buttons." },
        { condition: "Unexpected failure", response: "Something went wrong while processing that booster command. Please try again." }
      ]
    }
  },

  {
    name: "honeypot set",
    description: "Configure a channel as a Honeypot security trap.",
    usage: "/honeypot set channel:<text or announcement channel>",
    category: "Moderation",
    details: [
      "Requires Manage Server permission.",
      "Accepts a text or announcement channel belonging to the current server.",
      "Saves the selected channel as the server's Honeypot channel.",
      "Activates Honeypot monitoring for the selected channel.",
      "Posts a warning embed explaining that messages in the channel trigger automatic enforcement.",
      "Accounts that send messages in the Honeypot channel are automatically permanently banned.",
      "The account's Quill & Ink data for that server is deleted.",
      "If the warning message cannot be posted, the Honeypot configuration remains active."
    ],
    example: {
      input: "/honeypot set channel:#honeypot",
      response: "Honeypot channel configured: #honeypot.\nThe warning message was posted successfully."
    },
    discordDemo: {
      color: 0xE74C3C,
      author: "QUILL & INK",
      title: "⚠️ HONEYPOT CHANNEL — DO NOT MESSAGE",
      description:
        "This channel is a Honeypot used to detect spam bots and suspicious accounts.\n\n**Do not send messages in this channel.**\n\nAny account that sends a message here will automatically face:\n• Permanent ban from this server.\n• Deletion of its Quill & Ink data for this server only.\n\nThis action is automatic and may happen immediately upon sending a message.",
      footer: "Quill & Ink • Honeypot Protection",
      errors: [
        { condition: "Outside a server", response: "This command can only be used inside a server." },
        { condition: "Missing permission", response: "You need the Manage Server permission to configure Honeypot." },
        { condition: "Service unavailable", response: "Honeypot is currently unavailable. Please try again shortly." },
        { condition: "Invalid channel type", response: "Please select a text or announcement channel." },
        { condition: "Channel belongs to another server", response: "The selected channel must belong to this server." },
        { condition: "Warning message could not be posted", response: "The configuration is active, but I couldn't post the warning. Check my channel permissions." },
        { condition: "Unexpected failure", response: "I couldn't complete the Honeypot operation. Please check the bot's permissions and try again." }
      ]
    }
  },
  {
    name: "honeypot remove",
    description: "Remove the server's Honeypot configuration.",
    usage: "/honeypot remove",
    category: "Moderation",
    details: [
      "Requires Manage Server permission.",
      "Requires an existing Honeypot configuration.",
      "Deletes the saved Honeypot configuration.",
      "Removes the channel from the Honeypot service's active monitoring configuration.",
      "The channel itself is not deleted.",
      "The response is ephemeral."
    ],
    example: {
      input: "/honeypot remove",
      response: "The Honeypot configuration has been removed successfully.\nThe channel will no longer trigger Honeypot protection."
    },
    discordDemo: {
      color: 0xE74C3C,
      author: "QUILL & INK",
      title: "Honeypot Configuration Removed",
      description: "The Honeypot configuration has been removed successfully.\nThe channel will no longer trigger Honeypot protection.",
      errors: [
        { condition: "Outside a server", response: "This command can only be used inside a server." },
        { condition: "Missing permission", response: "You need the Manage Server permission to configure Honeypot." },
        { condition: "No configuration exists", response: "This server does not have a Honeypot configured." },
        { condition: "Service unavailable", response: "Honeypot is currently unavailable. Please try again shortly." },
        { condition: "Unexpected failure", response: "I couldn't complete the Honeypot operation. Please check the bot's permissions and try again." }
      ]
    }
  },

  {
    name: "invites reward add",
    description: "Add an automatic role reward for reaching an invite milestone.",
    usage: "/invites reward add threshold:<1–1000000> role:<role> duration:<minutes>",
    category: "Community",
    details: [
      "Premium plugin.",
      "Requires Manage Server permission.",
      "Threshold is required and accepts 1–1,000,000 successful invites.",
      "Role is required.",
      "Duration is optional and accepts 1–525,600 minutes.",
      "Omitting duration makes the reward permanent.",
      "Adds or configures the milestone role reward.",
      "Existing invite reward grants are handled separately from removing a reward configuration."
    ],
    example: {
      input: "/invites reward add threshold:10 role:@Trusted Inviter duration:1440",
      response: "✅ Invite Reward Added\nThe reward has been configured successfully.\n\nInvite Threshold: 10\nReward Role: @Trusted Inviter\nDuration: 1,440 minutes"
    },
    discordDemo: {
      color: 0x168F89,
      author: "QUILL & INK",
      title: "✅ Invite Reward Added",
      description: "The reward has been configured successfully.",
      fields: [
        { name: "Invite Threshold", value: "10", inline: true },
        { name: "Reward Role", value: "@Trusted Inviter", inline: true },
        { name: "Duration", value: "1,440 minutes", inline: true }
      ],
      errors: [
        { condition: "Missing Manage Server permission", response: "You need the Manage Server permission to configure invite rewards." },
        { condition: "Role not found", response: "That role no longer exists or could not be fetched." },
        { condition: "Database unavailable", response: "The database service is currently unavailable. Please try again later." }
      ]
    }
  },
  {
    name: "invites reward remove",
    description: "Remove an invite milestone reward.",
    usage: "/invites reward remove threshold:<1–1000000>",
    category: "Community",
    details: [
      "Premium plugin.",
      "Requires Manage Server permission.",
      "Requires an invite threshold between 1 and 1,000,000.",
      "Removes the reward configured for that threshold.",
      "Existing reward grants are unaffected."
    ],
    example: {
      input: "/invites reward remove threshold:10",
      response: "✅ Reward Removed\nThe reward for 10 invites has been removed. Existing grants are unaffected."
    },
    discordDemo: {
      color: 0x168F89,
      author: "QUILL & INK",
      title: "✅ Reward Removed",
      description: "The reward for **10 invites** has been removed. Existing grants are unaffected.",
      errors: [
        { condition: "Reward not found", response: "No reward is configured for **10 invites**." },
        { condition: "Missing Manage Server permission", response: "You need the Manage Server permission to configure invite rewards." },
        { condition: "Database unavailable", response: "The database service is currently unavailable. Please try again later." }
      ]
    }
  },
  {
    name: "invites reward list",
    description: "List the configured invite milestone rewards.",
    usage: "/invites reward list",
    category: "Community",
    details: [
      "Premium plugin.",
      "Displays every configured invite milestone reward.",
      "Each reward displays its invite threshold, role and duration.",
      "Permanent rewards are identified separately from temporary rewards.",
      "The embed footer displays the number of configured rewards."
    ],
    example: {
      input: "/invites reward list",
      response: "🎁 Invite Milestone Rewards\n\n10 invites\nRole: @Trusted Inviter\nDuration: 1,440 minutes\n\n25 invites\nRole: @Elite Inviter\nDuration: Permanent"
    },
    discordDemo: {
      color: 0x168F89,
      author: "QUILL & INK",
      title: "🎁 Invite Milestone Rewards",
      description: "**10 invites**\nRole: @Trusted Inviter\nDuration: 1,440 minutes\n\n**25 invites**\nRole: @Elite Inviter\nDuration: Permanent",
      footer: "2 configured rewards",
      errors: [
        { condition: "Database unavailable", response: "The database service is currently unavailable. Please try again later." }
      ]
    }
  },
  {
    name: "invites leaderboard",
    description: "View the server's top inviters.",
    usage: "/invites leaderboard",
    category: "Community",
    details: [
      "Premium plugin.",
      "Displays server invite statistics ranked by inviter.",
      "Uses a paginated leaderboard when multiple pages are available.",
      "Only the user who opened the leaderboard can operate its pagination controls.",
      "Pagination controls are interactive Discord buttons."
    ],
    example: {
      input: "/invites leaderboard",
      response: "Invite Leaderboard\n1. @Alex — 25 invites\n2. @Morgan — 18 invites\n3. @Taylor — 12 invites"
    },
    discordDemo: {
      color: 0x168F89,
      author: "QUILL & INK",
      title: "Invite Leaderboard",
      description: "**1.** @Alex — 25 invites\n**2.** @Morgan — 18 invites\n**3.** @Taylor — 12 invites",
      errors: [
        { condition: "Unauthorized pagination", response: "Only the person who opened this leaderboard can change its page." },
        { condition: "Database unavailable", response: "The database service is currently unavailable. Please try again later." }
      ]
    }
  },
  {
    name: "invites preview",
    description: "Generate an invite card preview using two server members.",
    usage: "/invites preview inviter:<member> invited:<member>",
    category: "Community",
    details: [
      "Premium plugin.",
      "Requires an inviter and an invited member.",
      "Both members must belong to the current server.",
      "Generates an invite card image using the two members' usernames and profile information.",
      "Returns the generated image as an attachment named invite-card-preview.png."
    ],
    example: {
      input: "/invites preview inviter:@Alex invited:@Morgan",
      response: "Invite card preview generated.\n[invite-card-preview.png attachment]"
    },
    discordDemo: {
      color: 0x168F89,
      author: "QUILL & INK",
      title: "Invite Card Preview",
      description: "Your invite card preview is ready.\n\n[invite-card-preview.png attachment]",
      errors: [
        { condition: "Database unavailable", response: "The database service is currently unavailable. Please try again later." },
        { condition: "Invalid or unavailable member", response: "Both selected users must be members of this server." }
      ]
    }
  },

  {
    name: "duel",
    description: "Challenge another player to a reaction-based Midnight Duel.",
    usage: "/duel player:<player> [wager:<0-1000>]",
    category: "Economy & Games",

    details: [
      "Can only be played inside a Discord server.",
      "Challenges another player to a quick-draw duel.",
      "The player option is required.",
      "Free play is available with a wager of 0 Nickel. Otherwise, each player wagers between 20 and 1,000 Nickel.",
      "The opponent must accept the challenge within two minutes.",
      "Both players must wait for the random countdown to finish before shooting.",
      "The countdown lasts between 5 and 20 seconds.",
      "Shooting before the countdown finishes is a false start and causes an immediate loss.",
      "Once the shooting signal appears, the first valid shot wins.",
      "Players have 10 seconds to shoot after the signal.",
      "If neither player shoots before the shooting window expires, the duel ends in a draw.",
      "The winner receives the wager pot when wagers are enabled.",
      "The game prevents players from participating in multiple active duels simultaneously."
    ],

    example: {
      input: "/duel player:@Alex wager:100",
      response:
        "⚔️ Midnight Duel — Accepted!\n\n" +
        "@You vs @Alex\n\n" +
        "Both players wagered 100 Nickel.\n" +
        "Pot: 200 Nickel\n\n" +
        "The countdown has begun...\n" +
        "Wait for the signal. Don't shoot early!"
    },

    discordDemo: {
      color: 0xC9A227,
      author: "QUILL & INK • GAMES",
      title: "⚔️ Midnight Duel",
      description:
        "@You vs @Alex\n\n" +
        "🔫 Both players are ready.\n\n" +
        "💰 The pot is 200 Nickel.\n\n" +
        "Wait for the signal. The first valid shot wins!",
      fields: [
        {
          name: "Wager",
          value: "100 Nickel per player",
          inline: true
        },
        {
          name: "Prize Pool",
          value: "200 Nickel",
          inline: true
        },
        {
          name: "Status",
          value: "Countdown",
          inline: true
        }
      ],
      footer: "Never shoot before the signal."
    }
  },

  {
    name: "battleship",
    description: "Challenge another player to a strategic Battleship match.",
    usage: "/battleship user:<player> [wager:<0-1000>]",
    category: "Economy & Games",

    details: [
      "Can only be played inside a Discord server.",
      "Challenges another player to a naval strategy game.",
      "The user option identifies the opponent.",
      "Free play is available with a wager of 0 Nickel. Otherwise, each player wagers between 20 and 1,000 Nickel.",
      "The opponent must accept the challenge before the match begins.",
      "Each player receives a separate private game thread.",
      "Players secretly place their ships on their own game board.",
      "Ships can be positioned horizontally or vertically and cannot overlap.",
      "After both players finish placing their fleets, the battle begins.",
      "Players take turns selecting coordinates on their opponent's board.",
      "Successful hits and misses are tracked on the game boards.",
      "The objective is to locate and destroy the opponent's fleet.",
      "The match ends when a player wins or when the game expires through its timeout handling.",
      "The winner receives the wager pot when wagers are enabled."
    ],

    example: {
      input: "/battleship user:@Alex wager:100",
      response:
        "🚢 Battleship Challenge\n\n" +
        "@You challenged @Alex!\n\n" +
        "Wager: 100 Nickel per player\n" +
        "Prize Pool: 200 Nickel\n\n" +
        "Waiting for your opponent to accept the challenge."
    },

    discordDemo: {
      color: 0xC9A227,
      author: "QUILL & INK • GAMES",
      title: "🚢 Battleship Challenge",
      description:
        "@You challenged @Alex to a naval battle!\n\n" +
        "Both players must prepare their fleets before the battle begins.",
      fields: [
        {
          name: "Wager",
          value: "100 Nickel per player",
          inline: true
        },
        {
          name: "Prize Pool",
          value: "200 Nickel",
          inline: true
        },
        {
          name: "Objective",
          value: "Find and destroy the opponent's fleet.",
          inline: false
        }
      ],
      footer: "Prepare your fleet. The battle awaits."
    }
  },

  {
    name: "connectfour",
    description: "Challenge another player to a game of Connect Four.",
    usage: "/connectfour user:<player> [wager:<0-1000>]",
    category: "Economy & Games",

    details: [
      "Can only be played inside a Discord server.",
      "Challenges another player to Connect Four.",
      "The user option identifies the opponent.",
      "Free play is available with a wager of 0 Nickel. Otherwise, each player wagers between 20 and 1,000 Nickel.",
      "The opponent must accept the challenge within two minutes.",
      "Players take turns dropping their coloured discs into the board.",
      "Each disc occupies the lowest available position in its selected column.",
      "The objective is to connect four discs horizontally, vertically, or diagonally.",
      "The first player to complete a valid line of four wins.",
      "If the board fills without a winning connection, the match ends in a draw.",
      "The game has a five-minute overall timeout.",
      "The winner receives the wager pot when wagers are enabled.",
      "The interactive board is updated as players make their moves."
    ],

    example: {
      input: "/connectfour user:@Alex wager:100",
      response:
        "🔴 Connect Four Challenge\n\n" +
        "@You challenged @Alex!\n\n" +
        "Wager: 100 Nickel per player\n" +
        "Prize Pool: 200 Nickel\n\n" +
        "Waiting for your opponent to accept."
    },

    discordDemo: {
      color: 0xC9A227,
      author: "QUILL & INK • GAMES",
      title: "🔴 Connect Four",
      description:
        "@You vs @Alex\n\n" +
        "Take turns dropping discs into the board.\n" +
        "Connect four horizontally, vertically, or diagonally to win.",
      fields: [
        {
          name: "Wager",
          value: "100 Nickel per player",
          inline: true
        },
        {
          name: "Prize Pool",
          value: "200 Nickel",
          inline: true
        },
        {
          name: "Current Turn",
          value: "@You",
          inline: true
        }
      ],
      footer: "Connect Four • Two-player strategy game"
    }
  },

  {
    name: "tictactoe",
    description: "Challenge another player to Tic Tac Toe.",
    usage: "/tictactoe user:<player> [wager:<0-1000>]",
    category: "Economy & Games",

    details: [
      "Can only be played inside a Discord server.",
      "Challenges another player to a classic Tic Tac Toe match.",
      "The user option identifies the opponent.",
      "Free play is available with a wager of 0 Nickel. Otherwise, each player wagers between 20 and 1,000 Nickel.",
      "The opponent must accept the challenge within two minutes.",
      "Players take turns placing their assigned X or O mark on an empty square of the 3 × 3 board.",
      "The first player to form a line of three marks horizontally, vertically, or diagonally wins.",
      "If all nine squares are occupied without a winning line, the match ends in a draw.",
      "The game has a five-minute overall timeout.",
      "The winner receives the wager pot when wagers are enabled.",
      "The board is displayed as an interactive Discord message.",
      "The game prevents overlapping active challenges involving the same players."
    ],

    example: {
      input: "/tictactoe user:@Alex wager:100",
      response:
        "⭕ Tic Tac Toe Challenge\n\n" +
        "@You challenged @Alex!\n\n" +
        "Wager: 100 Nickel per player\n" +
        "Prize Pool: 200 Nickel\n\n" +
        "Waiting for your opponent to accept."
    },

    discordDemo: {
      color: 0xC9A227,
      author: "QUILL & INK • GAMES",
      title: "⭕ Tic Tac Toe",
      description:
        "@You vs @Alex\n\n" +
        "Take turns placing X and O on the board.\n" +
        "Complete a line of three to win!",
      fields: [
        {
          name: "Wager",
          value: "100 Nickel per player",
          inline: true
        },
        {
          name: "Prize Pool",
          value: "200 Nickel",
          inline: true
        },
        {
          name: "Board",
          value: "3 × 3",
          inline: true
        }
      ],
      footer: "Tic Tac Toe • Two-player strategy game"
    }
  },

  {
    name: "scramble",
    description: "Start a multiplayer word-scrambling competition.",
    usage: "/scramble [limit:<1-40>] [difficulty:<easy|normal|hard>]",
    category: "Games",

    details: [
      "Can only be played inside a regular Discord server text channel.",
      "Starts a multiplayer word-scrambling lobby.",
      "The word limit determines how many rounds the game will contain.",
      "The default word limit is 20, and the allowed range is 1 to 40.",
      "Available difficulty settings are Easy, Normal, and Hard.",
      "Normal is the default difficulty.",
      "The requested word limit is capped by the number of available words for the selected difficulty.",
      "At least two players are required to start the game.",
      "The lobby creator controls when the match starts.",
      "The game creates a private thread and adds participating players.",
      "Each round presents a scrambled word that players must unscramble.",
      "The first player to submit the correct answer earns one point.",
      "Each word has a 60-second timer.",
      "The match ends after two minutes without participant activity.",
      "The player with the highest score at the end wins."
    ],

    example: {
      input: "/scramble limit:20 difficulty:normal",
      response:
        "🔤 Scrambles Lobby\n\n" +
        "A new word-scrambling game is ready!\n\n" +
        "Difficulty: Normal\n" +
        "Words: 20\n\n" +
        "Join the lobby to participate. At least two players are required to start."
    },

    discordDemo: {
      color: 0xC9A227,
      author: "QUILL & INK • GAMES",
      title: "🔤 Scrambles Lobby",
      description:
        "A multiplayer word-scrambling competition!\n\n" +
        "Join the lobby and compete to solve scrambled words before everyone else.",
      fields: [
        {
          name: "Difficulty",
          value: "Normal",
          inline: true
        },
        {
          name: "Word Limit",
          value: "20",
          inline: true
        },
        {
          name: "Players",
          value: "Waiting for participants",
          inline: true
        },
        {
          name: "How to Win",
          value: "Be the first to solve words and earn the highest score.",
          inline: false
        }
      ],
      footer: "Scrambles • Every correct answer earns one point."
    }
  },

  {
    name: "liesandties",
    description: "Start a four-player social deduction game with secret roles and a hidden word.",
    usage: "/liesandties [wager:<0-1000>]",
    category: "Economy & Games",

    details: [
      "Can only be started inside a Discord server.",
      "Creates a lobby for exactly four players.",
      "Three additional players must join the lobby.",
      "Free play is available with a wager of 0 Nickel. Otherwise, each player wagers between 20 and 1,000 Nickel.",
      "The game creates a private thread for the four participants.",
      "All four players must accept the game rules before roles and the secret word are assigned.",
      "One player is secretly assigned the Spy role. The other three players become Detectives.",
      "Players must keep their roles and secret information private.",
      "The questioning phase consists of four complete cycles, totalling 16 questions and 16 answers.",
      "Players take turns answering the previous question and asking the next question.",
      "Each questioning turn has a two-minute time limit.",
      "After questioning, players enter a discussion phase.",
      "Players can then privately vote for another participant they suspect is the Spy.",
      "The Detectives win if the Spy receives the unique highest number of votes.",
      "A tied vote means the Spy wins.",
      "Players must not reveal the secret word or exchange clues through private messages.",
      "The game monitors messages in its private thread to enforce its rules.",
      "The winning side receives the prize according to the game's wager settlement."
    ],

    example: {
      input: "/liesandties wager:100",
      response:
        "🎭 Lies & Ties\n\n" +
        "A new four-player game lobby has been created!\n\n" +
        "Wager: 100 Nickel per player\n" +
        "Players Required: 4\n\n" +
        "Three more players must join before the game can begin."
    },

    discordDemo: {
      color: 0xC9A227,
      author: "QUILL & INK • GAMES",
      title: "🎭 Lies & Ties",
      description:
        "A secret-word social deduction game!\n\n" +
        "Four players will enter a private game thread. One will secretly become the Spy, while the other three become Detectives.",
      fields: [
        {
          name: "Players",
          value: "0 / 4",
          inline: true
        },
        {
          name: "Wager",
          value: "100 Nickel per player",
          inline: true
        },
        {
          name: "Objective",
          value: "Find the Spy before the final vote.",
          inline: false
        }
      ],
      footer: "Trust your instincts. Question everything."
    }
  },

  {
    name: "russianroulette",
    description: "Open an automatic multiplayer Russian Roulette survival lobby.",
    usage: "/russianroulette [wager:<0-1000>]",
    category: "Economy & Games",

    details: [
      "Can only be started inside a Discord server.",
      "Creates an automatic multiplayer Russian Roulette lobby.",
      "Supports between two and six players.",
      "Players can join during the 60-second lobby registration period.",
      "Spectators can watch the game without participating.",
      "When registration closes, the game starts in a private thread.",
      "Players receive a randomized turn order.",
      "The game uses a six-chamber revolver containing one bullet.",
      "Players take turns pulling the trigger.",
      "An empty chamber means the player survives and the game proceeds to the next participant.",
      "A bullet eliminates the player from the match.",
      "The revolver is reloaded with one bullet for the next round.",
      "The game continues until only one player remains.",
      "The last surviving player wins the game.",
      "When wagers are enabled, the winner receives the prize pool.",
      "Players who leave an active match are eliminated."
    ],

    example: {
      input: "/russianroulette wager:100",
      response:
        "🔫 Russian Roulette\n\n" +
        "A new survival lobby has opened!\n\n" +
        "Wager: 100 Nickel per player\n" +
        "Players: 0 / 6\n\n" +
        "Registration is open for 60 seconds.\n" +
        "Join before the game begins!"
    },

    discordDemo: {
      color: 0xC9A227,
      author: "QUILL & INK • GAMES",
      title: "🔫 Russian Roulette",
      description:
        "A dangerous survival game has begun recruiting players!\n\n" +
        "Join the lobby before registration closes. Only one player will survive.",
      fields: [
        {
          name: "Players",
          value: "0 / 6",
          inline: true
        },
        {
          name: "Wager",
          value: "100 Nickel per player",
          inline: true
        },
        {
          name: "Registration",
          value: "60 seconds",
          inline: true
        },
        {
          name: "Objective",
          value: "Be the last surviving player.",
          inline: false
        }
      ],
      footer: "Russian Roulette • Only one survivor wins."
    }
  },

  {
    name: "community",
    description: "Manage your server's Community Network listing.",
    usage: "/community add [invite_url]\n/community view",
    category: "Community",

    details: [
      "A global slash command available inside Discord servers.",
      "Not a plugin and does not require a Basic or Premium subscription.",
      "Can only be used inside a Discord server.",
      "Only the server owner, Administrators, or members with Manage Server permission can use it.",
      "Has two subcommands: add and view.",
      "/community add submits the server to the Quill & Ink Community Network for review.",
      "Automatically attempts to create a permanent Discord invite for the server.",
      "If automatic invite creation fails, a valid HTTPS Discord invite can be supplied using the optional invite_url option.",
      "The bot needs Create Instant Invite permission in an eligible text channel to create an invite automatically.",
      "The submitted application includes the server name, icon, banner, description, member count, invite URL, and submitting user's Discord ID.",
      "New applications and resubmissions are sent to the Global Owner for review through a direct message.",
      "The submitting user receives confirmation of the application outcome and its current status.",
      "Submitting again while an application is pending does not create another application.",
      "Servers that are already approved cannot create duplicate applications.",
      "A rejected application can be submitted again for review.",
      "/community view displays the latest application information, including server name, member count at submission, status, submission date, and review note when available.",
      "Application statuses include PENDING, APPROVED, and REJECTED.",
      "Responses are ephemeral and visible only to the command user."
    ],

    example: {
      input: "/community add",
      response:
        "✅ Your server snapshot has been submitted for review.\n\n" +
        "**Server:** Example Community\n" +
        "**Members:** 1,250\n" +
        "**Status:** PENDING\n\n" +
        "Manage your listing on the Community Network.\n\n" +
        "📨 The Global Owner has been notified."
    },

    discordDemo: {
      color: 0xC9A227,
      author: "QUILL & INK  •  COMMUNITY NETWORK",
      title: "📬 Community Application Submitted",
      description:
        "Your server snapshot has been submitted for review.",

      fields: [
        {
          name: "🏠 Server",
          value: "Example Community",
          inline: true
        },
        {
          name: "👥 Members",
          value: "1,250",
          inline: true
        },
        {
          name: "📋 Status",
          value: "⏳ Awaiting review",
          inline: true
        },
        {
          name: "🔗 Manage Listing",
          value: "[Open Community Network](https://quill-and-ink-web.vercel.app/community)",
          inline: false
        }
      ],

      footer: "The Global Owner has been notified.",

      errors: [
        {
          condition: "Used outside a server",
          response:
            "❌ This command must be used inside a server."
        },
        {
          condition: "Insufficient permissions",
          response:
            "❌ Only the server owner, Administrators, or members with Manage Server permission can manage this listing."
        },
        {
          condition: "Invalid invite URL",
          response:
            "❌ That doesn't look like a valid Discord invite. Use an HTTPS discord.gg or discord.com/invite link."
        },
        {
          condition: "Automatic invite creation failed and no manual invite was provided",
          response:
            "❌ I couldn't create a server invite. Please provide an invite using /community add invite_url:. Alternatively, give me the Create Instant Invite permission in a text channel and try again."
        },
        {
          condition: "Application already pending",
          response:
            "⏳ Your server already has an application awaiting review."
        },
        {
          condition: "Server already approved",
          response:
            "✅ Your server is already approved for the Community Network."
        },
        {
          condition: "No existing application when using view",
          response:
            "You haven't submitted your server yet.\n\nUse /community add to apply."
        },
        {
          condition: "Unexpected processing error",
          response:
            "❌ Something went wrong while processing your Community Network request. Please try again later."
        }
      ]
    }
  },


];
