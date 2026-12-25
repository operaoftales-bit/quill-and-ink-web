
export type PluginCommandDetail = {
    command: string;
    description: string;
};

export type PluginFeature = {
    title: string;
    description: string;
};

export type PluginDetail = {
    pluginId: string;
    eyebrow: string;
    headline: string;
    introduction: string;
    features: PluginFeature[];
    commands: PluginCommandDetail[];
};

export const pluginDetails: PluginDetail[] = [
    {
        pluginId: "leveling",
        eyebrow: "COMMUNITY • PROGRESSION",
        headline: "Give every message a little more meaning.",
        introduction:
            "Turn everyday participation into visible progression. Leveling gives your community a way to reward activity while giving members something to work toward.",
        features: [
            {
                title: "Activity becomes progression",
                description:
                    "Let members naturally progress as they participate in your community.",
            },
            {
                title: "Make progression yours",
                description:
                    "Configure how leveling cards look and what information they display.",
            },
            {
                title: "Build reasons to return",
                description:
                    "Give members another reason to stay active and watch their progress grow.",
            },
        ],
        commands: [
            {
                command: "/leveling preview",
                description:
                    "Preview how your current level-up announcement will look.",
            },
            {
                command: "/leveling image",
                description:
                    "Set the image displayed alongside level-up announcements.",
            },
            {
                command: "/leveling color",
                description:
                    "Choose the color used in level-up announcement embeds.",
            },
            {
                command: "/leveling message",
                description:
                    "Customize the message members receive when they level up.",
            },
            {
                command: "/leveling thumbnail",
                description:
                    "Choose whether the member's avatar appears as the announcement thumbnail.",
            },
            {
                command: "/leveling channel",
                description:
                    "Choose where level-up announcements are posted.",
            },
            {
                command: "/leveling enable",
                description:
                    "Enable the leveling system for your server.",
            },
            {
                command: "/leveling disable",
                description:
                    "Disable the leveling system for your server.",
            },
            {
                command: "/leveling title",
                description:
                    "Customize the title shown in level-up announcements.",
            },
            {
                command: "/leveling timestamp",
                description:
                    "Configure timestamp information shown in level-up announcements.",
            },
            {
                command: "/leveling footer",
                description:
                    "Customize the footer displayed in level-up announcements.",
            },
            {
                command: "/levelroleconfig",
                description:
                    "Configure roles that members receive when they reach specific levels.",
            },
        ],
    },

    {
        pluginId: "reactionroles",
        eyebrow: "COMMUNITY • ROLES",
        headline: "Let your members choose their place.",
        introduction:
            "Make role selection simple. Members can interact with configured reactions to receive or remove the roles they want, without needing to ask staff every time.",
        features: [
            {
                title: "Simple role selection",
                description:
                    "Give members an easy way to select configured roles through reactions.",
            },
            {
                title: "Less manual work",
                description:
                    "Let Quill & Ink handle role assignments instead of relying on staff to manage every request.",
            },
            {
                title: "Community-controlled access",
                description:
                    "Turn reactions into a simple interface for optional server roles.",
            },
        ],
        commands: [
            {
                command: "/setreactionrole",
                description:
                    "Create a reaction-role panel with the roles and corresponding emojis your members can use.",
            },
        ],
    },

    {
        pluginId: "welcome",
        eyebrow: "COMMUNITY • WELCOME",
        headline: "Make the first hello count.",
        introduction:
            "A member's first moments in a server can shape how welcome they feel. Create messages that greet new arrivals, share useful information and give your community a consistent way to welcome people.",
        features: [
            {
                title: "Welcome every arrival",
                description:
                    "Create welcome messages that are posted when someone joins your server.",
            },
            {
                title: "A more personal greeting",
                description:
                    "Configure direct messages to give new members a little guidance when they arrive.",
            },
            {
                title: "Your server, your words",
                description:
                    "Customize, preview and manage your welcome messages directly from Discord.",
            },
        ],
        commands: [
            {
                command: "/welcome message",
                description:
                    "Customize the welcome message displayed when a member joins.",
            },
            {
                command: "/welcome dmmessage",
                description:
                    "Configure the message sent privately to new members.",
            },
            {
                command: "/welcome set",
                description:
                    "Choose the channel where welcome messages are posted.",
            },
            {
                command: "/welcome preview",
                description:
                    "Preview your current welcome message before members see it.",
            },
            {
                command: "/welcome dm",
                description:
                    "Configure the direct-message welcome feature.",
            },
            {
                command: "/welcome disable",
                description:
                    "Disable the welcome system.",
            },
            {
                command: "/welcome view",
                description:
                    "View your current welcome configuration.",
            },
        ],
    },

    {
        pluginId: "birthday",
        eyebrow: "COMMUNITY • BIRTHDAYS",
        headline: "Make their day part of the story.",
        introduction:
            "Remember the people behind your community. Birthday Tracker keeps track of member birthdays and helps your server celebrate with timezone-aware reminders, announcements, optional roles, direct messages and rewards.",
        features: [
            {
                title: "Remember the important dates",
                description:
                    "Let members register their birthdays so your community has a chance to celebrate them.",
            },
            {
                title: "Celebrate your way",
                description:
                    "Configure birthday announcements, roles, direct messages and optional rewards.",
            },
            {
                title: "Respect every timezone",
                description:
                    "Use timezone-aware birthday tracking so celebrations happen at the right time.",
            },
        ],
        commands: [
            {
                command: "/birthday list",
                description:
                    "View the birthdays currently tracked by your server.",
            },
            {
                command: "/birthday config timezone",
                description:
                    "Set the timezone used for birthday scheduling.",
            },
            {
                command: "/birthday config view",
                description:
                    "View the current birthday system configuration.",
            },
            {
                command: "/birthday view",
                description:
                    "View your registered birthday information.",
            },
            {
                command: "/birthday config announcement",
                description:
                    "Configure where and how birthday announcements are handled.",
            },
            {
                command: "/birthday config role",
                description:
                    "Configure the role given to members on their birthdays.",
            },
            {
                command: "/birthday config dm",
                description:
                    "Configure birthday direct-message settings.",
            },
            {
                command: "/birthday config prize",
                description:
                    "Configure the birthday reward.",
            },
            {
                command: "/birthday config enable",
                description:
                    "Enable the birthday system.",
            },
            {
                command: "/birthday set",
                description:
                    "Register or update your birthday.",
            },
            {
                command: "/birthday remove",
                description:
                    "Remove your registered birthday.",
            },
        ],
    },

    {
        pluginId: "confessions",
        eyebrow: "COMMUNITY • CONFESSIONS",
        headline: "Give hidden thoughts a place to speak.",
        introduction:
            "Create a space where members can share their thoughts without attaching their names publicly. Confessions gives your community an anonymous submission experience while keeping moderation in the hands of trusted staff.",
        features: [
            {
                title: "Anonymous submissions",
                description:
                    "Give members a way to submit confessions without publicly attaching their identity.",
            },
            {
                title: "Private moderation",
                description:
                    "Keep moderation decisions separate from the public confession experience.",
            },
            {
                title: "Thoughtful publishing",
                description:
                    "Choose where confessions are published and manage submissions that should not be posted.",
            },
        ],
        commands: [
            {
                command: "/confessions submit",
                description:
                    "Submit a confession anonymously.",
            },
            {
                command: "/confessionchanneladd",
                description:
                    "Add a channel where approved confessions can be published.",
            },
            {
                command: "/confessiondeclinedelete",
                description:
                    "Delete a declined confession.",
            },
        ],
    },

    {
        pluginId: "giveaway",
        eyebrow: "COMMUNITY • GIVEAWAYS",
        headline: "Turn a prize into something everyone can look forward to.",
        introduction:
            "Give your community a reason to get involved. Giveaway brings creation, eligibility settings, entry bonuses, active giveaways and history together in one interactive dashboard, so managing a giveaway feels as straightforward as participating in one.",
        features: [
            {
                title: "Create giveaways in one place",
                description:
                    "Set a title, description, prize, duration and number of winners through the interactive creation panel.",
            },
            {
                title: "Set fair entry requirements",
                description:
                    "Configure requirements such as account age, server membership duration, minimum level, booster status and required or excluded roles.",
            },
            {
                title: "Reward more than one kind of participation",
                description:
                    "Give eligible members additional entries through configured role and level bonuses.",
            },
            {
                title: "Keep management organised",
                description:
                    "View active giveaways, check their participants, cancel a giveaway when necessary and browse previous giveaways through the dashboard.",
            },
            {
                title: "Choose who can manage giveaways",
                description:
                    "Configure manager roles, bypass roles and blocked roles to control access and eligibility.",
            },
        ],
        commands: [
            {
                command: "/giveaway",
                description:
                    "Open the private Giveaway dashboard. From there, authorized managers can create giveaways, configure eligibility and entry bonuses, view active giveaways and participants, manage cancellations, and browse giveaway history.",
            },
        ],
    },

    {
        pluginId: "games",
        eyebrow: "COMMUNITY • GAMES",
        headline: "Give your community something to play.",
        introduction:
            "Bring games directly into your Discord server. From quick games of chance to longer player-versus-player challenges, Quill & Ink gives members more ways to spend time together.",
        features: [
            {
                title: "Quick to start",
                description:
                    "Give members games they can jump into without leaving Discord.",
            },
            {
                title: "Different ways to play",
                description:
                    "Choose from games that test luck, decisions, word skills and friendly competition.",
            },
            {
                title: "Connected to the economy",
                description:
                    "Supported games can use Nickel wagers and record their results for the economy's game statistics.",
            },
        ],
        commands: [
            {
                command: "/slots",
                description:
                    "Play the Quill & Ink slots game.",
            },
            {
                command: "/dice",
                description:
                    "Play the dice game.",
            },
            {
                command: "/odd-even",
                description:
                    "Play the odd-or-even game.",
            },
            {
                command: "/rps",
                description:
                    "Challenge the game to Rock Paper Scissors.",
            },
            {
                command: "/scramble",
                description:
                    "Play the word scramble game.",
            },
            {
                command: "/tictactoe",
                description:
                    "Play the tic-tac-toe game.",
            },
            {
                command: "/connectfour",
                description:
                    "Play the connect four game.",
            },
            {
                command: "/liesandties",
                description:
                    "Play the lies and ties game.",
            },
            {
                command: "/russianroulette",
                description:
                    "Play the Russian roulette game.",
            },
            {
                command: "/battleship",
                description:
                    "Play the battleship game.",
            },
            {
                command: "/duel",
                description:
                    "Challenge another member to a duel.",
            },

        ],
    },

    {
        pluginId: "tcg",
        eyebrow: "COMMUNITY • CARD GAME",
        headline: "Take your seat at the table.",
        introduction:
            "A two-player trading card game built directly into Quill & Ink. Bring a friend to the table, build your strategy around the cards you play and see how the match unfolds.",
        features: [
            {
                title: "Two-player matches",
                description:
                    "Create a table where two players can face off against each other.",
            },
            {
                title: "Cards with different effects",
                description:
                    "Use cards with different abilities and effects to shape the course of a match.",
            },
            {
                title: "Play directly in Discord",
                description:
                    "Keep the game inside your server with an interactive table and match controls.",
            },
        ],
        commands: [
            {
                command: "/tcg",
                description:
                    "Create a TCG table and begin setting up a match.",
            },
            {
                command: "/tcgremove",
                description:
                    "Remove a TCG table from its channel.",
            },
        ],
    },

    {
        pluginId: "robbery",
        eyebrow: "COMMUNITY • INTERACTIVE",
        headline: "Sometimes the biggest reward comes with a price.",
        introduction:
            "Add a little risk to your server economy. Members can attempt to steal Nickel from others, but every attempt comes with the possibility of being caught and facing a police response.",
        features: [
            {
                title: "A risky way to earn Nickel",
                description:
                    "Give members the chance to attempt robberies against other members.",
            },
            {
                title: "Police response",
                description:
                    "Let configured police members respond to robbery incidents and take part in the system's interactive challenges.",
            },
            {
                title: "More than a simple command",
                description:
                    "Bring additional games, choices and challenges into the robbery experience.",
            },
        ],
        commands: [
            {
                command: "/rob",
                description:
                    "Attempt a robbery against another member.",
            },
            {
                command: "/policeconfig",
                description:
                    "Configure the channel used for police notifications.",
            },
            {
                command: "/set-police",
                description:
                    "Assign a member to the police role in the robbery system.",
            },
        ],
    },

    {
        pluginId: "store",
        eyebrow: "COMMUNITY • STORE",
        headline: "Give your community something to spend on.",
        introduction:
            "Create a server store where members can spend Nickel on the items your community offers. Staff controls help keep the store organised without making every purchase a manual process.",
        features: [
            {
                title: "Build a server marketplace",
                description:
                    "Create a store containing the items your community can purchase.",
            },
            {
                title: "Use Nickel",
                description:
                    "Connect the store directly to Quill & Ink's economy currency.",
            },
            {
                title: "Control your staff",
                description:
                    "Manage which members and roles can help operate the store.",
            },
            {
                title: "Keep your store manageable",
                description:
                    "Edit and recover your store configuration through its management commands.",
            },
        ],
        commands: [
            {
                command: "/store setup",
                description:
                    "Set up the server store.",
            },
            {
                command: "/store edit",
                description:
                    "Edit the server store configuration or contents.",
            },
            {
                command: "/store recover",
                description:
                    "Recover the store configuration.",
            },
            {
                command: "/store staff member-add",
                description:
                    "Add a member as store staff.",
            },
            {
                command: "/store staff member-remove",
                description:
                    "Remove a member from the store staff.",
            },
            {
                command: "/store staff role-add",
                description:
                    "Add a role as store staff.",
            },
            {
                command: "/store staff role-remove",
                description:
                    "Remove a role from the store staff.",
            },
            {
                command: "/store staff member-list",
                description:
                    "View members assigned as store staff.",
            },
            {
                command: "/store staff role-list",
                description:
                    "View roles assigned as store staff.",
            },
        ],
    },

    {
        pluginId: "anchor",
        eyebrow: "COMMUNITY • MESSAGES",
        headline: "Give your important words a place to stay.",
        introduction:
            "Create persistent custom embed messages for your server. Whether it is an introduction, an information panel or an announcement, Anchor helps give important messages a more permanent home.",
        features: [
            {
                title: "Persistent messages",
                description:
                    "Create custom embed messages designed to remain useful in your server.",
            },
            {
                title: "A presentation that fits",
                description:
                    "Use custom messages to present information in a way that suits your community.",
            },
            {
                title: "Create directly from Discord",
                description:
                    "Start creating a persistent message with a single command.",
            },
        ],
        commands: [
            {
                command: "/anchor create",
                description:
                    "Create a persistent custom embed message.",
            },
        ],
    },

    {
        pluginId: "bulletin",
        eyebrow: "COMMUNITY • BULLETIN",
        headline: "Let your community decide what deserves a spotlight.",
        introduction:
            "Some messages deserve to be remembered. Bulletin gives your members a way to nominate messages and bring them into a dedicated channel where the community can revisit them.",
        features: [
            {
                title: "Community nominations",
                description:
                    "Give members a way to bring attention to messages they believe deserve a place in the bulletin.",
            },
            {
                title: "A dedicated bulletin",
                description:
                    "Keep nominated messages together in a dedicated channel.",
            },
            {
                title: "Make the system yours",
                description:
                    "Configure the channel and emoji used by the bulletin system.",
            },
        ],
        commands: [
            {
                command: "/setbulletinchannel",
                description:
                    "Set the channel used for the bulletin system.",
            },
            {
                command: "/setbulletinemoji",
                description:
                    "Set the emoji used by the bulletin system.",
            },
        ],
    },

    {
        pluginId: "opera-assistant",
        eyebrow: "COMMUNITY • AI ASSISTANT",
        headline: "Give your server a voice of its own.",
        introduction:
            "Meet Opera Assistant, Quill & Ink's AI-powered Discord companion. She can respond conversationally using knowledge configured for your server, helping members find useful answers in a more personal way.",
        features: [
            {
                title: "Natural AI conversations",
                description:
                    "Give members a conversational assistant that can respond to their questions. Start a conversation by saying 'Hey Quill' or 'Hey Ink'.",
            },
            {
                title: "Knowledge shaped by your server",
                description:
                    "Add, retrieve, list and remove server-specific knowledge used by the assistant.",
            },
            {
                title: "A companion for your community",
                description:
                    "Bring a more personal AI assistant experience into your Discord server.",
            },
        ],
        commands: [
            {
                command: "/assistant-knowledge set",
                description:
                    "Add knowledge to the server assistant.",
            },
            {
                command: "/assistant-knowledge delete",
                description:
                    "Remove stored assistant knowledge.",
            },
            {
                command: "/assistant-knowledge get",
                description:
                    "Retrieve stored assistant knowledge.",
            },
            {
                command: "/assistant-knowledge list",
                description:
                    "List the knowledge currently stored for the assistant.",
            },
            {
                command: "/assistant-personality set",
                description:
                    "Configure the assistant's personality and response style.",
            },
            {
                command: "/assistant-personality view",
                description:
                    "View the current personality and response style of the assistant.",
            }
        ],
    },

    {
        pluginId: "economy",
        eyebrow: "ECONOMY • NICKEL",
        headline: "Give your community an economy worth living in.",
        introduction:
            "Build a persistent server economy around Nickel. Members can earn, save, transfer and spend their currency, while banking, the Bank Locker and monthly earnings taxation give the system more depth than a simple wallet.",
        features: [
            {
                title: "Nickel for your community",
                description:
                    "Give members a persistent currency they can earn, hold, transfer and spend.",
            },
            {
                title: "More than a wallet",
                description:
                    "Connect everyday earnings with banking, transfers and Bank Locker deposits.",
            },
            {
                title: "A place to save",
                description:
                    "Let members deposit Nickel into the Bank Locker, with its own deposit and withdrawal rules.",
            },
            {
                title: "An economy with ongoing activity",
                description:
                    "Daily rewards, games, stores and other community systems can all connect to the wider Nickel economy.",
            },
            {
                title: "Monthly financial statistics",
                description:
                    "Track monthly gross earnings and the economy's automatic tax rotation, with unpaid tax carried forward as a debt.",
            },
        ],
        commands: [
            {
                command: "/bankinfo",
                description:
                    "View information about your server's InkBank and its available reserve.",
            },
            {
                command: "/economy earn nickel",
                description:
                    "Configure where members can earn Nickel.",
            },
            {
                command: "/economy stats",
                description:
                    "View monthly earning statistics for the server or a selected member.",
            },
            {
                command: "/economy reset",
                description:
                    "Reset the server economy. This is a significant action and should only be used when you understand its consequences.",
            },
            {
                command: "/daily",
                description:
                    "Claim your daily Nickel reward.",
            },
            {
                command: "/daily config",
                description:
                    "Configure the server's daily reward system.",
            },
            {
                command: "/give",
                description:
                    "Give Nickel to a member using the server's InkBank.",
            },
            {
                command: "/locker deposit",
                description:
                    "Deposit Nickel into the Bank Locker.",
            },
            {
                command: "/locker withdraw",
                description:
                    "Withdraw Nickel from the Bank Locker.",
            },
            {
                command: "/pay",
                description:
                    "Transfer Nickel to another member.",
            },
            {
                command: "/bank",
                description:
                    "Use the cross-server bank transfer system to move Nickel between members across servers.",
            },
            {
                command: "/leaderboard",
                description:
                    "View economy and game rankings, including wealth, earnings, wagers, wins, losses and other supported statistics.",
            },
        ],
    },

    // GLOBAL SYSTEMS — NOT PLUGINS

    {
        pluginId: "global-collaboration",
        eyebrow: "GLOBAL • COLLABORATION",
        headline: "Bring communities together, one collaboration at a time.",
        introduction:
            "Connect different Quill & Ink servers through organised collaborations. Create an invitation, share your plans, welcome participating communities and communicate through dedicated private channels.",
        features: [
            {
                title: "Create collaboration invitations",
                description:
                    "Publish an invitation describing your server, the purpose of the collaboration, your plan, duration, prize or reward, and expected contribution.",
            },
            {
                title: "Choose your collaboration limits",
                description:
                    "Set an invitation expiry period and the maximum number of participating servers.",
            },
            {
                title: "Controlled participation",
                description:
                    "Server administrators and members with Manage Server permission can create and join collaboration invitations on behalf of their servers.",
            },
            {
                title: "Dedicated private channels",
                description:
                    "Participating servers receive private collaboration channels where authorised participants can communicate.",
            },
            {
                title: "Cross-server communication",
                description:
                    "Messages sent in an active collaboration channel are relayed to the other participating servers, making coordination easier.",
            },
            {
                title: "Time-limited invitations",
                description:
                    "Invitations automatically expire when their configured expiry time is reached. Expired invitations can no longer accept participants.",
            },
        ],
        commands: [
            {
                command: "/collab",
                description:
                    "Create and publish a collaboration invitation. Configure the server name, description, purpose, plan, duration, prize, contribution, expiry period and maximum participating servers.",
            },
        ],
    },

    {
        pluginId: "inkbank",
        eyebrow: "GLOBAL • SERVER ECONOMY",
        headline: "Every community has a reserve of its own.",
        introduction:
            "Every Quill & Ink server has its own InkBank, providing a shared reserve for that server's economy. Its allocations are funded through the shared Quill Bank rather than being independently minted by each server.",
        features: [
            {
                title: "A dedicated reserve for every server",
                description:
                    "Each server receives its own InkBank, keeping its economy reserve separate from the reserves of other servers.",
            },
            {
                title: "Member-based allocation",
                description:
                    "The initial server allocation is based on its membership, with 10,000 Nickel allocated for each member.",
            },
            {
                title: "New members contribute to the reserve",
                description:
                    "When a new member joins a server, 10,000 Nickel is allocated to that server's InkBank through the shared Quill Bank.",
            },
            {
                title: "Departures return Nickel",
                description:
                    "When a member leaves, up to 10,000 Nickel is returned from the server's InkBank to the shared Quill Bank. Any shortfall is tracked separately.",
            },
            {
                title: "A recovery period for returning members",
                description:
                    "Eligible wallet and locker balances are preserved for three months after a member leaves. If they return within that period, those balances can be restored.",
            },
            {
                title: "Unclaimed funds return to the shared reserve",
                description:
                    "After the three-month recovery period, unclaimed departed-member wallet and locker funds expire and return to the Quill Bank.",
            },
        ],
        commands: [
            {
                command: "/globalleaderboard",
                description:
                    "View the global server wealth leaderboard, including server InkBank balances and the shared Quill Bank reserve.",
            },
        ],
    },

    {
        pluginId: "community-network",
        eyebrow: "GLOBAL • COMMUNITY",
        headline: "Give your community a place to be discovered.",
        introduction:
            "Connect Discord communities through a shared server discovery platform. Explore participating servers, introduce your own community to new people, and help others find places where they belong.",
        features: [
            {
                title: "Discover communities",
                description:
                    "Explore publicly listed Discord servers on the Quill & Ink website and find communities that match your interests.",
            },
            {
                title: "Submit your server",
                description:
                    "Server owners, Administrators and members with Manage Server permission can submit their Discord server to the Community Network for review.",
            },
            {
                title: "Public server listings",
                description:
                    "Approved servers appear on the Community Network page, where visitors can discover their communities and explore their listings.",
            },
            {
                title: "Direct server invitations",
                description:
                    "Visitors can use a server's available Discord invite to join a community they are interested in.",
            },
            {
                title: "Application tracking",
                description:
                    "Check the status of your server submission and view any review notes directly through Discord.",
            },
            {
                title: "Resubmit rejected applications",
                description:
                    "If an application is rejected, eligible server staff can make the necessary changes and submit it again.",
            },
            {
                title: "Globally available commands",
                description:
                    "Community commands are globally available and cannot be disabled, making the Community Network accessible to participating servers.",
            },
        ],
        commands: [
            {
                command: "/community add",
                description:
                    "Submit your Discord server to the Community Network for review. An optional invite_url can be provided if automatic invite creation fails.",
            },
            {
                command: "/community view",
                description:
                    "View your server's Community Network application status, submission details and any available review notes.",
            },
        ],
    },

    {
        pluginId: "automod",
        eyebrow: "MODERATION • PROTECTION",
        headline: "Let your server protect itself.",
        introduction:
            "Automatic moderation tools designed to help communities handle unwanted content and maintain a safer everyday environment. Set up protection that can respond to problems even when staff are not watching every channel.",
        features: [
            {
                title: "Automatic protection",
                description:
                    "Let configured moderation rules respond to unwanted activity without requiring staff to watch every message.",
            },
            {
                title: "Less repetitive work",
                description:
                    "Reduce the amount of routine moderation your staff needs to handle manually.",
            },
            {
                title: "Part of your moderation layer",
                description:
                    "Use automatic protection alongside Quill & Ink's other moderation systems.",
            },
        ],
        commands: [],
    },

    {
        pluginId: "logging",
        eyebrow: "MODERATION • LOGGING",
        headline: "Keep a record of what happens.",
        introduction:
            "Important things happen in a server every day. Logging gives staff a place to review configured server and moderation events, making it easier to understand what happened when something needs attention.",
        features: [
            {
                title: "Know what happened",
                description:
                    "Keep useful records of important events happening across your server.",
            },
            {
                title: "Choose your logging setup",
                description:
                    "Configure the channel used for your server's logging output.",
            },
            {
                title: "Better moderation visibility",
                description:
                    "Give your staff a clearer history when investigating server activity.",
            },
        ],
        commands: [
            {
                command: "/logging set",
                description:
                    "Configure where logging messages are sent.",
            },
            {
                command: "/logging disable",
                description:
                    "Disable the logging system.",
            },
            {
                command: "/logging view",
                description:
                    "View the current logging configuration.",
            },
        ],
    },

    {
        pluginId: "moderation",
        eyebrow: "MODERATION • SERVER MANAGEMENT",
        headline: "Keep order without losing the human side.",
        introduction:
            "A collection of everyday moderation and server-management tools for handling members, messages, channels, warnings and timeouts. Keep common staff actions close at hand when your community needs them.",
        features: [
            {
                title: "Everyday moderation",
                description:
                    "Handle common moderation actions from a single system.",
            },
            {
                title: "Keep a clear record",
                description:
                    "Use cases, warnings and moderation logs to keep staff actions organised.",
            },
            {
                title: "Control your server",
                description:
                    "Manage messages, channels, slowmode, locks and member access when needed.",
            },
        ],
        commands: [
            {
                command: "/setmodlogs",
                description:
                    "Configure the channel where moderation logs are sent.",
            },
            {
                command: "/case",
                description:
                    "View a moderation case.",
            },
            {
                command: "/ban",
                description:
                    "Ban a member from the server.",
            },
            {
                command: "/unban",
                description:
                    "Remove a member's server ban.",
            },
            {
                command: "/kick",
                description:
                    "Kick a member from the server.",
            },
            {
                command: "/warn",
                description:
                    "Issue a warning to a member.",
            },
            {
                command: "/warnings",
                description:
                    "View a member's warnings.",
            },
            {
                command: "/clearwarnings",
                description:
                    "Clear a member's warnings.",
            },
            {
                command: "/timeout",
                description:
                    "Temporarily restrict a member from interacting in the server.",
            },
            {
                command: "/untimeout",
                description:
                    "Remove a member's timeout.",
            },
            {
                command: "/lock",
                description:
                    "Lock a channel to prevent regular members from sending messages.",
            },
            {
                command: "/unlock",
                description:
                    "Unlock a previously locked channel.",
            },
            {
                command: "/purge",
                description:
                    "Bulk-delete messages from a channel.",
            },
            {
                command: "/slowmode",
                description:
                    "Configure the delay between messages in a channel.",
            },
        ],
    },

    {
        pluginId: "tickets",
        eyebrow: "MODERATION • SUPPORT",
        headline: "Give every problem a proper door.",
        introduction:
            "A simple support ticket system that gives members a private way to ask for help while keeping the process organised for staff.",
        features: [
            {
                title: "Private support",
                description:
                    "Give members a dedicated place to discuss issues that should not happen in public channels.",
            },
            {
                title: "A simple workflow",
                description:
                    "Keep ticket creation and closing straightforward for members and staff.",
            },
            {
                title: "Built into Discord",
                description:
                    "Handle support without sending your community to another platform.",
            },
        ],
        commands: [
            {
                command: "/ticket set channel",
                description:
                    "Create a support ticket panel in the specified channel.",
            },
            {
                command: "/ticket basic manage",
                description:
                    "Manage roles and members for Basic Tickets.",
            },
        ],
    },

    {
        pluginId: "premium-tickets",
        eyebrow: "MODERATION • PREMIUM SUPPORT",
        headline: "Build a support system around your community.",
        introduction:
            "Advanced private support tickets with persistent configuration for categories, staff roles and individual staff members. Give your support team a more organised way to handle different kinds of requests.",
        features: [
            {
                title: "Structured support",
                description:
                    "Organise support around configurable ticket categories.",
            },
            {
                title: "Flexible staff access",
                description:
                    "Control ticket access using both staff roles and individual members.",
            },
            {
                title: "Persistent configuration",
                description:
                    "Keep your support setup configured for the way your server operates.",
            },
        ],
        commands: [
            {
                command: "/premium-ticket setup",
                description:
                    "Set up the channel where the Premium Tickets panel is created.",
            },
            {
                command: "/premium-ticket category add",
                description:
                    "Add a ticket category.",
            },
            {
                command: "/premium-ticket category remove",
                description:
                    "Remove a ticket category.",
            },
            {
                command: "/premium-ticket category list",
                description:
                    "List the configured ticket categories.",
            },
            {
                command: "/premium-ticket staff role add",
                description:
                    "Add a staff role to the Premium Tickets system.",
            },
            {
                command: "/premium-ticket staff role remove",
                description:
                    "Remove a staff role from the Premium Tickets system.",
            },
            {
                command: "/premium-ticket staff role list",
                description:
                    "List the staff roles configured for Premium Tickets.",
            },
            {
                command: "/premium-ticket staff member add",
                description:
                    "Add an individual staff member to the Premium Tickets system.",
            },
            {
                command: "/premium-ticket staff member remove",
                description:
                    "Remove an individual staff member from the Premium Tickets system.",
            },
            {
                command: "/premium-ticket staff member list",
                description:
                    "List the individual staff members configured for Premium Tickets.",
            },
        ],
    },

    {
        pluginId: "auto-roles",
        eyebrow: "MODERATION • ROLES",
        headline: "Give new members a place to start.",
        introduction:
            "Automatically assign configured roles to members when they join your server, with simple controls for managing the setup.",
        features: [
            {
                title: "Automatic role assignment",
                description:
                    "Give members configured roles without requiring staff to assign them manually.",
            },
            {
                title: "Simple configuration",
                description:
                    "Set, view and disable the automatic role system directly from Discord.",
            },
            {
                title: "Consistent onboarding",
                description:
                    "Make sure new members receive the roles your server expects them to have.",
            },
        ],
        commands: [
            {
                command: "/autorole set",
                description:
                    "Set the role automatically assigned to members.",
            },
            {
                command: "/autorole disable",
                description:
                    "Disable automatic role assignment.",
            },
            {
                command: "/autorole view",
                description:
                    "View the current automatic role configuration.",
            },
        ],
    },

    {
        pluginId: "pressure",
        eyebrow: "COMMUNITY • PREMIUM GAME",
        headline: "Put something on the line.",
        introduction:
            "A multiplayer wagered card game for Quill & Ink, built around competitive play and stakes between players. Create a table and bring your opponents together for a match.",
        features: [
            {
                title: "Multiplayer competition",
                description:
                    "Bring multiple players together for a competitive card-game experience.",
            },
            {
                title: "Put something at stake",
                description:
                    "Use wagers to give matches an additional layer of tension.",
            },
            {
                title: "Play inside Discord",
                description:
                    "Create a persistent game table in a text channel for participating players.",
            },
        ],
        commands: [
            {
                command: "/pressure",
                description:
                    "Create a persistent table in a text channel where players can join.",
            },
            {
                command: "/pressure remove",
                description:
                    "Remove a persistent table from a text channel.",
            },
        ],
    },

    {
        pluginId: "voice",
        eyebrow: "COMMUNITY • VOICE",
        headline: "Give conversations a room of their own.",
        introduction:
            "Temporary voice channel management for Quill & Ink. Members can create voice spaces when they need them, instead of filling the server with permanent channels that often sit empty.",
        features: [
            {
                title: "Temporary voice spaces",
                description:
                    "Let members create temporary voice channels when they need a place to talk.",
            },
            {
                title: "Simple member experience",
                description:
                    "Members can join the designated creation channel to start their own temporary voice space.",
            },
            {
                title: "Keep voice channels flexible",
                description:
                    "Create one voice channel named 'Create Voice Channel' and let Quill & Ink manage the temporary channels.",
            },
        ],
        commands: [],
    },

    {
        pluginId: "summon",
        eyebrow: "MODERATION • SUMMON",
        headline: "Bring the right people into a private conversation.",
        introduction:
            "Sometimes a moderation issue needs a conversation rather than a public warning. Summon lets staff bring a member into a private, temporary thread to discuss an issue, while restricting their access to other channels for the duration of the session.",
        features: [
            {
                title: "Private summon threads",
                description:
                    "Create a private thread where moderators can discuss an issue directly with a summoned member.",
            },
            {
                title: "Temporary access restrictions",
                description:
                    "During an active session, the summoned member is restricted from other server channels and can access the private session thread.",
            },
            {
                title: "A controlled way to end the session",
                description:
                    "Retrieve a member when the discussion is finished and restore their previous channel permissions.",
            },
        ],
        commands: [
            {
                command: "/summon-channel",
                description:
                    "Configure the parent text channel used for private Summon threads.",
            },
            {
                command: "/summon user",
                description:
                    "Start a private moderation session with a member, optionally providing a reason.",
            },
            {
                command: "/summon retrieve",
                description:
                    "End a member's active summon session and restore their permissions.",
            },
        ],
    },

    {
        pluginId: "verification",
        eyebrow: "MODERATION • MEMBER SECURITY",
        headline: "Make sure new arrivals are really here to join.",
        introduction:
            "Give new members a simple verification step before they can access the rest of your server. Verification uses image-based CAPTCHA challenges and manages the Unverified role and channel permissions for you.",
        features: [
            {
                title: "Image-based verification",
                description:
                    "Ask new members to complete a CAPTCHA challenge before they are treated as verified members.",
            },
            {
                title: "Automatic role management",
                description:
                    "Create and manage an Unverified role that is assigned to members who still need to complete verification.",
            },
            {
                title: "Control channel access",
                description:
                    "Configure channel permissions so unverified members are restricted while they complete the challenge.",
            },
            {
                title: "Restore your previous setup",
                description:
                    "Keep a permission snapshot so disabling verification can restore the previous channel permission configuration.",
            },
        ],
        commands: [
            {
                command: "/verification set",
                description:
                    "Configure the text channel where new members will complete verification.",
            },
            {
                command: "/verification status",
                description:
                    "View the current verification configuration.",
            },
            {
                command: "/verification reset",
                description:
                    "Recreate the verification message in the configured channel.",
            },
            {
                command: "/verification disable",
                description:
                    "Disable verification and restore the saved channel permissions.",
            },
        ],
    },

    {
        pluginId: "antiraid",
        eyebrow: "MODERATION • RAID PROTECTION",
        headline: "Be ready before a raid reaches your community.",
        introduction:
            "A sudden wave of suspicious joins can disrupt an otherwise peaceful server. Anti-Raid watches join activity and can respond when the configured threshold is reached, helping your staff contain coordinated raids and protect the aftermath.",
        features: [
            {
                title: "Detect unusual join activity",
                description:
                    "Set how many members must join within a chosen time window before the system treats the activity as a possible raid.",
            },
            {
                title: "Choose your response",
                description:
                    "Configure whether detected raid members should be kicked, banned or quarantined.",
            },
            {
                title: "Protect the aftermath",
                description:
                    "Keep an aftermath protection period active after a detected raid, with its own response for further suspicious joins.",
            },
            {
                title: "Use a dedicated quarantine role",
                description:
                    "Configure a server role for the quarantine response when you want to restrict suspicious members instead of immediately removing them.",
            },
            {
                title: "Stay in control",
                description:
                    "Enable or disable protection and check the current configuration through the Anti-Raid status view.",
            },
        ],
        commands: [
            {
                command: "/antiraid enable",
                description:
                    "Activate Anti-Raid protection using the server's saved configuration.",
            },
            {
                command: "/antiraid disable",
                description:
                    "Deactivate Anti-Raid protection.",
            },
            {
                command: "/antiraid status",
                description:
                    "View the current Anti-Raid configuration and protection status.",
            },
            {
                command: "/antiraid configure",
                description:
                    "Set the join threshold, detection window, aftermath duration, and responses for detected raids and aftermath activity.",
            },
            {
                command: "/antiraid quarantine-role",
                description:
                    "Choose the role used when Anti-Raid is configured to quarantine suspicious members.",
            },
        ],
    },

    {
        pluginId: "boosters",
        eyebrow: "COMMUNITY • SERVER BOOSTERS",
        headline: "Make every boost feel appreciated.",
        introduction:
            "A server boost is a way someone chooses to support your community. Booster Perks helps you recognise that support with automatic roles, milestone rewards, boost history and animated booster cards.",
        features: [
            {
                title: "Welcome your boosters",
                description:
                    "Automatically assign a configured role when a member boosts your server.",
            },
            {
                title: "Reward long-term support",
                description:
                    "Create boost-duration milestones and grant roles when members reach them. Rewards can also be configured with a duration.",
            },
            {
                title: "Choose what happens when a boost ends",
                description:
                    "Configure whether the automatic booster role should be retained after a member stops boosting.",
            },
            {
                title: "Give every boost a little celebration",
                description:
                    "Post animated booster cards in a channel of your choice, showing the member's boost history and leaderboard position.",
            },
            {
                title: "Keep track of support",
                description:
                    "View a member's boosting history and see how your server's boosters rank by their total boost duration.",
            },
        ],
        commands: [
            {
                command: "/booster setup",
                description:
                    "Initialize the server's Booster Perks configuration.",
            },
            {
                command: "/booster config enabled",
                description:
                    "Enable or disable booster features for your server.",
            },
            {
                command: "/booster config role",
                description:
                    "Choose the role automatically given to active boosters.",
            },
            {
                command: "/booster config role-clear",
                description:
                    "Remove the configured automatic booster role.",
            },
            {
                command: "/booster config retain-role",
                description:
                    "Choose whether the automatic booster role remains after a member stops boosting.",
            },
            {
                command: "/booster config card-channel",
                description:
                    "Choose where animated booster cards are posted.",
            },
            {
                command: "/booster config card-channel-clear",
                description:
                    "Clear the configured booster card channel.",
            },
            {
                command: "/booster config view",
                description:
                    "View the current Booster Perks configuration.",
            },
            {
                command: "/booster rewards add",
                description:
                    "Create or update a role reward for a boost-duration milestone, with an optional reward duration.",
            },
            {
                command: "/booster rewards remove",
                description:
                    "Remove a configured boost milestone reward.",
            },
            {
                command: "/booster rewards list",
                description:
                    "View the boost milestone rewards configured for your server.",
            },
            {
                command: "/booster view",
                description:
                    "View a member's boosting history. If no member is selected, view your own.",
            },
            {
                command: "/booster preview",
                description:
                    "Preview the booster card for a selected member.",
            },
            {
                command: "/booster leaderboard",
                description:
                    "View the server's booster leaderboard.",
            },
        ],
    },

    {
        pluginId: "honeypot",
        eyebrow: "MODERATION • SERVER SECURITY",
        headline: "A quiet trap for accounts that should not be here.",
        introduction:
            "Some channels are best left untouched by ordinary members. Honeypot lets you designate a channel as a security trap: when an account sends a message there, the system treats it as a trigger and attempts to remove the account from your server.",
        features: [
            {
                title: "Designate a Honeypot channel",
                description:
                    "Choose a channel that acts as a security trap for accounts that should not be posting there.",
            },
            {
                title: "Automatic response",
                description:
                    "When someone triggers the Honeypot, the system attempts to delete the message and ban the account.",
            },
            {
                title: "Guild-specific cleanup",
                description:
                    "After a successful ban, the system attempts to clean up data associated with that member in the affected server.",
            },
            {
                title: "Incident records",
                description:
                    "Record Honeypot incidents so staff can review what happened and whether the response succeeded.",
            },
        ],
        commands: [
            {
                command: "/honeypot set",
                description:
                    "Choose the channel that will act as your server's Honeypot.",
            },
            {
                command: "/honeypot remove",
                description:
                    "Remove the current Honeypot configuration.",
            },
        ],
    },

    {
        pluginId: "invites",
        eyebrow: "COMMUNITY • INVITE TRACKING",
        headline: "Give every invitation a story of its own.",
        introduction:
            "Recognise the members who help your community grow. Invite Tracker keeps track of invitations and their results, helps identify who invited a new member, and gives you ways to reward people who reach invite milestones.",
        features: [
            {
                title: "Know who brought someone in",
                description:
                    "Track server invitations and attribute new member joins to the member who invited them when the invitation can be identified.",
            },
            {
                title: "Recognise your community builders",
                description:
                    "View invite statistics and see which members have brought the most people into your server.",
            },
            {
                title: "Reward invite milestones",
                description:
                    "Configure role rewards for members who reach chosen successful-invite thresholds. Rewards can be permanent or time-limited.",
            },
            {
                title: "Preview invite cards",
                description:
                    "Preview an invite card using two server members before using the card experience.",
            },
        ],
        commands: [
            {
                command: "/invites reward add",
                description:
                    "Create or update a role reward for a successful-invite milestone, with an optional duration.",
            },
            {
                command: "/invites reward remove",
                description:
                    "Remove a configured invite milestone reward.",
            },
            {
                command: "/invites reward list",
                description:
                    "View the invite milestone rewards configured for your server.",
            },
            {
                command: "/invites leaderboard",
                description:
                    "View the server's top inviters.",
            },
            {
                command: "/invites preview",
                description:
                    "Preview an invite card using a selected inviter and invited member.",
            },
        ],
    },
];
