# Collectible Minecraft Companion (CMC)

An interactive, bilingual (English/German) companion for Minecraft enchantments, gear, collectibles, and dated notes with nested checklists.

See [Infrastructure and accessibility](INFRASTRUCTURE.md) for the application architecture, data flow, local storage, and accessibility guidance.

## Features

- Check off enchantments and track overall and per-item progress.
- Reset one item's checklist without clearing progress on other items.
- Choose between mutually exclusive enchantments, such as protection types.
- Track when eligible diamond equipment has been upgraded to Netherite.
- See enchantment explanations on hover or keyboard focus when an explanation is available.
- View the guide's book-combination order and level costs on applicable item cards.
- Open any gear item in the dedicated anvil planner to minimize costs for enchantments still missing from its checklist; prior-work penalties and edition-specific costs are included.
- Flag individual Survival/Adventure anvil operations that reach the 40-level "Too Expensive!" limit.
- Rename default gear items or duplicate gear to track alternative enchantment choices independently.
- Move hidden gear and collectibles into their own tabs without deleting progress; reorder items with drag and drop or arrow keys.
- Export and restore a JSON backup containing progress, notes, custom copies and names, item visibility/order, and profile preferences.
- Switch between separate Enchantments and Collectibles pages, with independent filters and progress.
- Track all current smithing templates, music discs, eight goat horn variants, 23 pottery sherds, and 10 banner patterns, including where to find or make them and what materials are needed to duplicate armor trims.
- Track 27 breedable mobs with breeding food, offspring, and special conditions on a dedicated Mobs page.
- Plan villager trading halls with checklists of unique items each of the 13 workstation-based professions buys or offers.
- Filter each checklist to incomplete entries, undo recent checkbox changes, and preview backup contents before replacing saved data.
- Hide completed checklist rows across gear, collectibles, mobs, villager trades, and note checklists without changing saved progress.
- Create dated notes with names, descriptions, optional checklists, completion dates, and a dedicated Hidden tab.
- Choose Java or Bedrock release profiles from 1.16/1.16.0 to 1.21.11/1.21.130; unavailable items and enchantments are filtered by edition and introduction version.
- Earn set badges and 25%, 50%, 75%, and 100% checklist milestones.
- Use the dedicated Glossary page to look up Minecraft items, mechanics, and checklist terminology.
- Restore hidden items and notes from their Hidden tabs without losing progress.
- Automatically select English or German from your browser's preferred languages (English by default); manual language choices and checklist progress are saved in your browser.
- View item artwork sourced from [Minecraft Wiki](https://minecraft.wiki/) when connected to the internet; the source is credited in the app footer.

The app needs no backend or account. Checklist data is stored locally in your browser.

Collectible locations and anvil level limits are included in the app.

## Project structure

- `frontend/` contains the Vite entry page, application behavior, and styles.
- `data/` contains the Minecraft checklist catalog, validation helpers, and villager trade data.
- `tests/` contains the Node.js tests for the data and checklist logic.
- `package.json` at the repository root defines development, test, and code-quality commands.

There is intentionally no `backend/` folder: the application has no server-side API or database. Vite serves the frontend during development; progress is stored by the browser for the current site origin.

## Notes, hidden entries, and duplicates

Open the **Mobs** page to track breedable mobs. Each entry lists the food needed to breed them, their offspring, and special conditions such as taming, trust, nearby plants, or egg hatching. The list follows the [Minecraft Wiki breeding guide](https://minecraft.wiki/w/Breeding); for example, horses and donkeys can produce a mule, while mules themselves are not breedable.

Open the **Trading hall** page to check off unique items each workstation-based villager profession buys or offers, without trade levels, prices, or quantities. Librarian books are listed by enchantment at their maximum level (level I is omitted, and actual offers can be lower), and cartographer maps by possible target. The list follows the [Minecraft Wiki trading guide](https://minecraft.wiki/w/Trading).

Open the **Notes** page to add a note with a name, automatically recorded creation date, and description. Enable **Create a checklist from this note** and enter one task per line to track its subtasks independently. Completing a note automatically records the current date; it can be reopened or moved to the Hidden tab.

Hidden gear and collectibles appear in their own tabs and can be restored at any time. Default gear can be renamed without affecting its checklist progress; clearing its custom name restores the localized name. Gear copies can also be renamed, hidden, and deleted, and keep separate enchantment progress from the original.

The footer identifies the project as **Collectible Minecraft Companion (CMC)** and includes this disclaimer: “NOT AN OFFICIAL MINECRAFT SERVICE. NOT APPROVED BY OR ASSOCIATED WITH MOJANG OR MICROSOFT.”

## Run locally

1. Install Git and [Node.js 18 or later](https://nodejs.org/) (npm is included with Node.js).
2. Clone the repository and enter its folder:

   ```sh
   git clone https://github.com/minCoding404/mcEnchantmentChecklist.git
   cd mcEnchantmentChecklist
   ```

3. Install the project dependencies:

   ```sh
   npm install
   ```

4. Start the development server:

   ```sh
   npm run dev
   ```

   Or use `npm start`.

5. Open [http://127.0.0.1:4173](http://127.0.0.1:4173). Keep the server running while using the app. The development server keeps this port fixed so saved browser data stays under the same origin.

## Run tests

With Node.js installed, run the data and checklist tests from the repository folder:

```sh
npm test
```

## Code quality

Run ESLint and Knip to check JavaScript quality and identify unused files, exports, dependencies, and scripts:

```sh
npm run lint
npm run knip
```
