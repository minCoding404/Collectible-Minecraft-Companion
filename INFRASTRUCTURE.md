# Infrastructure and accessibility

This document describes how Collectible Minecraft Companion (CMC) is put together, where it stores data, and how its interface supports accessible use.

## Architecture at a glance

CMC is a client-side web application. It has no application server, database, account system, or server-side API.

- **Browser:** Runs the interface and all checklist, note, filter, and planner logic.
- **Vite:** Serves the frontend during local development. It is a development tool, not an application backend.
- **`frontend/index.html`:** Defines the page landmarks, navigation, forms, and checklist regions.
- **`frontend/app.js`:** Handles interactions, language and edition profiles, rendering, browser storage, and backup import/export.
- **`frontend/styles.css`:** Defines the responsive visual design, focus indicators, animations, and reduced-motion behavior.
- **`data/catalog.js`:** Holds gear, enchantment, material, collectible (including all eight goat horns), breedable-mob, recipe, trading-checklist, and profile data, plus validation helpers.
- **`data/villager-trades.js`:** Defines villager trade sources and derives unique profession checklists, including librarian books with their maximum enchantment levels.
- **`tests/`:** Contains Node.js tests for data, validation, and checklist behavior.

There is no `backend/` directory because this application has no server-side API, database, or account system. Browser persistence and backup import/export are handled by the frontend.

### Request and update flow

1. The browser requests `frontend/index.html`, its stylesheet, and JavaScript modules from the local Vite server or a static web host.
2. `frontend/app.js` reads saved progress and preferences from `localStorage`.
3. `data/catalog.js` and `data/villager-trades.js` supply the item, recipe, and trade data used to render the selected edition, version, language, and page, including the dedicated anvil planner and trading-hall checklist.
4. User actions update the in-memory state, then save it to `localStorage`.
5. Backup export serializes the saved state as JSON. Backup import validates the data and shows a progress/profile preview before replacing the current browser state.

The page uses JavaScript modules, so it should be served over HTTP or HTTPS rather than opened directly as a `file://` URL.

## Data storage and external resources

Checklist data stays in the browser profile for the current site origin, including its scheme, host, and port. It is not synchronized between origins, browsers, or devices. The development server uses `http://127.0.0.1:4173`; changing the port or using `localhost` instead of `127.0.0.1` creates a separate storage area. Clearing the browser's site data removes the saved state, so export a backup before clearing it.

CMC uses these `localStorage` entries:

- `enchanting-desk.checklist.v1` for item progress.
- `enchanting-desk.custom-items.v1` for duplicated gear and custom names.
- `enchanting-desk.layout.v1` for hidden items and item order.
- `enchanting-desk.notes.v1` for notes and their checklists.
- `enchanting-desk.language`, `enchanting-desk.edition`, and `enchanting-desk.version` for profile preferences.

JSON backups include progress, notes, custom items, layout, and profile preferences. Imported notes, item data, and layout values are checked against supported fields and limits before they are stored.

The application does not need a network connection for checklist logic or saved progress. Item and mob artwork is loaded from Minecraft Wiki image URLs, and the stylesheet imports fonts from Google Fonts; those visual assets may not load offline. Breeding guidance is based on the [Minecraft Wiki breeding guide](https://minecraft.wiki/w/Breeding), and villager trade data follows the [Minecraft Wiki trading guide](https://minecraft.wiki/w/Trading).

## Accessibility

The interface includes the following accessibility features:

- Semantic `header`, `nav`, `main`, `section`, `form`, and `footer` landmarks with heading relationships.
- Native buttons, inputs, checkboxes, radio buttons, and selects with visible or programmatic labels.
- Visible keyboard focus indicators on interactive controls.
- `aria-pressed` states for page filters and category controls; progress bars expose their current values.
- Polite live regions for changing checklists, notes, planner results, badges, and storage notices.
- Incomplete-only filters on each checklist page, a temporary undo action for checklist changes, and a keyboard-operable backup preview dialog before importing.
- A shared hide-completed-rows filter hides checked checklist rows while keeping their saved state and progress intact.
- A prominent incomplete-only control sits above each checklist's items; the anvil cost planner has its own navigation tab.
- A dedicated mob checklist with food, offspring, and breeding-condition details.
- A trading-hall checklist groups tradeable items by villager profession; librarian book entries show the maximum enchantment level, omitting level I.
- A keyboard alternative for drag ordering: focus an item's drag handle and use the Up or Down arrow key. The `/` shortcut focuses the current page's search or note-name field.
- Decorative artwork is hidden from assistive technology, and the stylesheet reduces animation when `prefers-reduced-motion` is enabled.
- English and German interface text is applied to document language and page content.

### Accessibility maintenance

When adding or changing interface elements:

- Keep heading levels in order and give each new page or section a clear heading.
- Associate every input with a visible label; do not rely on placeholder text as its only label.
- Keep actions usable by keyboard and provide visible focus. If a drag action is added, include a non-drag alternative.
- Announce meaningful dynamic changes without making large regions excessively chatty.
- Preserve reduced-motion support and do not communicate state through color alone.
- Add translations for both supported languages and keep the document language synchronized.
- Check the result at narrow widths and with keyboard navigation and a screen reader.

The repository does not currently include an automated accessibility audit. Manual assistive-technology testing is still needed before claiming full WCAG conformance.

## Local development and tests

Install Node.js 18 or later, then run:

```sh
npm install
npm run dev
```

Vite serves `frontend/` at `http://127.0.0.1:4173`. The port is fixed to keep the browser storage origin consistent; if the port is occupied, stop the other server instead of switching ports.

Run the test suite with:

```sh
npm test
```

The `test` script runs Node's built-in test runner. `package.json` does not currently define a production build or deployment script.
