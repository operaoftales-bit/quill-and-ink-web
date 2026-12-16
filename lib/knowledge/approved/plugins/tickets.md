---
plugin_id: tickets
documentation_version: 2
access: basic-free
premium: false
review_status: source-grounded
source_root: src/plugins/tickets
---

# Tickets

**Access classification:** Basic/free.

**Basis:** The Basic Tickets implementation is registered under the `tickets` plugin ID. It uses its own `BASIC` panel tier and separate staff configuration. Premium Tickets is a separate plugin and is not part of this implementation.

## Overview

A simple support ticket system that lets server members create private support threads through a ticket panel. Each ticket is accessible to its creator and the configured Basic Ticket staff.

The system supports one active Basic Ticket panel per server, one configured staff role, and one individually configured staff member.

## User-facing commands

### `/ticket`

**Defined in:** `src/plugins/tickets/commands/TicketCommand.ts`

Manage the Basic Tickets system.

**Permission requirements:**
- Must be used inside a server.
- Requires the Tickets plugin to be enabled in that server.
- Both subcommands require the Discord `Manage Server` permission (`ManageGuild`).

**Subcommands:**

- `/ticket set channel`
  - Creates the Basic Ticket panel in the selected text channel.
  - Only one active Basic Ticket panel can exist per server.
  - The bot checks for `View Channel`, `Send Messages`, and `Embed Links` permissions in the selected channel.

- `/ticket basic manage`
  - Opens the Basic Ticket staff management dashboard.
  - Displays the currently configured staff role and individual staff member.
  - Provides controls to add or remove the configured role and member.
  - Staff configuration changes require `Manage Server`.

## Ticket panel and creation workflow

- The panel contains a **Create Ticket** button.
- Clicking the button creates a private thread under the configured panel channel.
- The ticket creator is added to the private thread.
- The configured Basic Ticket staff member is added when configured.
- Members belonging to the configured Basic Ticket staff role are added when possible.
- Staff-member addition failures are logged; they do not automatically cancel ticket creation.
- Each Basic Ticket is stored with `categoryId: null`, keeping it separate from Premium category-based tickets.
- A member cannot have another open Basic Ticket in the same server.
- The bot posts a welcome message in the new thread with a **Close Ticket** button.
- If ticket initialization fails, the implementation attempts to clean up the newly created thread and ticket record.

## Ticket closure workflow

- Tickets are closed through the **Close Ticket** button inside the ticket thread.
- The ticket creator or an authorized Basic Ticket staff member can close the ticket.
- Other members cannot close the ticket through this interaction.
- The bot sends a closure notice, locks and archives the private thread, and records the closure in the database.
- The ticket record is updated with its closed status, closure timestamp, and the ID of the member who closed it.

## Staff configuration

Basic Tickets supports two separate staff assignments:

1. **Staff role:** One configured server role. Members with this role are treated as Basic Ticket staff.
2. **Staff member:** One individually configured server member.

Both are stored independently from the Premium Tickets staff configuration.

The management dashboard allows administrators with `Manage Server` permission to add or remove either assignment.

## Required Discord permissions and setup

### Server setup

- Enable the Tickets plugin for the server.
- Configure a text channel using `/ticket set channel`.
- Configure a staff role and/or individual staff member using `/ticket basic manage`.

### Bot permissions

The panel creation service checks for:
- View Channel
- Send Messages
- Embed Links

For the full ticket workflow, the bot also needs the relevant permissions to create and manage private threads, add members to threads, send messages, and lock and archive threads.

The bot's role hierarchy and channel-specific permissions must also permit these actions.

### Required intents

- `Guilds`
- `GuildMembers` — used for fetching server members and resolving configured staff.

## Separation from Premium Tickets

- Basic Tickets uses plugin ID `tickets`.
- Premium Tickets uses a separate plugin ID and implementation.
- Basic panels are stored with `tier: "BASIC"`.
- Basic staff assignments use `BasicTicketStaffRole` and `BasicTicketStaffMember`.
- Basic tickets use `categoryId: null`.
- Premium categories, staff assignments, and ticket workflows are not managed by this plugin.

## Database models used

- `TicketPanel`
- `Ticket`
- `BasicTicketStaffRole`
- `BasicTicketStaffMember`

The shared `TicketPanel` and `Ticket` models support both Basic and Premium ticket implementations.

## Source inventory

- `src/plugins/tickets/TicketsPlugin.ts`
- `src/plugins/tickets/commands/TicketCommand.ts`
- `src/plugins/tickets/BasicTicketPanelService.ts`
- `src/plugins/tickets/BasicTicketStaffService.ts`
- `src/plugins/tickets/BasicTicketLifecycleService.ts`
- `src/plugins/tickets/BasicTicketDashboard.ts`
- `src/plugins/tickets/BasicTicketInteractionHandler.ts`

## Documentation confidence notes

- This documentation reflects the current Basic Tickets implementation supplied during development.
- Command names and workflows are based on the current slash command and service implementation.
- Premium Tickets is documented separately and should not be described as part of the Basic Tickets plugin.
- Required runtime permissions are described according to the operations performed; not every permission is explicitly checked before each operation.
- No live Discord server or deployed environment was queried.