
# 5. Leaderboards

Quill & Ink v2.0.0 includes server-level and global leaderboard
commands, alongside the booster and invite leaderboards.

## 5.1 Server leaderboard

**Command:**

``` text
/leaderboard category:<category>
```

The command provides these categories:

  ---------------------------------------------------------------------
  Category                           What it ranks
  ---------------------------------- ----------------------------------
  `leveling`                         Members by total XP.

  `richest`                          Members by server wallet plus Bank
                                     Locker balance.

  `most_wagered`                     Members by total Nickel wagered
                                     during the current month.

  `biggest_winner`                   Members by summed net game result
                                     during the current month.

  `most_games`                       Members by count of recorded game
                                     wager results during the current
                                     month.

  `most_wins`                        Members by recorded wins during
                                     the current month.

  `most_losses`                      Members by recorded losses during
                                     the current month.

  `game_winnings`                    Members ranked by net winnings for
                                     a selected game during the current
                                     month.

  `game_losses`                      Members ranked by losses for a
                                     selected game during the current
                                     month.

  `game_draws`                       Members ranked by draw count for a
                                     selected game during the current
                                     month.

  `top_earners`                      Members by gross Nickel earned
                                     during the current month.
  ---------------------------------------------------------------------

### How it works

-   The command displays **10 entries per page**.
-   Game-specific categories use game types with records in the current
    month.
-   The person who opened the leaderboard controls its pagination.
-   Leveling is based on total XP and is not restricted to the current
    month.
-   The Richest category adds a member's server wallet and Bank Locker
    balance. It does not include the global Opera Card balance in this
    category.
-   Top Earners uses gross monthly earnings, before tax deductions.
-   Game categories are based on recorded game-wager results. A game
    must produce the relevant records to appear in wager-based rankings.

### Important data note

The game-wager leaderboard categories depend on `GameWagerRecord` data.
In this source snapshot, Scrambles does not call the qualifying-wager
recording path, so it should not be assumed to appear in the
wager-derived game leaderboards.

## 5.2 Global server wealth leaderboard

**Command:**

``` text
/globalleaderboard
```

This command ranks servers rather than individual members.

It displays:

-   Server names and their InkBank balances.
-   The global Quill Bank balance.
-   Total server wealth, calculated from the server InkBank balances.
-   An estimated allocation count using **10,000 Nickel per
    allocation**.

The allocation count is a calculation based on the bank balance; it is
not a verified count of the server's actual members.

The command displays **8 servers per page**. Only servers currently
available in the bot's guild cache are shown as individual ranking
entries, while the total server-wealth calculation is based on the
stored InkBank records.

## 5.3 Booster leaderboard

**Command:**

``` text
/booster leaderboard
```

Ranks members by their total recorded boost duration in that server. It
includes completed and ongoing boost periods and displays **20 members
per page**.

This command requires Premium access.

## 5.4 Invite leaderboard

**Command:**

``` text
/invites leaderboard
```

Ranks inviters by tracked successful invitations. By default, invitees
who have left the server are not included in the active-member count.
The command displays **20 inviters per page**, with the service result
capped at 25 entries.

This command requires Premium access.

## 5.5 Permissions

-   `/leaderboard` and `/globalleaderboard` are member-facing commands
    and do not require `Manage Server`.
-   `/booster leaderboard` and `/invites leaderboard` require Premium
    because their parent commands are Premium-gated.
-   All leaderboard commands require the relevant plugin/system to be
    available and the database to be operational.
