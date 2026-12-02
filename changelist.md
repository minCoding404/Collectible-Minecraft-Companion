# Changelist

## 2026-12-02

- Added all 23 pottery sherds and 10 banner pattern items as collectible checklist groups, with acquisition details and edition/version availability.
- Expanded the bilingual glossary and moved it to its own navigable page.
- Added a bilingual footer attribution linking item artwork to Minecraft Wiki.
- Added all eight goat horn variants to the collectible checklist.
- Organized the Vite UI under `frontend/` and checklist/trade definitions under `data/`; documented that the client-only app does not need a backend.
- Added a shared filter to hide completed checklist rows without changing saved progress.

## 2026-12-01

- Added the diamond and matching material recipe to each armor trim checklist card.
- Added a breedable-mob collection page with breeding food, offspring, and special breeding conditions for 27 mobs.
- Added incomplete-only filters, undo for recent checklist changes, and a backup preview with an export-before-replace option.
- Moved the anvil cost planner to its own tab and made the incomplete-only control more prominent above checklist items.
- Improved drag-and-drop sorting with a pointer-following card, smoother live reordering, and a more forgiving 25% drop threshold.
- Select English or German from the browser's preferred languages, defaulting to English, while preserving manual language choices.
- Added villager trading-hall checklists for tradeable items, including individual librarian enchantment books labeled with maximum levels above I.
- Added ESLint and Knip checks for code quality and unused code.

## 2026-11-19

- Added dedicated Enchantments, Collectibles, and Notes pages.
- Added dated notes with names, descriptions, optional line-based checklists, completion dates, and hidden status.
- Added checklists for all 19 smithing templates and 22 current music discs, including in-game locations.
- Added Java/Bedrock edition and Minecraft version selectors that filter unavailable gear, enchantments, and collectibles.
- Added per-item crafting, smithing, and Netherite upgrade material checklists.
- Added completion badges for armor, weapons, tools, collectibles, and the full checklist, plus progress milestones.
- Added an anvil cost planner that adjusts the guide's sequence for prior work on the target item.
- Added the Survival/Adventure 39-level per-operation limit, with "Too Expensive!" warnings from 40 levels onward.
- Added JSON backup export and restore for checklist progress, notes, custom item copies, item visibility/order, and profile preferences.
- Added independent gear copies for tracking alternate enchantment choices, with optional custom names.
- Added Hidden tabs for gear and collectibles; original items can be hidden and restored, while duplicate gear copies can also be deleted.
- Added drag-and-drop ordering, with keyboard arrow-key alternatives.
- Added a visible language label to match the edition and version pickers.
- Renamed the app to Collectible Minecraft Companion (CMC) and renamed the npm package.
- Expanded the bilingual glossary and added a "Made by minCoding404" footer credit.
- Removed Minecraft Wiki source links and added the Minecraft/Mojang/Microsoft disclaimer to the footer.
- Added an accessible infrastructure overview covering application flow, browser storage, external resources, and accessibility practices.
- Updated the README with the new features and collectible locations.
