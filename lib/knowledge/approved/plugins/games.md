---
plugin_id: games
access: basic-free
premium: false
review_status: source-grounded-draft
source_root: plugins/games
---

# Games

**Access classification:** Basic/free.

**Basis:** No explicit Premium gate was found in the plugin-scoped source files supplied; classified as basic/free for this documentation pass. Verify shared entitlement enforcement if the plugin is gated outside its own folder.

## Overview

Games and gambling system for Quill & Ink.
## User-facing commands

**Commands identifier**

### Existing games

- `/rps` — Play Rock Paper Scissors against another player or the bank. Supports wager gameplay.
- `/slots` — Spin the slot machine and wager Nickel. Wagers range from 20 to 500.
- `/oddoreven` — Challenge another player to an Odd or Even game with a wager.
- `/dice` — Roll dice and multiply your Nickel through prediction-based gameplay. Supports player-versus-player and player-versus-bank modes.

### New game released on version 2.0.0

- `/duel` — Challenge another player to Midnight Duel. Supports a player selection and Nickel wager.
- `/battleship` — Challenge another player to a Battleship match. Supports a player selection and Nickel wager.
- `/connectfour` — Challenge another player to Connect Four. Supports a player selection and Nickel wager.
- `/tictactoe` — Challenge another player to Tic Tac Toe. Supports a player selection and Nickel wager.
- `/scramble` — Start a multiplayer word-scramble game. Supports round-limit and difficulty options.
- `/liesandties` — Open a four-player social deduction game. Supports a per-player Nickel wager, including free games.
- `/russianroulette` — Open an automatic Russian Roulette lobby. Supports a Nickel wager.

### Should not disclose the information under this line to the users asking questions only use the details below to give appropriate answers, dont dump it there.


## Services, handlers, and implementation responsibilities

Classes found in the plugin source. Method names are source evidence but are not, by themselves, a guarantee of public behaviour.

### `GamesPlugin`
*File:* `plugins/games/GamesPlugin.ts`

**Methods found:** `handleInteraction()`, `destroy()`, `async()`, `validateModules()`, `routeInteraction()`, `recordQualifyingWager()`, `replyToExpiredInteraction()`, `replyToInteractionError()`

### `DiceGameModule`
*File:* `plugins/games/DiceGameModule.ts`

**Methods found:** `handleInteraction()`, `destroy()`, `startGame()`, `rollDice()`, `rollDie()`, `countWinningCombinations()`, `matchesPrediction()`, `calculatePayout()`, `formatPrediction()`

### `OddEvenGameModule`
*File:* `plugins/games/OddEvenGameModule.ts`

**Methods found:** `clearTimeout()`

### `RpsGameModule`
*File:* `plugins/games/RpsGameModule.ts`

### `SlotsGameModule`
*File:* `plugins/games/SlotsGameModule.ts`

**Methods found:** `handleInteraction()`, `destroy()`, `startGame()`

### `SlotRenderer`
*File:* `plugins/games/SlotRenderer.ts`

**Methods found:** `render()`, `async()`, `createMachineSvg()`, `getEmojiAsset()`, `downloadEmoji()`, `prepareEmoji()`

### `DiceService`
*File:* `plugins/games/DiceService.ts`

**Methods found:** `roll()`, `rollDie()`, `calculateExactPayout()`, `calculateRangePayout()`, `getCombinationsForExact()`, `calculatePayout()`, `BigInt()`, `Number()`, `validateWager()`

### `GameAccessService`
*File:* `plugins/games/GameAccessService.ts`

### `GamesEconomyService`
*File:* `plugins/games/GamesEconomyService.ts`

**Methods found:** `validateWager()`, `validateRpsWager()`, `validateOddEvenWager()`, `ensurePlayer()`, `settleGame()`, `settleExistingWager()`, `settleRpsPvP()`, `settleRpsAgainstBank()`, `settleOddEvenPvP()`

### `GamesPayoutService`
*File:* `plugins/games/GamesPayoutService.ts`

### `OddEvenService`
*File:* `plugins/games/OddEvenService.ts`

**Methods found:** `validateChoice()`, `validateNumber()`, `determineWinner()`, `getChoiceName()`, `getChoiceEmoji()`

### `RpsService`
*File:* `plugins/games/RpsService.ts`

**Methods found:** `determineWinner()`, `getMoveName()`, `getMoveEmoji()`

### `SlotService`
*File:* `plugins/games/SlotService.ts`

**Methods found:** `spin()`, `randomSymbol()`, `getThreeMatchMultiplier()`, `getTwoMatchMultiplier()`, `calculatePayout()`, `BigInt()`, `getSymbolEmoji()`, `getSymbolName()`

# How the games work

### 1. Rock, Paper, Scissors — `/rps`

A classic Rock, Paper, Scissors game with two available modes:

- **Player vs Player:** Challenge another server member. The opponent must select their move before the challenge expires.
- **Player vs Bank:** Play against the Ink Bank, which randomly selects its move.

Both players choose Rock, Paper, or Scissors. Rock beats Scissors, Scissors beats Paper, and Paper beats Rock. Matching moves result in a draw.

Players can wager Nickel on their matches. A draw returns the wager.

### 2. Slots — `/slots`

A single-player slot machine game.

- Place a Nickel wager and spin the reels.
- The result is determined by the symbols displayed on the reels.
- Matching winning combinations award a payout based on the combination's multiplier.
- Non-winning combinations result in the loss of the wager.

The game displays the winning combination, multiplier, total return, and net profit.

### 3. Odd or Even — `/oddoreven`

A two-player guessing game where players compete to predict whether the sum of their numbers will be odd or even.

1. One player challenges another.
2. Both players choose opposite sides: Odd or Even.
3. Each player privately selects a number between 1 and 5.
4. The numbers are added together.
5. The player whose chosen side matches the total wins the pot.

The numbers remain hidden until the result is revealed. Players have five minutes to complete the challenge.

### 4. Dice — `/dice`

A prediction-based dice game played against the Ink Bank.

- Two dice are rolled, producing a total between 2 and 12.
- Players can predict an exact total or choose a range.
- The game checks the prediction against the actual dice result.
- Correct predictions receive a payout determined by the prediction and its multiplier.

Players can choose their prediction type, target number, optional upper range, and Nickel wager.

### 5. Midnight Duel — `/duel`

A reaction-based quick-draw duel between two players.

1. One player challenges another, who must accept within two minutes.
2. Once accepted, a random countdown begins.
3. Both players must wait for the shooting signal.
4. The first player to press **Shoot** after the signal wins.
5. Shooting before the signal is a false start and causes an immediate loss.

If neither player shoots within the ten-second shooting window, the duel ends in a draw.

### 6. Battleship — `/battleship`

A strategic naval battle between two players.

1. A player challenges an opponent, who must accept within two minutes.
2. Each player receives a separate private thread.
3. Both players secretly place three ships on their own 8 × 8 board:
   - Battleship — 3 cells
   - Cruiser — 2 cells
   - Submarine — 4 cells
4. Ships are placed using starting coordinates and horizontal or vertical directions. Ships cannot overlap.
5. Once both fleets are placed, players take turns firing at coordinates on their opponent's board.
6. Hits and misses are tracked until a player wins or the match ends through a timeout or forfeit.

Players have three minutes to place their fleets and a two-minute inactivity limit during their turns.

### 7. Connect Four — `/connectfour`

A two-player board game in which players take turns dropping coloured discs into a board.

- One player uses red discs and the other uses yellow discs.
- Players select a column to drop their disc into.
- Discs occupy the lowest available position in the selected column.
- The first player to connect four discs horizontally, vertically, or diagonally wins.
- If the board fills without a winning connection, the match ends in a draw.

Each turn has a two-minute inactivity limit.

### 8. Tic Tac Toe — `/tictactoe`

A classic two-player strategy game played on a 3 × 3 board.

1. One player challenges another.
2. The opponent accepts the challenge.
3. Players take turns placing their assigned marks on empty squares.
4. The first player to form a line of three marks horizontally, vertically, or diagonally wins.
5. If all squares are filled without a winning line, the match ends in a draw.

The game uses an interactive board, and matches expire after five minutes.

### 9. Scrambles — `/scramble`

A multiplayer word-solving race for 2–10 players.

1. A player starts a game and chooses the word limit and difficulty.
2. Other players join the lobby.
3. Once the game starts, players enter its private game thread.
4. A scrambled word is presented to everyone.
5. The first player to submit the correct word earns a point.
6. The game continues until the configured number of words has been played.

The player with the highest score wins.

Available difficulty settings are Easy, Normal, and Hard. The default game contains 20 words, and the word limit can be configured from 1 to 40. Each word has a 60-second round timer.

### 10. Lies & Ties — `/liesandties`

A four-player social deduction game involving secret roles, a hidden word, questioning, discussion, and voting.

1. A player opens a lobby, and three other players join.
2. All four players enter a private game thread.
3. Everyone must accept the game rules before roles are assigned.
4. The game secretly assigns one player as the Spy while the others become Detectives. The secret word is given according to each player's role.
5. Players complete four questioning cycles, consisting of 16 questions and 16 answers in total.
6. Each player gets a turn to answer the previous question and ask the next one.
7. After questioning, everyone discusses the responses.
8. Players privately vote for another participant they suspect is the Spy.

The Detectives win if the Spy receives the unique highest number of votes. If the vote is tied, the Spy wins.

Each questioning turn has a two-minute limit. The game takes place in a private thread, and players must not reveal the secret word or exchange clues through private messages.

### 11. Russian Roulette — `/russianroulette`

A multiplayer survival game for 2–6 players.

1. A player opens a lobby.
2. Other players can join during the 60-second registration period. Spectators can also watch.
3. Once registration closes, the game starts in a private thread.
4. Players receive a random turn order.
5. The revolver has six chambers and one bullet.
6. On their turn, each player must pull the trigger.
7. An empty chamber means the player survives and the turn moves to the next participant.
8. A bullet eliminates the player, and the revolver is reloaded with one bullet for the next round.
9. The game continues until only one player remains.

The last surviving player wins the entire Nickel prize pool when wagers are enabled. Players who leave an active match are eliminated.


## Interactions and automatic behaviour

- The plugin source includes evidence of **discord slash commands**.
- The plugin source includes evidence of **button interactions**.
- The plugin source includes evidence of **select menus**.
- The plugin source includes evidence of **persistent database records**.
- The plugin source includes evidence of **timers or scheduled processing**.


### Explicit source comments / rules

- Records a qualifying wager after a successful withdrawal.
- Game modules must not call this before the wager has actually
- been collected. Zero-value games must not call it.
- PluginManager does not await onUnload(), so cleanup must not
- Game cleanup must remain synchronous because the current
- Robbery integration is resolved at wager time rather than
- to record a robbery wager is logged and does not reverse an
- PREMIUM QUILL & INK SLOT RENDERER
- - Render the premium slot-machine UI.
- DICE CONFIGURATION
- the existing maximum of 3×.
- Nickel is stored as bigint.
- rounded down to whole Nickel.
- WAGER VALIDATION
- WAGER LIMITS
- RPS WAGER LIMITS
- ODD/EVEN WAGER LIMITS
- RPS WAGER VALIDATION
- ODD/EVEN WAGER VALIDATION
- SETTLE EXISTING WAGER
- The player's wager has already
- Player receives 2 × wager.
- Player's wager remains in
- Player receives their wager
- The wager has already
- matching wager.
- complete two-wager pot.
- original wager.
- The wager remains in
- contains the wager.
- Withdraws a single player's wager using the established wallet-first,
- The caller must ensure the wager has not already been withdrawn.
- Atomically withdraws both RPS PvP wagers.
- Atomically withdraws both Odd or Even PvP wagers.
- Settles a single-player game whose wager has already been withdrawn.

## Required Discord permissions and setup

The source ZIP contains command-level permission metadata and handler checks, but there is no universal permission list shared by all commands. Use the command section above for builder-level defaults. At runtime, the bot also needs the relevant Discord permissions for the actions it performs (for example, managing messages, roles, channels, or members); those must be checked against each handler and server role hierarchy before publishing a definitive checklist.

## Source inventory

- `plugins/games/GamesPlugin.ts`
- `plugins/games/modules/DiceGameModule.ts`
- `plugins/games/modules/OddEvenGameModule.ts`
- `plugins/games/modules/RpsGameModule.ts`
- `plugins/games/modules/SlotsGameModule.ts`
- `plugins/games/plugin.json`
- `plugins/games/renderers/SlotRenderer.ts`
- `plugins/games/services/DiceService.ts`
- `plugins/games/services/GameAccessService.ts`
- `plugins/games/services/GamesEconomyService.ts`
- `plugins/games/services/GamesPayoutService.ts`
- `plugins/games/services/OddEvenService.ts`
- `plugins/games/services/RpsService.ts`
- `plugins/games/services/SlotService.ts`

## Documentation confidence notes

- This was analysed from the supplied source snapshot; no live Discord server, runtime config, or deployed bot was queried.
- Command names/descriptions and explicit access declarations are source-derived. Where the source does not explicitly establish a requirement or workflow, this document says so rather than inventing one.
- Premium classification follows explicit source access declarations/comments where present. Absence of an explicit plugin-local marker is not proof that an external global entitlement layer does not gate it.
