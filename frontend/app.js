import {
  CATEGORIES,
  CATEGORIES_EN,
  CHOICE_LABELS_EN,
  ENCHANTMENT_INFO,
  ENCHANTMENT_INFO_EN,
  COLLECTIBLES,
  ITEMS,
  MOBS,
  VILLAGER_PROFESSIONS,
  buildTradeableItems,
  getTradeableEnchantments,
  ITEM_MIN_VERSIONS,
  TASK_MIN_VERSIONS,
  COLLECTIBLE_MIN_VERSIONS,
  MUSIC_DISCS,
  RECIPES,
  SMITHING_TEMPLATES,
  SUPPORTED_VERSIONS,
  VERSION_PROFILES,
  getCompletedTotal,
  getAdjustedRecipe,
  getCheapestAnvilPlan,
  getTaskTotal,
  resetItemState,
  sanitizeChecklistState,
  sanitizeChecklistLayout,
  sanitizeCustomItems,
  sanitizeItemNames,
  sanitizeNotes,
} from "../data/catalog.js";

const STORAGE_KEY = "enchanting-desk.checklist.v1";
const LANGUAGE_KEY = "enchanting-desk.language";
const EDITION_KEY = "enchanting-desk.edition";
const VERSION_KEY = "enchanting-desk.version";
const CUSTOM_ITEMS_KEY = "enchanting-desk.custom-items.v1";
const ITEM_NAMES_KEY = "enchanting-desk.item-names.v1";
const LAYOUT_KEY = "enchanting-desk.layout.v1";
const NOTES_KEY = "enchanting-desk.notes.v1";
const grid = document.querySelector("#items-grid");
const searchInput = document.querySelector("#search-input");
const emptyState = document.querySelector("#empty-state");
const collectibleGrid = document.querySelector("#collectibles-grid");
const collectibleSearchInput = document.querySelector("#collectibles-search-input");
const collectibleEmptyState = document.querySelector("#collectibles-empty-state");
const mobGrid = document.querySelector("#mobs-grid");
const mobSearchInput = document.querySelector("#mobs-search-input");
const mobEmptyState = document.querySelector("#mobs-empty-state");
const incompleteOnlyCheckbox = document.querySelector("#incomplete-only");
const collectiblesIncompleteOnlyCheckbox = document.querySelector("#collectibles-incomplete-only");
const mobsIncompleteOnlyCheckbox = document.querySelector("#mobs-incomplete-only");
const tradesGrid = document.querySelector("#trades-grid");
const tradesSearchInput = document.querySelector("#trades-search-input");
const tradesEmptyState = document.querySelector("#trades-empty-state");
const tradesIncompleteOnlyCheckbox = document.querySelector("#trades-incomplete-only");
const hideCompletedRowsCheckboxes = document.querySelectorAll("[data-hide-completed-rows]");
const resetButtons = document.querySelectorAll(".reset-button");
const languageSelect = document.querySelector("#language-select");
const editionSelect = document.querySelector("#edition-select");
const versionSelect = document.querySelector("#version-select");
const plannerItemSelect = document.querySelector("#planner-item-select");
const plannerWorkSelect = document.querySelector("#planner-work-select");
const plannerOutput = document.querySelector("#planner-output");
const backupFileInput = document.querySelector("#backup-file");
const backupPreviewDialog = document.querySelector("#backup-preview-dialog");
const backupPreviewExportStatus = document.querySelector("#backup-preview-export-status");
const undoToast = document.querySelector("#undo-toast");
const undoToastMessage = document.querySelector("#undo-toast-message");
const undoToastAction = document.querySelector("#undo-toast-action");
const noteForm = document.querySelector("#note-form");
const noteNameInput = document.querySelector("#note-name");
const noteChecklistToggle = document.querySelector("#note-checklist-enabled");
const noteChecklistFields = document.querySelector("#note-checklist-fields");
const noteChecklistInput = document.querySelector("#note-checklist");
const noteList = document.querySelector("#notes-list");
const noteEmptyState = document.querySelector("#notes-empty-state");
const noteFilterButtons = document.querySelectorAll("[data-note-filter]");
const storageNotice = document.createElement("p");
document.querySelector('.progress-panel[data-progress-scope="gear"]').after(storageNotice);
let state = {};
let language = "en";
let category = "all";
let query = "";
let incompleteOnly = false;
let collectibleType = "all";
let collectibleQuery = "";
let collectiblesIncompleteOnly = false;
let mobQuery = "";
let mobsIncompleteOnly = false;
let tradesQuery = "";
let tradesIncompleteOnly = false;
let hideCompletedRows = false;
let currentPage = "enchantments";
let edition = "java";
let selectedVersion = "1.21.11";
let customItems = [];
let itemNames = {};
let hiddenItems = new Set();
let notes = [];
let noteFilter = "all";
let itemOrder = [];
let itemDrag = null;
const itemPositionAnimations = new WeakMap();
let undoAction = null;
let undoTimer = 0;
let pendingBackupImport = null;
let plannerItemId = RECIPES[0].itemId;
let plannerPriorWorkCount = 0;
let plannerChecklistContext = null;

const UI_COPY = {
  en: {
    title: "Collectible Minecraft Companion (CMC)",
    metaDescription: "CMC is an interactive Minecraft companion for enchantments, collectibles, breedable mobs, notes, and checklists.",
    editionMode: "SURVIVAL MODE",
    languageLabel: "Language",
    navigationLabel: "Main navigation",
    editionLabel: "Edition",
    versionLabel: "Minecraft version",
    javaEdition: "Java Edition",
    bedrockEdition: "Bedrock Edition",
    navEnchantments: "Enchantments",
    navCollectibles: "Collectibles",
    navMobs: "Mobs",
    navTrades: "Trading hall",
    navPlanner: "Anvil planner",
    navNotes: "Notes",
    navGlossary: "Glossary",
    notesEyebrow: "FIELD NOTES",
    notesTitle: "Your notes",
    notesDescription: "Create dated notes, turn them into checklists, and track when they're complete.",
    noteNameLabel: "Name",
    noteCreatedDateLabel: "Created",
    noteDescriptionLabel: "Description",
    noteChecklistToggle: "Create a checklist from this note",
    noteChecklistHeading: "Checklist",
    noteChecklistLabel: "Checklist tasks (one per line)",
    noteChecklistHelp: "Each non-empty line becomes a separate task.",
    noteSave: "Save note",
    noteSaveError: "Could not save note",
    noteFilterAll: "All notes",
    noteFilterOpen: "Open",
    noteFilterCompleted: "Completed",
    noteFilterHidden: "Hidden",
    noteCompletedOn: "Completed on",
    noteComplete: "Complete note",
    noteReopen: "Reopen",
    noteHide: "Hide",
    noteShow: "Show",
    noteHidden: "Hidden",
    noteChecklistProgress: "{done} / {total} tasks",
    noteEmpty: "No notes match this view yet.",
    heroEyebrow: "YOUR LOADOUT, YOUR PLAN",
    heroTitle: "Build your<br /><span>best</span> gear.",
    heroDescription: "Every slot, every enchantment. Keep your perfect Minecraft loadout in sight.",
    heroLink: "Jump to checklist",
    footnoteChecklist: "GEAR CHECKLIST",
    footnoteGuide: "ENCHANTMENT GUIDE",
    progressLabel: "PAGE PROGRESS",
    progressCaption: "Track your progress in this checklist.",
    checkedLabel: "checked",
    resetProgress: "Reset progress",
    tradesEyebrow: "PLAN YOUR VILLAGER HALL",
    tradesTitle: "Build your<br /><span>trading hall.</span>",
    tradesDescription: "See every item each villager profession can buy or offer. Check off the items you plan to include in your trading hall.",
    tradesProgressCaption: "Track the items your hall can buy or sell.",
    resetTrades: "Reset trades",
    confirmResetTrades: "Reset all checked items in the trading hall list?",
    tradesChecklistEyebrow: "TRADEABLE ITEMS",
    tradesChecklistTitle: "Tradeable items by profession",
    tradesSearchLabel: "Search professions or tradeable items",
    tradesSearchPlaceholder: "Search professions or items...",
    tradesGuideNote: "Each item is listed once per profession. Books show their highest enchantment level; actual offers may be lower. Emerald currency, profession levels, and quantities are omitted.",
    tradesSourceLabel: "Trade list based on",
    tradesEmptyState: "No tradeable items match these filters.",
    tradesWorkstation: "Workstation",
    tradesBuys: "Buys from players",
    tradesSells: "Offers to players",
    tradesOffers: "{done} / {total} offers",
    tradesBadge: "Trading hall",
    tradesBadgeDescription: "Track items each villager profession can buy or offer.",
    plannerPageEyebrow: "LEVEL COSTS, STEP BY STEP",
    plannerPageTitle: "Plan your anvil costs.",
    plannerPageDescription: "See each book-combination step and how prior work changes the level cost.",
    plannerPageJump: "Jump to cost planner",
    plannerEyebrow: "ANVIL COST PLANNER",
    plannerTitle: "Estimate your anvil level cost.",
    plannerItemLabel: "Item",
    plannerPriorWorkLabel: "Prior anvil uses",
    plannerTotal: "Estimated total",
    plannerAdditional: "additional levels",
    plannerPriorWorkStep: "+{levels} prior-work levels",
    plannerNote: "Adds target-item prior work to the guide sequence; source books are assumed unused. Survival/Adventure rejects any single operation costing 40 or more levels.",
    openAnvilCalculator: "Open in Anvil Calculator",
    plannerFromChecklist: "From checklist: {item}",
    plannerAlreadyApplied: "Already applied",
    plannerStillNeeded: "Still needed",
    plannerNone: "None",
    plannerNoMissing: "No enchantments are missing from this item.",
    plannerPendingChoice: "Select a checklist option to include it in the plan: {choices}",
    plannerStepCount: "{count} anvil steps",
    plannerCombineBooks: "Combine {target} with {sacrifice}",
    plannerApplyBook: "Apply book with {enchantments} to {item}",
    plannerChecklistNote: "Checked enchantments and selected choices count as already applied. Missing required enchantments are planned; unchecked optional enchantments are excluded. Enchanted books start unused.",
    anvilTooExpensive: "TOO EXPENSIVE — 40+ levels",
    backupExport: "Export backup",
    backupImport: "Import backup",
    backupToolsLabel: "Checklist backup",
    backupExportSuccess: "Checklist backup downloaded.",
    backupImportSuccess: "Checklist backup restored.",
    backupPreviewTitle: "Review backup",
    backupPreviewCreated: "Created",
    backupPreviewProgress: "Checklist progress",
    backupPreviewCopies: "Gear copies",
    backupPreviewNotes: "Notes",
    backupPreviewProfile: "Profile",
    backupPreviewUnknown: "Not available",
    backupPreviewWarning: "Importing replaces this browser's saved data. Export your current backup first if you want to keep it.",
    backupPreviewExport: "Export current backup first",
    backupPreviewExportDone: "Current backup downloaded.",
    backupPreviewCancel: "Cancel",
    backupPreviewReplace: "Replace with backup",
    backupImportError: "Could not restore backup",
    backupInvalid: "This file is not a valid CMC backup.",
    backupVersionUnsupported: "This backup format version is not supported.",
    backupFileTooLarge: "Backup files must be 1 MB or smaller.",
    duplicateItem: "Duplicate",
    renameItem: "Rename",
    deleteCopy: "Delete copy",
    copySuffix: "copy",
    renameItemPrompt: "Optional name for {item} (leave blank to use the default name):",
    confirmDeleteCopy: "Delete {item} and its checklist progress?",
    invalidCopyName: "Names must be 60 characters or fewer.",
    hideItem: "Hide",
    unhideItem: "Unhide",
    dragItem: "Reorder {item}; use arrow keys to move",
    collectionEyebrow: "YOUR COLLECTION",
    collectionTitle: "Enchantments",
    searchLabel: "Search items or enchantments",
    searchPlaceholder: "Search items...",
    categoryAll: "All",
    categoryArmor: "Armor",
    categoryWeapons: "Weapons",
    categoryTools: "Tools",
    categoryHiddenItems: "Hidden items",
    incompleteOnly: "Show incomplete items only",
    hideCompletedRows: "Hide completed checklist rows",
    incompleteEmptyState: "Everything matching these filters is complete.",
    categoryCollectibles: "Collectibles",
    collectiblesEyebrow: "EXPLORE AND COLLECT",
    collectiblesTitle: "Sherds, patterns,<br /><span>horns & more.</span>",
    collectiblesDescription: "Track smithing templates, music discs, goat horns, pottery sherds, and banner patterns, including how to find or make them.",
    collectiblesSearchLabel: "Search collectibles or find locations",
    collectiblesSearchPlaceholder: "Search collectibles or locations...",
    collectionAll: "All",
    collectionTemplates: "Smithing templates",
    collectionMusic: "Music discs",
    collectionHorns: "Goat horns",
    collectionSherds: "Pottery sherds",
    collectionBannerPatterns: "Banner patterns",
    collectionHidden: "Hidden",
    collectiblesEmptyState: "No collectibles found. Try another search.",
    collectiblesIncompleteEmptyState: "Every matching collectible is collected.",
    mobsEmptyState: "No breedable mobs match this search.",
    mobsEyebrow: "THE BREEDING GUIDE",
    mobsTitle: "Collect breedable mobs",
    mobsChecklistTitle: "Breedable mobs",
    mobsDescription: "Track every breedable mob and see which food, conditions, and pairing produce offspring.",
    mobsSearchLabel: "Search mobs or breeding foods",
    mobsSearchPlaceholder: "Search mobs or breeding foods...",
    mobsIncompleteEmptyState: "Every matching mob is collected.",
    breedingGuideNote: "Usually, feed one listed item to each of two adult mobs of the same species. Horses and donkeys can also produce a mule together. Special conditions and egg-laying offspring are listed on each card.",
    breedingFood: "Breeding food",
    offspring: "Offspring",
    mobCollected: "Collected",
    guideNote: "The listed amounts are individual anvil operations. In Survival/Adventure, each operation must cost 39 levels or less; 40+ is rejected. Prior work can increase costs.",
    emptyState: "No items found. Try another search.",
    footerNote: "Your next adventure awaits.",
    imageAttribution: "Images sourced from",
    optional: "OPTIONAL",
    exclusive: "CHOOSE ONE",
    bookCombination: "BOOK COMBINATION",
    levelsFromGuide: "levels per guide",
    complete: "complete",
    progressAria: "Checklist progress",
    undoProgress: "Updated progress for {item}.",
    undoAction: "Undo",
    confirmReset: "Reset all checklist progress?",
    confirmResetItem: "Reset all progress for {item}?",
    resetItem: "Reset",
    resetItemLabel: "Reset {item} progress",
    foundAt: "FOUND AT",
    duplicateWithLabel: "DUPLICATE WITH",
    glossaryTitle: "Glossary",
    glossaryEyebrow: "FIELD GUIDE",
    glossaryDescription: "A quick reference to Minecraft items, mechanics, and checklist terms.",
    glossaryEnchantmentTerm: "Enchantment",
    glossaryEnchantmentDefinition: "A special effect applied to gear, usually with an enchanting table or an enchanted book and an anvil.",
    glossaryExclusiveTerm: "Exclusive enchantments",
    glossaryExclusiveDefinition: "Some enchantments cannot be used together on one item. The checklist groups those alternatives so you can select only one.",
    glossaryAnvilTerm: "Anvil cost",
    glossaryAnvilDefinition: "The experience levels required for one anvil operation. In Survival/Adventure, costs are capped at 39 levels per operation; 40 or more is rejected.",
    glossaryTemplateTerm: "Smithing template",
    glossaryTemplateDefinition: "A structure-found item used at a smithing table to upgrade diamond gear or add an armor trim.",
    glossaryArmorTrimTerm: "Armor trim",
    glossaryArmorTrimDefinition: "A cosmetic pattern added to armor with a smithing template; its material changes the color, not the armor stats.",
    glossaryMusicDiscTerm: "Music disc",
    glossaryMusicDiscDefinition: "A collectible record played in a jukebox.",
    glossaryPriorWorkTerm: "Prior anvil work",
    glossaryPriorWorkDefinition: "Previous operations on an item increase the level cost of later anvil steps.",
    glossaryNoteTerm: "Note",
    glossaryNoteDefinition: "A dated entry with a name and description. Completing it records the current date automatically; it can also be hidden.",
    glossaryNoteChecklistTerm: "Note checklist",
    glossaryNoteChecklistDefinition: "An optional task list created from non-empty lines in a note; each task is tracked independently.",
    glossaryHiddenEntryTerm: "Hidden entry",
    glossaryHiddenEntryDefinition: "An item or note moved out of the regular list. Use its Hidden tab to restore it; hiding never deletes progress.",
    glossaryGearCopyTerm: "Gear copy",
    glossaryGearCopyDefinition: "A duplicated gear entry with independent enchantment progress. Copies can be renamed and deleted; original items cannot be deleted.",
    glossaryPotterySherdTerm: "Pottery sherd",
    glossaryPotterySherdDefinition: "A decorative fragment found by brushing suspicious sand or gravel, or by breaking decorated pots. Sherds are used to craft decorated pots.",
    glossaryBannerPatternTerm: "Banner pattern",
    glossaryBannerPatternDefinition: "A reusable item used with a banner and dye in a loom to add a design. Some patterns are crafted; others come from structures or trades.",
    glossaryGoatHornTerm: "Goat horn",
    glossaryGoatHornDefinition: "An eight-variant collectible dropped when an adult goat rams a naturally occurring hard block. Four sounds come from regular goats and four from screaming goats.",
    glossaryBreedableMobTerm: "Breedable mob",
    glossaryBreedableMobDefinition: "A mob that can produce offspring. The breeding guide lists its food, pairing, and any special conditions.",
    glossaryVillagerTradeTerm: "Villager trade",
    glossaryVillagerTradeDefinition: "An item a villager profession buys or offers. The trading checklist tracks unique items, not trade levels, prices, or quantities.",
    glossaryEditionVersionTerm: "Edition and version",
    glossaryEditionVersionDefinition: "The selected Java or Bedrock edition and Minecraft release. The profile controls which items and checklist entries are available.",
    glossaryCollectionProgressTerm: "Collection progress",
    glossaryCollectionProgressDefinition: "Each collectible has one checkbox. Progress is saved in this browser and hiding a completed entry does not remove its progress.",
    glossaryIncompleteFilterTerm: "Incomplete-only filter",
    glossaryIncompleteFilterDefinition: "Shows only items that still have unchecked tasks. It changes the view, not saved progress.",
    madeBy: "Made by",
    madeByName: "minCoding404",
    storageReadError: "Your browser could not load saved progress",
    storageWriteError: "Progress will only be kept in this tab",
    netheriteUpgrade: "Upgrade to Netherite",
    netheriteUpgradeTooltip: "Mark this when you have upgraded the diamond item to Netherite.",
    achievementEyebrow: "MILESTONES",
    achievementTitle: "Badges & milestones.",
    achievementDescription: "Finish item sets to unlock badges for your selected edition and version.",
    milestonesTitle: "Progress milestones",
    badgesTitle: "Set badges",
    badgeUnlocked: "Unlocked",
    badgeLocked: "In progress",
    badgeSteps: "{done} / {total} steps",
    armorBadge: "Armor set",
    armorBadgeDescription: "Complete every armor checklist item.",
    weaponsBadge: "Arsenal",
    weaponsBadgeDescription: "Complete every weapon checklist item.",
    toolsBadge: "Toolsmith",
    toolsBadgeDescription: "Complete every tool checklist item.",
    collectiblesBadge: "Collector",
    collectiblesBadgeDescription: "Collect every available collectible.",
    mobsBadge: "Bestiary",
    mobsBadgeDescription: "Collect every breedable mob.",
    completionBadge: "Completionist",
    completionBadgeDescription: "Complete every checklist item in this profile.",
  },
  de: {
    title: "Collectible Minecraft Companion (CMC)",
    metaDescription: "CMC ist dein interaktiver Minecraft-Begleiter für Verzauberungen, Sammlerstücke, zuchtfähige Mobs, Notizen und Checklisten.",
    editionMode: "ÜBERLEBENS-MODUS",
    languageLabel: "Sprache",
    navigationLabel: "Hauptnavigation",
    editionLabel: "Edition",
    versionLabel: "Minecraft-Version",
    javaEdition: "Java Edition",
    bedrockEdition: "Bedrock Edition",
    navEnchantments: "Verzauberungen",
    navCollectibles: "Sammlerstücke",
    navMobs: "Mobs",
    navTrades: "Handelshalle",
    navPlanner: "Ambossplaner",
    navNotes: "Notizen",
    navGlossary: "Glossar",
    notesEyebrow: "DEINE NOTIZEN",
    notesTitle: "Deine Notizen",
    notesDescription: "Erstelle datierte Notizen, mache daraus Checklisten und halte das Abschlussdatum fest.",
    noteNameLabel: "Name",
    noteCreatedDateLabel: "Erstellt",
    noteDescriptionLabel: "Beschreibung",
    noteChecklistToggle: "Aus dieser Notiz eine Checkliste erstellen",
    noteChecklistHeading: "Checkliste",
    noteChecklistLabel: "Checklistenpunkte (einer pro Zeile)",
    noteChecklistHelp: "Jede nicht leere Zeile wird zu einer eigenen Aufgabe.",
    noteSave: "Notiz speichern",
    noteSaveError: "Notiz konnte nicht gespeichert werden",
    noteFilterAll: "Alle Notizen",
    noteFilterOpen: "Offen",
    noteFilterCompleted: "Abgeschlossen",
    noteFilterHidden: "Verborgen",
    noteCompletedOn: "Abgeschlossen am",
    noteComplete: "Notiz abschließen",
    noteReopen: "Wieder öffnen",
    noteHide: "Ausblenden",
    noteShow: "Anzeigen",
    noteHidden: "Verborgen",
    noteChecklistProgress: "{done} / {total} Aufgaben",
    noteEmpty: "Für diese Ansicht gibt es noch keine passenden Notizen.",
    heroEyebrow: "DEIN LOADOUT, DEIN PLAN",
    heroTitle: "Mach dein<br /><span>bestes</span> Gear.",
    heroDescription: "Jeder Slot, jede Verzauberung. Behalte dein perfektes Minecraft-Loadout im Blick.",
    heroLink: "Zur Checkliste",
    footnoteChecklist: "GEAR-CHECKLISTE",
    footnoteGuide: "VERZAUBERUNGS-GUIDE",
    progressLabel: "SEITENFORTSCHRITT",
    progressCaption: "Behalte den Fortschritt dieser Checkliste im Blick.",
    checkedLabel: "abgehakt",
    resetProgress: "Fortschritt zurücksetzen",
    tradesEyebrow: "PLANE DEINE HANDELSHALLE",
    tradesTitle: "Baue deine<br /><span>Handelshalle.</span>",
    tradesDescription: "Sieh alle Gegenstände, die ein Dorfbewohner-Beruf ankauft oder anbietet. Hake ab, welche Items du in deiner Handelshalle einplanst.",
    tradesProgressCaption: "Behalte die Items im Blick, die deine Halle ankauft oder anbietet.",
    resetTrades: "Handel zurücksetzen",
    confirmResetTrades: "Alle abgehakten Items der Handelshalle zurücksetzen?",
    tradesChecklistEyebrow: "HANDELBARE ITEMS",
    tradesChecklistTitle: "Handelbare Items nach Beruf",
    tradesSearchLabel: "Berufe oder handelbare Items suchen",
    tradesSearchPlaceholder: "Berufe oder Items suchen...",
    tradesGuideNote: "Jedes Item steht pro Beruf nur einmal. Bücher zeigen die höchste Verzauberungsstufe; tatsächliche Angebote können niedriger sein. Smaragde als Währung, Berufsstufen und Mengen werden weggelassen.",
    tradesSourceLabel: "Handelsliste nach",
    tradesEmptyState: "Keine passenden handelbaren Items gefunden.",
    tradesWorkstation: "Arbeitsstation",
    tradesBuys: "Kauft von Spielern",
    tradesSells: "Bietet Spielern an",
    tradesOffers: "{done} / {total} Angebote",
    tradesBadge: "Handelshalle",
    tradesBadgeDescription: "Erfasse Items, die jeder Dorfbewohner-Beruf ankauft oder anbietet.",
    plannerPageEyebrow: "LEVELKOSTEN, SCHRITT FÜR SCHRITT",
    plannerPageTitle: "Plane deine Ambosskosten.",
    plannerPageDescription: "Sieh die Levelkosten jedes Bücherschritts und wie Vorarbeit sie verändert.",
    plannerPageJump: "Zum Kostenplaner",
    plannerEyebrow: "AMBOSSKOSTEN-PLANER",
    plannerTitle: "Schätze deine Ambosskosten.",
    plannerItemLabel: "Item",
    plannerPriorWorkLabel: "Vorherige Ambossarbeiten",
    plannerTotal: "Geschätzte Gesamtkosten",
    plannerAdditional: "zusätzliche Level",
    plannerPriorWorkStep: "+{levels} Level Vorarbeit",
    plannerNote: "Ergänzt die Vorarbeit des Ziel-Items zur Guide-Reihenfolge; Bücher gelten als unbenutzt. In Überleben/Abenteuer werden einzelne Arbeiten ab 40 Leveln abgelehnt.",
    openAnvilCalculator: "Im Ambossrechner öffnen",
    plannerFromChecklist: "Aus der Checkliste: {item}",
    plannerAlreadyApplied: "Bereits angewendet",
    plannerStillNeeded: "Noch benötigt",
    plannerNone: "Keine",
    plannerNoMissing: "Für dieses Item fehlen keine Verzauberungen.",
    plannerPendingChoice: "Wähle eine Option in der Checkliste, um sie einzubeziehen: {choices}",
    plannerStepCount: "{count} Ambossarbeiten",
    plannerCombineBooks: "Bücher {target} und {sacrifice} kombinieren",
    plannerApplyBook: "Buch mit {enchantments} auf {item} anwenden",
    plannerChecklistNote: "Abgehakte Verzauberungen und ausgewählte Optionen gelten als angewendet. Fehlende Pflichtverzauberungen werden geplant; nicht abgehakte optionale Verzauberungen bleiben unberücksichtigt. Bücher gelten als unbenutzt.",
    anvilTooExpensive: "ZU TEUER — 40+ Level",
    backupExport: "Backup exportieren",
    backupImport: "Backup importieren",
    backupToolsLabel: "Checklisten-Backup",
    backupExportSuccess: "Checklisten-Backup heruntergeladen.",
    backupImportSuccess: "Checklisten-Backup wiederhergestellt.",
    backupPreviewTitle: "Backup prüfen",
    backupPreviewCreated: "Erstellt",
    backupPreviewProgress: "Checklisten-Fortschritt",
    backupPreviewCopies: "Ausrüstungskopien",
    backupPreviewNotes: "Notizen",
    backupPreviewProfile: "Profil",
    backupPreviewUnknown: "Nicht verfügbar",
    backupPreviewWarning: "Beim Import werden die gespeicherten Daten dieses Browsers ersetzt. Exportiere vorher ein Backup, wenn du den aktuellen Stand behalten möchtest.",
    backupPreviewExport: "Aktuellen Stand zuerst exportieren",
    backupPreviewExportDone: "Aktuelles Backup heruntergeladen.",
    backupPreviewCancel: "Abbrechen",
    backupPreviewReplace: "Durch Backup ersetzen",
    backupImportError: "Backup konnte nicht wiederhergestellt werden",
    backupInvalid: "Diese Datei ist kein gültiges CMC-Backup.",
    backupVersionUnsupported: "Diese Backup-Formatversion wird nicht unterstützt.",
    backupFileTooLarge: "Backups dürfen höchstens 1 MB groß sein.",
    duplicateItem: "Duplizieren",
    renameItem: "Umbenennen",
    deleteCopy: "Kopie löschen",
    copySuffix: "Kopie",
    renameItemPrompt: "Optionaler Name für {item} (leer lassen für den Standardnamen):",
    confirmDeleteCopy: "{item} und den zugehörigen Checklisten-Fortschritt löschen?",
    invalidCopyName: "Namen dürfen höchstens 60 Zeichen lang sein.",
    hideItem: "Ausblenden",
    unhideItem: "Einblenden",
    dragItem: "{item} neu anordnen; mit Pfeiltasten verschieben",
    collectionEyebrow: "DEINE SAMMLUNG",
    collectionTitle: "Verzauberungen",
    searchLabel: "Items oder Verzauberungen suchen",
    searchPlaceholder: "Item suchen...",
    categoryAll: "Alle",
    categoryArmor: "Rüstung",
    categoryWeapons: "Waffen",
    categoryTools: "Werkzeuge",
    categoryHiddenItems: "Verborgene Items",
    incompleteOnly: "Nur unvollständige Items anzeigen",
    hideCompletedRows: "Abgeschlossene Checklistenpunkte ausblenden",
    incompleteEmptyState: "Alle passenden Items sind abgeschlossen.",
    categoryCollectibles: "Sammlerstücke",
    collectiblesEyebrow: "ENTDECKEN UND SAMMELN",
    collectiblesTitle: "Scherben, Muster,<br /><span>Hörner und mehr.</span>",
    collectiblesDescription: "Verfolge Schmiedevorlagen, Schallplatten, Ziegenhörner, Töpferscherben und Bannermuster samt Fund- oder Herstellungsort.",
    collectiblesSearchLabel: "Sammlerstücke oder Fundorte suchen",
    collectiblesSearchPlaceholder: "Sammlerstücke oder Fundorte suchen...",
    collectionAll: "Alle",
    collectionTemplates: "Schmiedevorlagen",
    collectionMusic: "Schallplatten",
    collectionHorns: "Ziegenhörner",
    collectionSherds: "Töpferscherben",
    collectionBannerPatterns: "Bannermuster",
    collectionHidden: "Verborgene",
    collectiblesEmptyState: "Keine Sammlerstücke gefunden. Versuch einen anderen Suchbegriff.",
    collectiblesIncompleteEmptyState: "Alle passenden Sammlerstücke sind gesammelt.",
    mobsEmptyState: "Keine zuchtfähigen Mobs für diese Suche gefunden.",
    mobsEyebrow: "ZUCHT-LEITFADEN",
    mobsTitle: "Zuchtfähige Mobs sammeln",
    mobsChecklistTitle: "Zuchtfähige Mobs",
    mobsDescription: "Verfolge alle zuchtfähigen Mobs und erfahre, welches Futter und welche Bedingungen Nachwuchs ermöglichen.",
    mobsSearchLabel: "Mobs oder Zuchtfutter suchen",
    mobsSearchPlaceholder: "Mobs oder Zuchtfutter suchen...",
    mobsIncompleteEmptyState: "Alle passenden Mobs sind gesammelt.",
    breedingGuideNote: "Meist fütterst du zwei erwachsene Mobs derselben Art je mit einem passenden Futter. Pferde und Esel können gemeinsam ein Maultier zeugen. Besondere Bedingungen und Eier stehen auf den Karten.",
    breedingFood: "Zuchtfutter",
    offspring: "Nachwuchs",
    mobCollected: "Gesammelt",
    guideNote: "Die Angaben sind einzelne Ambossarbeiten. In Überleben/Abenteuer darf jede Arbeit höchstens 39 Level kosten; ab 40 wird sie abgelehnt. Vorarbeit kann die Kosten erhöhen.",
    emptyState: "Keine Items gefunden. Versuch einen anderen Suchbegriff.",
    footerNote: "Dein nächstes Abenteuer wartet.",
    imageAttribution: "Bilder stammen von",
    optional: "OPTIONAL",
    exclusive: "EINE AUSWAHL",
    bookCombination: "BUCH-KOMBINATION",
    levelsFromGuide: "Level laut Guide",
    complete: "abgeschlossen",
    progressAria: "Checklisten-Fortschritt",
    undoProgress: "Fortschritt für {item} aktualisiert.",
    undoAction: "Rückgängig",
    confirmReset: "Den gesamten Checklisten-Fortschritt zurücksetzen?",
    confirmResetItem: "Den Fortschritt für {item} zurücksetzen?",
    resetItem: "Zurücksetzen",
    resetItemLabel: "Fortschritt für {item} zurücksetzen",
    foundAt: "FUNDORT",
    duplicateWithLabel: "DUPLIZIEREN MIT",
    glossaryTitle: "Glossar",
    glossaryEyebrow: "SPIEL-LEITFADEN",
    glossaryDescription: "Ein kurzes Nachschlagewerk zu Minecraft-Items, Spielmechaniken und Checklistenbegriffen.",
    glossaryEnchantmentTerm: "Verzauberung",
    glossaryEnchantmentDefinition: "Ein besonderer Effekt für Ausrüstung, meist angewendet am Zaubertisch oder mit einem verzauberten Buch und Amboss.",
    glossaryExclusiveTerm: "Unvereinbare Verzauberungen",
    glossaryExclusiveDefinition: "Manche Verzauberungen können nicht gemeinsam auf einem Item liegen. Die Checkliste bündelt solche Alternativen zur Einzelauswahl.",
    glossaryAnvilTerm: "Ambosskosten",
    glossaryAnvilDefinition: "Die Erfahrungslevel für eine Ambossarbeit. In Überleben/Abenteuer gilt ein Limit von 39 Leveln pro Arbeit; ab 40 wird sie abgelehnt.",
    glossaryTemplateTerm: "Schmiedevorlage",
    glossaryTemplateDefinition: "Ein in Strukturen gefundenes Item, das am Schmiedetisch zum Aufwerten von Diamantausrüstung oder für Rüstungsverzierungen dient.",
    glossaryArmorTrimTerm: "Rüstungsverzierung",
    glossaryArmorTrimDefinition: "Ein kosmetisches Muster, das mit einer Schmiedevorlage auf Rüstung kommt. Das Material ändert die Farbe, nicht die Rüstungswerte.",
    glossaryMusicDiscTerm: "Schallplatte",
    glossaryMusicDiscDefinition: "Ein sammelbarer Tonträger, der in einer Musikbox abgespielt wird.",
    glossaryPriorWorkTerm: "Vorarbeit am Amboss",
    glossaryPriorWorkDefinition: "Vorherige Ambossarbeiten an einem Item erhöhen die Levelkosten späterer Arbeitsschritte.",
    glossaryNoteTerm: "Notiz",
    glossaryNoteDefinition: "Ein datierter Eintrag mit Name und Beschreibung. Beim Abschließen wird das aktuelle Datum automatisch gespeichert; die Notiz kann auch verborgen werden.",
    glossaryNoteChecklistTerm: "Notiz-Checkliste",
    glossaryNoteChecklistDefinition: "Eine optionale Aufgabenliste aus nicht leeren Zeilen einer Notiz; jede Aufgabe wird separat gespeichert.",
    glossaryHiddenEntryTerm: "Verborgener Eintrag",
    glossaryHiddenEntryDefinition: "Ein Item oder eine Notiz außerhalb der normalen Liste. Im Tab „Verborgen“ kann es wieder eingeblendet werden; der Fortschritt bleibt erhalten.",
    glossaryGearCopyTerm: "Ausrüstungskopie",
    glossaryGearCopyDefinition: "Ein dupliziertes Gear-Item mit eigenständigem Verzauberungsfortschritt. Kopien lassen sich umbenennen und löschen, Originale nicht.",
    glossaryPotterySherdTerm: "Töpferscherbe",
    glossaryPotterySherdDefinition: "Ein dekoratives Fragment, das sich durch Ausbürsten von verdächtigem Sand oder Kies und durch Zerbrechen verzierter Krüge finden lässt. Scherben dienen zum Herstellen verzierter Krüge.",
    glossaryBannerPatternTerm: "Bannermuster",
    glossaryBannerPatternDefinition: "Ein wiederverwendbares Item, das mit einem Banner und Farbstoff im Webstuhl ein Muster aufbringt. Manche Muster werden hergestellt, andere stammen aus Strukturen oder Handel.",
    glossaryGoatHornTerm: "Ziegenhorn",
    glossaryGoatHornDefinition: "Ein sammelbares Item mit acht Varianten, das erwachsene Ziegen beim Rammen natürlich vorkommender harter Blöcke fallen lassen. Vier Töne stammen von normalen Ziegen, vier von Schreiziegen.",
    glossaryBreedableMobTerm: "Zuchtfähiger Mob",
    glossaryBreedableMobDefinition: "Ein Mob, der Nachwuchs bekommen kann. Der Zucht-Leitfaden nennt Futter, Paarung und besondere Bedingungen.",
    glossaryVillagerTradeTerm: "Dorfbewohner-Handel",
    glossaryVillagerTradeDefinition: "Ein Item, das ein Dorfbewohner-Beruf ankauft oder anbietet. Die Handels-Checkliste erfasst einzigartige Items, nicht Handelsstufen, Preise oder Mengen.",
    glossaryEditionVersionTerm: "Edition und Version",
    glossaryEditionVersionDefinition: "Die ausgewählte Java- oder Bedrock-Edition und Minecraft-Version. Das Profil bestimmt, welche Items und Checklistenpunkte verfügbar sind.",
    glossaryCollectionProgressTerm: "Sammelfortschritt",
    glossaryCollectionProgressDefinition: "Jedes Sammlerstück hat eine Checkbox. Der Fortschritt wird in diesem Browser gespeichert; das Ausblenden eines Eintrags löscht ihn nicht.",
    glossaryIncompleteFilterTerm: "Filter für offene Einträge",
    glossaryIncompleteFilterDefinition: "Zeigt nur Items mit noch offenen Checklistenpunkten. Der Filter ändert die Ansicht, nicht den gespeicherten Fortschritt.",
    madeBy: "Erstellt von",
    madeByName: "minCoding404",
    storageReadError: "Dein Browser konnte den gespeicherten Fortschritt nicht laden",
    storageWriteError: "Dein Fortschritt bleibt nur in diesem Tab erhalten",
    netheriteUpgrade: "Zu Netherit aufwerten",
    netheriteUpgradeTooltip: "Abhaken, sobald du das Diamant-Item zu Netherit aufgewertet hast.",
    achievementEyebrow: "MEILENSTEINE",
    achievementTitle: "Abzeichen & Meilensteine.",
    achievementDescription: "Vervollständige Item-Sets und schalte Abzeichen für deine gewählte Edition und Version frei.",
    milestonesTitle: "Fortschrittsmeilensteine",
    badgesTitle: "Set-Abzeichen",
    badgeUnlocked: "Freigeschaltet",
    badgeLocked: "In Arbeit",
    badgeSteps: "{done} / {total} Schritte",
    armorBadge: "Rüstungsset",
    armorBadgeDescription: "Schließe alle Checklisten-Items der Rüstung ab.",
    weaponsBadge: "Waffenarsenal",
    weaponsBadgeDescription: "Schließe alle Checklisten-Items der Waffen ab.",
    toolsBadge: "Werkzeugmeister",
    toolsBadgeDescription: "Schließe alle Checklisten-Items der Werkzeuge ab.",
    collectiblesBadge: "Sammler",
    collectiblesBadgeDescription: "Sammle alle verfügbaren Sammlerstücke.",
    mobsBadge: "Bestiarium",
    mobsBadgeDescription: "Sammle alle zuchtfähigen Mobs.",
    completionBadge: "Komplettist",
    completionBadgeDescription: "Schließe alle Checklisten-Items dieses Profils ab.",
  },
};

const TASK_NOTES_EN = {
  "Nur Java Edition": "Java Edition only.",
  "Verbraucht beim Ausfallschritt viel Hunger.": "Consumes a lot of hunger when lunging.",
  "Schnellladen III gibt es nicht am Zaubertisch.": "Quick Charge III is not available from an enchanting table.",
  "Wirkt in Java Edition vor allem gegen aquatische Kreaturen; in Bedrock Edition breiter wirksam.": "Mainly affects aquatic mobs in Java Edition; has broader effect in Bedrock Edition.",
  "Nur Bedrock Edition": "Bedrock Edition only.",
};

function copy() {
  return UI_COPY[language];
}

function versionAtLeast(requiredVersion, version = selectedVersion) {
  const required = requiredVersion.split(".").map(Number);
  const selected = version.split(".").map(Number);
  for (let index = 0; index < Math.max(required.length, selected.length); index += 1) {
    const difference = (selected[index] ?? 0) - (required[index] ?? 0);
    if (difference !== 0) return difference > 0;
  }
  return true;
}

function isEditionAvailable(entry, targetEdition = edition) {
  const note = entry.note ?? "";
  if (/Nur Java Edition/.test(note) && targetEdition !== "java") return false;
  if (/Nur Bedrock Edition/.test(note) && targetEdition !== "bedrock") return false;
  return true;
}

function getAvailableItems(items, profile = { edition, version: selectedVersion }) {
  const isVersionAvailable = (version) => versionAtLeast(version, profile.version);
  const isProfileAvailable = (entry) => isEditionAvailable(entry, profile.edition);
  return items.flatMap((item) => {
    const minVersion = ITEM_MIN_VERSIONS[item.id] ?? COLLECTIBLE_MIN_VERSIONS[item.id] ?? "1.0";
    if (!isVersionAvailable(minVersion) || (item.editions && !item.editions.includes(profile.edition))) return [];
    const tasks = item.tasks.filter((task) => isVersionAvailable(TASK_MIN_VERSIONS[task.id] ?? "1.0") && isProfileAvailable(task));
    const choices = (item.choices ?? [])
      .map((choice) => ({
        ...choice,
        options: choice.options.filter((option) => isVersionAvailable(TASK_MIN_VERSIONS[option.id] ?? "1.0") && isProfileAvailable(option)),
      }))
      .filter((choice) => choice.options.length > 0);
    return [{
      ...item,
      tasks,
      choices,
      netheriteUpgrade: Boolean(item.netheriteUpgrade && isVersionAvailable("1.16")),
    }];
  });
}

function getAvailableTradingProfessions() {
  const bookEnchantments = getTradeableEnchantments(getAvailableItems(ITEMS));
  return VILLAGER_PROFESSIONS.map((profession) => {
    const trades = profession.trades.filter((trade) => versionAtLeast(trade.minVersion ?? "1.0", selectedVersion));
    const tradeableItems = buildTradeableItems(profession, trades, bookEnchantments);
    return {
      ...profession,
      trades,
      tradeableItems,
      tasks: tradeableItems.map(({ id, name, english }) => ({ id, name, english })),
    };
  });
}

function sortItems(items) {
  const positions = new Map(itemOrder.map((itemId, index) => [itemId, index]));
  const originalPositions = new Map(items.map((item, index) => [item.id, index]));
  return [...items].sort((first, second) => {
    const firstPosition = positions.get(first.id) ?? Number.MAX_SAFE_INTEGER;
    const secondPosition = positions.get(second.id) ?? Number.MAX_SAFE_INTEGER;
    return firstPosition - secondPosition || originalPositions.get(first.id) - originalPositions.get(second.id);
  });
}

function getAllOrderedItems() {
  const copies = customItems.map((customItem) => ({
    ...ITEMS.find((item) => item.id === customItem.sourceId),
    id: customItem.id,
    baseItemId: customItem.sourceId,
    customItemId: customItem.id,
    customName: customItem.customName,
    copyNumber: customItem.copyNumber,
  }));
  return sortItems([...ITEMS, ...COLLECTIBLES, ...MOBS, ...copies]);
}

function persistLayout(nextHiddenItems, nextOrder, nextCustomItems = customItems) {
  try {
    const layout = sanitizeChecklistLayout({
      hidden: [...nextHiddenItems],
      order: nextOrder,
    }, nextCustomItems);
    localStorage.setItem(LAYOUT_KEY, JSON.stringify(layout));
    hiddenItems = new Set(layout.hidden);
    itemOrder = layout.order;
    showStorageNotice("");
    return true;
  } catch (error) {
    showStorageNotice(`${copy().storageWriteError}: ${error.message}`);
    return false;
  }
}

function getAvailableGearItems(profile = { edition, version: selectedVersion }) {
  const availableItems = getAvailableItems(ITEMS, profile);
  const itemsById = new Map(availableItems.map((item) => [item.id, item]));
  const copies = customItems.flatMap((customItem) => {
    const source = itemsById.get(customItem.sourceId);
    return source ? [{
      ...source,
      id: customItem.id,
      baseItemId: customItem.sourceId,
      customItemId: customItem.id,
      customName: customItem.customName,
      copyNumber: customItem.copyNumber,
    }] : [];
  });
  return sortItems([...availableItems, ...copies]);
}

function getItemById(itemId) {
  const item = [...ITEMS, ...COLLECTIBLES, ...MOBS, ...getAvailableTradingProfessions()].find((entry) => entry.id === itemId);
  if (item) return item;
  const customItem = customItems.find((entry) => entry.id === itemId);
  const source = customItem && ITEMS.find((entry) => entry.id === customItem.sourceId);
  return source ? {
    ...source,
    id: customItem.id,
    baseItemId: source.id,
    customItemId: customItem.id,
    customName: customItem.customName,
    copyNumber: customItem.copyNumber,
  } : null;
}

function itemDisplayName(item) {
  if (item.customItemId) {
    if (item.customName) return item.customName;
    const source = ITEMS.find((entry) => entry.id === item.baseItemId);
    const sourceName = itemNames[item.baseItemId] ?? (language === "de" ? source.name : source.english);
    return `${sourceName} (${copy().copySuffix} ${item.copyNumber})`;
  }
  return itemNames[item.id] ?? (language === "de" ? item.name : item.english);
}

function renderVersionOptions() {
  const profiles = VERSION_PROFILES[edition];
  if (!profiles.some((profile) => profile.version === selectedVersion)) selectedVersion = profiles[0].version;
  versionSelect.innerHTML = profiles.map((profile) => `<option value="${profile.version}">${profile.label}</option>`).join("");
  versionSelect.value = selectedVersion;
}

storageNotice.className = "storage-notice";
storageNotice.setAttribute("role", "status");
storageNotice.hidden = true;

function showStorageNotice(message) {
  storageNotice.textContent = message;
  storageNotice.hidden = !message;
}

function getBrowserLanguage() {
  const preferredLanguages = navigator.languages?.length ? navigator.languages : [navigator.language];
  const supportedLanguage = preferredLanguages
    .map((locale) => locale.split("-")[0].toLowerCase())
    .find((locale) => locale === "de" || locale === "en");
  return supportedLanguage ?? "en";
}

function readState() {
  language = getBrowserLanguage();
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    const savedLanguage = localStorage.getItem(LANGUAGE_KEY);
    const savedEdition = localStorage.getItem(EDITION_KEY);
    const savedVersion = localStorage.getItem(VERSION_KEY);
    const savedCustomItems = localStorage.getItem(CUSTOM_ITEMS_KEY);
    const savedItemNames = localStorage.getItem(ITEM_NAMES_KEY);
    const savedLayout = localStorage.getItem(LAYOUT_KEY);
    const savedNotes = localStorage.getItem(NOTES_KEY);
    state = saved ? JSON.parse(saved) : {};
    if (savedCustomItems) {
      try {
        customItems = sanitizeCustomItems(JSON.parse(savedCustomItems));
      } catch (error) {
        customItems = [];
        showStorageNotice(`${copy().storageReadError}: ${error.message}`);
      }
    }
    if (savedItemNames) {
      try {
        itemNames = sanitizeItemNames(JSON.parse(savedItemNames));
      } catch (error) {
        itemNames = {};
        showStorageNotice(`${copy().storageReadError}: ${error.message}`);
      }
    }
    if (savedLayout) {
      try {
        const layout = sanitizeChecklistLayout(JSON.parse(savedLayout), customItems);
        hiddenItems = new Set(layout.hidden);
        itemOrder = layout.order;
      } catch (error) {
        hiddenItems = new Set();
        itemOrder = [];
        showStorageNotice(`${copy().storageReadError}: ${error.message}`);
      }
    }
    if (savedNotes) {
      try {
        notes = sanitizeNotes(JSON.parse(savedNotes));
      } catch (error) {
        notes = [];
        showStorageNotice(`${copy().storageReadError}: ${error.message}`);
      }
    }
    if (!state || typeof state !== "object" || Array.isArray(state)) state = {};
    if (savedLanguage === "de" || savedLanguage === "en") language = savedLanguage;
    if (savedEdition === "java" || savedEdition === "bedrock") edition = savedEdition;
    if (SUPPORTED_VERSIONS.includes(savedVersion)) selectedVersion = savedVersion;
  } catch (error) {
    state = {};
    customItems = [];
    itemNames = {};
    hiddenItems = new Set();
    notes = [];
    itemOrder = [];
    showStorageNotice(`${copy().storageReadError}: ${error.message}`);
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    showStorageNotice("");
  } catch (error) {
    showStorageNotice(`${copy().storageWriteError}: ${error.message}`);
  }
}

function saveLanguage() {
  try {
    localStorage.setItem(LANGUAGE_KEY, language);
    showStorageNotice("");
  } catch (error) {
    showStorageNotice(`${copy().storageWriteError}: ${error.message}`);
  }
}

function saveProfile() {
  try {
    localStorage.setItem(EDITION_KEY, edition);
    localStorage.setItem(VERSION_KEY, selectedVersion);
    showStorageNotice("");
  } catch (error) {
    showStorageNotice(`${copy().storageWriteError}: ${error.message}`);
  }
}

function persistCustomItems(items) {
  try {
    localStorage.setItem(CUSTOM_ITEMS_KEY, JSON.stringify(items));
    showStorageNotice("");
    return true;
  } catch (error) {
    showStorageNotice(`${copy().storageWriteError}: ${error.message}`);
    return false;
  }
}

function persistItemNames(names) {
  try {
    const sanitized = sanitizeItemNames(names);
    localStorage.setItem(ITEM_NAMES_KEY, JSON.stringify(sanitized));
    itemNames = sanitized;
    showStorageNotice("");
    return true;
  } catch (error) {
    showStorageNotice(`${copy().storageWriteError}: ${error.message}`);
    return false;
  }
}

function persistNotes(nextNotes) {
  try {
    localStorage.setItem(NOTES_KEY, JSON.stringify(nextNotes));
    showStorageNotice("");
    return true;
  } catch (error) {
    showStorageNotice(`${copy().storageWriteError}: ${error.message}`);
    return false;
  }
}

function persistBackup(progress, items, names, layout, savedNotes, preferences) {
  const updates = [
    [STORAGE_KEY, JSON.stringify(progress)],
    [CUSTOM_ITEMS_KEY, JSON.stringify(items)],
    [ITEM_NAMES_KEY, JSON.stringify(names)],
    [LAYOUT_KEY, JSON.stringify(layout)],
    [NOTES_KEY, JSON.stringify(savedNotes)],
    [LANGUAGE_KEY, preferences.language],
    [EDITION_KEY, preferences.edition],
    [VERSION_KEY, preferences.version],
  ];
  const previous = [];
  try {
    for (const [key] of updates) previous.push([key, localStorage.getItem(key)]);
    for (const [key, value] of updates) localStorage.setItem(key, value);
    return true;
  } catch (error) {
    const rollbackErrors = [];
    for (const [key, value] of previous) {
      try {
        if (value === null) localStorage.removeItem(key);
        else localStorage.setItem(key, value);
      } catch (rollbackError) {
        rollbackErrors.push(rollbackError.message);
      }
    }
    const rollbackNote = rollbackErrors.length ? ` (${rollbackErrors.join("; ")})` : "";
    showStorageNotice(`${copy().storageWriteError}: ${error.message}${rollbackNote}`);
    return false;
  }
}

function translateStaticText() {
  const text = copy();
  document.documentElement.lang = language;
  document.title = text.title;
  document.querySelector('meta[name="description"]').content = text.metaDescription;
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const translated = text[element.dataset.i18n];
    if (translated !== undefined) element.textContent = translated;
  });
  document.querySelectorAll("[data-i18n-html]").forEach((element) => {
    const translated = text[element.dataset.i18nHtml];
    if (translated !== undefined) element.innerHTML = translated;
  });
  searchInput.placeholder = text.searchPlaceholder;
  searchInput.setAttribute("aria-label", text.searchLabel);
  collectibleSearchInput.placeholder = text.collectiblesSearchPlaceholder;
  collectibleSearchInput.setAttribute("aria-label", text.collectiblesSearchLabel);
  mobSearchInput.placeholder = text.mobsSearchPlaceholder;
  mobSearchInput.setAttribute("aria-label", text.mobsSearchLabel);
  tradesSearchInput.placeholder = text.tradesSearchPlaceholder;
  tradesSearchInput.setAttribute("aria-label", text.tradesSearchLabel);
  incompleteOnlyCheckbox.setAttribute("aria-label", text.incompleteOnly);
  collectiblesIncompleteOnlyCheckbox.setAttribute("aria-label", text.incompleteOnly);
  mobsIncompleteOnlyCheckbox.setAttribute("aria-label", text.incompleteOnly);
  hideCompletedRowsCheckboxes.forEach((checkbox) => checkbox.setAttribute("aria-label", text.hideCompletedRows));
  languageSelect.setAttribute("aria-label", text.languageLabel);
  editionSelect.setAttribute("aria-label", text.editionLabel);
  versionSelect.setAttribute("aria-label", text.versionLabel);
  document.querySelector(".site-navigation").setAttribute("aria-label", text.navigationLabel);
  document.querySelector(".backup-actions").setAttribute("aria-label", text.backupToolsLabel);
  document.querySelectorAll(".progress-panel").forEach((panel) => panel.setAttribute("aria-label", text.progressAria));
  document.querySelectorAll(".progress-track").forEach((track) => track.setAttribute("aria-label", text.progressAria));
  document.querySelector("#category-tabs").setAttribute("aria-label", `${text.navEnchantments}: ${text.categoryAll}, ${text.categoryArmor}, ${text.categoryWeapons}, ${text.categoryTools}, ${text.categoryHiddenItems}`);
  document.querySelector("#collectible-tabs").setAttribute("aria-label", `${text.navCollectibles}: ${text.collectionAll}, ${text.collectionTemplates}, ${text.collectionMusic}, ${text.collectionHorns}, ${text.collectionSherds}, ${text.collectionBannerPatterns}, ${text.collectionHidden}`);
  document.querySelector("#mobs-page").setAttribute("aria-label", text.navMobs);
  document.querySelector("#trades-page").setAttribute("aria-label", text.navTrades);
  document.querySelector("#planner-page").setAttribute("aria-label", text.navPlanner);
  document.querySelector("#note-filters").setAttribute("aria-label", `${text.navNotes}: ${text.noteFilterAll}, ${text.noteFilterOpen}, ${text.noteFilterCompleted}, ${text.noteFilterHidden}`);
}

function selectLanguage(value) {
  language = value === "de" ? "de" : "en";
  languageSelect.value = language;
  translateStaticText();
  renderCards();
  renderCollectibleCards();
  renderMobCards();
  renderTradingCards();
  renderNotes();
  saveLanguage();
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[character]);
}

function getLocalDate() {
  const date = new Date();
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function formatNoteDate(value) {
  if (!value) return "";
  const date = new Date(`${value}T00:00:00Z`);
  return new Intl.DateTimeFormat(language === "de" ? "de-DE" : "en-US", {
    dateStyle: "medium",
    timeZone: "UTC",
  }).format(date);
}

function renderNotes() {
  noteFilterButtons.forEach((button) => {
    const active = button.dataset.noteFilter === noteFilter;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });

  const visibleNotes = [...notes]
    .filter((note) => noteFilter === "hidden" ? note.hidden : !note.hidden)
    .filter((note) => noteFilter === "all" || noteFilter === "hidden"
      || (noteFilter === "completed" ? Boolean(note.completedDate) : !note.completedDate))
    .sort((first, second) => second.createdDate.localeCompare(first.createdDate)
      || Number(second.id.slice(5)) - Number(first.id.slice(5)));
  noteList.innerHTML = visibleNotes.map((note) => {
    const completed = Boolean(note.completedDate);
    const doneTasks = note.checklist.filter((task) => task.done).length;
    const checklist = note.checklist.length ? `
      <div class="note-checklist">
        <div class="note-checklist-heading"><strong>${copy().noteChecklistHeading}</strong><span>${copy().noteChecklistProgress.replace("{done}", String(doneTasks)).replace("{total}", String(note.checklist.length))}</span></div>
        ${note.checklist.map((task, index) => ({ task, index }))
          .filter(({ task }) => !hideCompletedRows || !task.done)
          .map(({ task, index }) => `
          <label class="note-checklist-task${task.done ? " is-done" : ""}">
            <input type="checkbox" data-note-task="${note.id}" data-note-task-index="${index}" ${task.done ? "checked" : ""} />
            <span>${escapeHTML(task.text)}</span>
          </label>`).join("")}
      </div>` : "";
    const status = `${note.hidden ? `${copy().noteHidden} · ` : ""}${completed ? copy().noteFilterCompleted : copy().noteFilterOpen}`;
    return `
      <article class="note-card${completed ? " is-completed" : ""}${note.hidden ? " is-hidden" : ""}" data-note-card="${note.id}">
        <div class="note-card-heading">
          <div>
            <h3 class="note-card-title">${escapeHTML(note.name)}</h3>
            <div class="note-card-meta"><span>${copy().noteCreatedDateLabel}: ${formatNoteDate(note.createdDate)}</span>${completed ? `<span>${copy().noteCompletedOn}: ${formatNoteDate(note.completedDate)}</span>` : ""}<span class="note-status">${status}</span></div>
          </div>
        </div>
        <p class="note-card-description">${escapeHTML(note.description)}</p>
        ${checklist}
        <div class="note-card-footer">
          <div class="note-completion"><button type="button" class="text-button" data-note-complete="${note.id}">${completed ? copy().noteReopen : copy().noteComplete}</button></div>
          <div class="note-card-actions">
            <button type="button" class="text-button" data-note-visibility="${note.id}">${note.hidden ? copy().noteShow : copy().noteHide}</button>
          </div>
        </div>
      </article>`;
  }).join("");
  noteEmptyState.hidden = visibleNotes.length !== 0;
}

function updateNote(noteId, updater) {
  const nextNotes = notes.map((note) => note.id === noteId ? updater(note) : note);
  if (!persistNotes(nextNotes)) return false;
  notes = nextNotes;
  renderNotes();
  return true;
}

function itemState(item) {
  if (!state[item.id] || typeof state[item.id] !== "object") state[item.id] = { tasks: {}, choices: {} };
  if (!state[item.id].tasks || typeof state[item.id].tasks !== "object") state[item.id].tasks = {};
  if (!state[item.id].choices || typeof state[item.id].choices !== "object") state[item.id].choices = {};
  return state[item.id];
}

function itemSearchText(item) {
  return [
    itemDisplayName(item),
    item.name,
    item.english,
    item.customName,
    ...item.tasks.flatMap((task) => [task.name, task.english]),
    ...(item.choices ?? []).flatMap((choice) => [choice.label, ...choice.options.flatMap((option) => [option.name, option.english])]),
    ...(item.netheriteUpgrade ? ["diamond", "netherite", "diamant", "netherit"] : []),
    item.location,
    item.locationEn,
    ...(item.materials ?? []).flatMap((material) => [material.name, material.english]),
  ].join(" ").toLocaleLowerCase("de");
}

function tooltipAttributes(description) {
  return description?.trim() ? ` data-tooltip="${escapeHTML(description)}"` : "";
}

function renderTask(item, task) {
  const checked = Boolean(itemState(item).tasks[task.id]);
  if (hideCompletedRows && checked) return "";
  const key = `${item.id}-${task.id}`;
  const taskName = language === "de" ? task.name : task.english;
  const note = language === "de" ? task.note : task.noteEn ?? TASK_NOTES_EN[task.note] ?? task.note;
  const description = [
    language === "de" ? ENCHANTMENT_INFO[task.english] : ENCHANTMENT_INFO_EN[task.english],
    note,
  ].filter(Boolean).join(" ");
  return `
    <label class="enchantment-row${checked ? " is-checked" : ""}" for="${key}"${tooltipAttributes(description)}>
      <input id="${key}" type="checkbox" data-item="${item.id}" data-task="${task.id}" ${checked ? "checked" : ""} />
      <span class="custom-check" aria-hidden="true"></span>
      <span class="enchantment-copy">
        <span class="enchantment-name">${escapeHTML(taskName)}${task.optional ? `<span class="optional-tag">${copy().optional}</span>` : ""}</span>
        ${language === "de" && (task.english || note) ? `<span class="enchantment-meta">${escapeHTML(task.english)}${note ? ` <span class="item-note">${escapeHTML(note)}</span>` : ""}</span>` : note ? `<span class="enchantment-meta"><span class="item-note">${escapeHTML(note)}</span></span>` : ""}
      </span>
    </label>`;
}

function renderNetheriteUpgrade(item) {
  if (!item.netheriteUpgrade) return "";
  const checked = Boolean(itemState(item).tasks["netherite-upgrade"]);
  if (hideCompletedRows && checked) return "";
  const key = `${item.id}-netherite-upgrade`;
  const description = copy().netheriteUpgradeTooltip;
  return `
    <label class="enchantment-row netherite-upgrade" for="${key}"${tooltipAttributes(description)}>
      <input id="${key}" type="checkbox" data-item="${item.id}" data-task="netherite-upgrade" ${checked ? "checked" : ""} />
      <span class="custom-check" aria-hidden="true"></span>
      <span class="enchantment-copy"><span class="enchantment-name">${copy().netheriteUpgrade}</span></span>
    </label>`;
}

function renderChoice(item, choice) {
  const selected = itemState(item).choices[choice.id] ?? "";
  if (hideCompletedRows && selected) return "";
  const name = `${item.id}-${choice.id}`;
  const label = language === "de" ? choice.label : CHOICE_LABELS_EN[choice.label] ?? choice.label;
  return `
    <fieldset class="choice-group">
      <legend>${escapeHTML(label)} <span class="exclusive-label">${copy().exclusive}</span></legend>
      <div class="choice-options">
        ${choice.options.map((option) => {
          const checked = selected === option.id;
          const id = `${name}-${option.id}`;
          const optionName = language === "de" ? option.name : option.english;
          const description = language === "de" ? ENCHANTMENT_INFO[option.english] : ENCHANTMENT_INFO_EN[option.english];
          return `
            <label class="choice-option${checked ? " is-selected" : ""}" for="${id}"${tooltipAttributes(description)}>
              <input id="${id}" type="radio" name="${name}" value="${option.id}" data-item="${item.id}" data-choice="${choice.id}" ${checked ? "checked" : ""} />
              <span class="radio-mark" aria-hidden="true"></span>
              <span><span class="choice-name">${escapeHTML(optionName)}</span>${language === "de" ? `<span class="choice-meta">${escapeHTML(option.english)}</span>` : ""}</span>
            </label>`;
        }).join("")}
      </div>
    </fieldset>`;
}

function renderRecipe(recipe) {
    if (!recipe) return "";
    const itemName = language === "de" ? recipe.item : ITEMS.find((item) => item.id === recipe.itemId).english;
    return `
      <section class="item-recipe" aria-label="${language === "de" ? "Günstigste Buchreihenfolge für" : "Lowest-cost book order for"} ${escapeHTML(itemName)}">
        <div class="item-recipe-heading">
          <span class="recipe-kicker">${copy().bookCombination}</span>
          <span class="recipe-total"><strong>${recipe.levels}</strong> ${copy().levelsFromGuide}</span>
        </div>
        <ol>${recipe.sequence.map((step) => {
    const tooExpensive = step.cost >= 40;
    return `<li class="${tooExpensive ? "is-too-expensive" : ""}"><span>${escapeHTML(language === "de" ? step.description : step.descriptionEn)}</span><strong>${step.cost} ${language === "de" ? "Level" : "levels"}${tooExpensive ? `<small class="anvil-warning">${copy().anvilTooExpensive}</small>` : ""}</strong></li>`;
  }).join("")}</ol>
        ${recipe.note ? `<p class="recipe-note">${escapeHTML(language === "de" ? recipe.note : recipe.noteEn)}</p>` : ""}
      </section>`;
}

function getAnvilEnchantmentLabel(item, id) {
  const task = item.tasks.find((entry) => entry.id === id);
  if (task) return language === "de" ? task.name : task.english;
  for (const choice of item.choices ?? []) {
    for (const option of choice.options) {
      if (option.id === id) return language === "de" ? option.name : option.english;
      const enchantmentIndex = option.enchantmentIds?.indexOf(id) ?? -1;
      if (enchantmentIndex !== -1) {
        const label = language === "de" ? option.name : option.english;
        return label.split(" + ")[enchantmentIndex];
      }
    }
  }
  throw new RangeError(`Missing checklist label for anvil enchantment: ${id}.`);
}

function getChecklistAnvilContext(item) {
  const saved = state[item.id] ?? {};
  const targetIds = [];
  const appliedIds = [];
  const pendingChoices = [];
  for (const task of item.tasks) {
    const checked = Boolean(saved.tasks?.[task.id]);
    if (!task.optional || checked) targetIds.push(task.id);
    if (checked) appliedIds.push(task.id);
  }
  for (const choice of item.choices ?? []) {
    const selectedId = saved.choices?.[choice.id];
    if (!selectedId) {
      pendingChoices.push(choice);
      continue;
    }
    const selectedOption = choice.options.find((option) => option.id === selectedId);
    if (!selectedOption) continue;
    const enchantmentIds = selectedOption.enchantmentIds ?? [selectedOption.id];
    targetIds.push(...enchantmentIds);
    appliedIds.push(...enchantmentIds);
  }
  return { item, targetIds, appliedIds, pendingChoices };
}

function renderChecklistAnvilPlan(context) {
  const { item } = context;
  const plan = getCheapestAnvilPlan(context.targetIds, {
    appliedIds: context.appliedIds,
    edition,
    priorWorkCount: plannerPriorWorkCount,
  });
  const applied = context.appliedIds.map((id) => getAnvilEnchantmentLabel(item, id));
  const needed = plan.neededIds.map((id) => getAnvilEnchantmentLabel(item, id));
  const pendingChoices = context.pendingChoices.map((choice) => (
    language === "de" ? choice.label : CHOICE_LABELS_EN[choice.label] ?? choice.label
  ));
  const itemName = itemDisplayName(item);
  const levelLabel = language === "de" ? "Level" : "levels";
  const steps = plan.steps.map((step) => {
    const tooExpensive = step.cost >= 40;
    const description = step.type === "combine-books"
      ? copy().plannerCombineBooks
        .replace("{target}", getEnchantmentGroupLabel(item, step.targetIds))
        .replace("{sacrifice}", getEnchantmentGroupLabel(item, step.sacrificeIds))
      : copy().plannerApplyBook
        .replace("{enchantments}", getEnchantmentGroupLabel(item, step.enchantmentIds))
        .replace("{item}", itemName);
    return `<li class="${tooExpensive ? "is-too-expensive" : ""}"><span>${escapeHTML(description)}</span>
      <strong>${step.cost} ${levelLabel}${tooExpensive ? `<small class="anvil-warning">${escapeHTML(copy().anvilTooExpensive)}</small>` : ""}</strong>
    </li>`;
  }).join("");
  return `
    <p class="planner-source">${escapeHTML(copy().plannerFromChecklist.replace("{item}", itemName))}</p>
    <div class="planner-enchantment-state">
      <section><h3>${escapeHTML(copy().plannerAlreadyApplied)}</h3><p>${applied.length ? applied.map(escapeHTML).join(", ") : escapeHTML(copy().plannerNone)}</p></section>
      <section><h3>${escapeHTML(copy().plannerStillNeeded)}</h3><p>${needed.length ? needed.map(escapeHTML).join(", ") : escapeHTML(copy().plannerNoMissing)}</p></section>
    </div>
    ${pendingChoices.length ? `<p class="planner-choice-note">${escapeHTML(copy().plannerPendingChoice.replace("{choices}", pendingChoices.join(", ")))}</p>` : ""}
    <div class="planner-result-summary">
      <div><span class="planner-total-label">${copy().plannerTotal}</span><strong>${plan.totalLevels} ${levelLabel}</strong></div>
      <span class="planner-breakdown">${escapeHTML(copy().plannerStepCount.replace("{count}", String(plan.steps.length)))}</span>
    </div>
    ${steps ? `<ol class="planner-step-list">${steps}</ol>` : ""}`;
}

function getEnchantmentGroupLabel(item, enchantmentIds) {
  return enchantmentIds.map((id) => getAnvilEnchantmentLabel(item, id)).join(" + ");
}

function renderAnvilPlanner() {
  if (plannerChecklistContext) {
    const item = getItemById(plannerChecklistContext.item.id);
    plannerChecklistContext = item ? getChecklistAnvilContext(item) : null;
    if (item) plannerItemId = item.baseItemId ?? item.id;
  }
  const recipes = RECIPES.filter((recipe) => !recipe.editions || recipe.editions.includes(edition));
  if (!plannerChecklistContext && !recipes.some((recipe) => recipe.itemId === plannerItemId)) plannerItemId = recipes[0]?.itemId ?? "";
  const options = recipes.map((recipe) => {
    const item = ITEMS.find((entry) => entry.id === recipe.itemId);
    const name = language === "de" ? item.name : item.english;
    return `<option value="${recipe.itemId}">${escapeHTML(name)}</option>`;
  });
  if (plannerChecklistContext && !recipes.some((recipe) => recipe.itemId === plannerItemId)) {
    options.push(`<option value="${escapeHTML(plannerItemId)}">${escapeHTML(itemDisplayName(plannerChecklistContext.item))}</option>`);
  }
  plannerItemSelect.innerHTML = options.join("");
  plannerItemSelect.value = plannerItemId;
  plannerWorkSelect.innerHTML = Array.from({ length: 6 }, (_, count) => {
    const label = language === "de"
      ? `${count} ${count === 1 ? "Vorarbeit" : "Vorarbeiten"}`
      : `${count} ${count === 1 ? "prior use" : "prior uses"}`;
    return `<option value="${count}">${label}</option>`;
  }).join("");
  plannerWorkSelect.value = String(plannerPriorWorkCount);
  const plannerNote = document.querySelector(".planner-note");
  const checklistPlannerItemId = plannerChecklistContext
    ? plannerChecklistContext.item.baseItemId ?? plannerChecklistContext.item.id
    : "";
  if (plannerChecklistContext && checklistPlannerItemId === plannerItemId) {
    plannerNote.textContent = copy().plannerChecklistNote;
    plannerOutput.innerHTML = renderChecklistAnvilPlan(plannerChecklistContext);
    return;
  }
  plannerNote.textContent = copy().plannerNote;
  const recipe = recipes.find((entry) => entry.itemId === plannerItemId);
  if (!recipe) {
    plannerOutput.innerHTML = "";
    return;
  }
  const adjusted = getAdjustedRecipe(recipe, plannerPriorWorkCount);
  const levelLabel = language === "de" ? "Level" : "levels";
  plannerOutput.innerHTML = `
    <div class="planner-result-summary">
      <div><span class="planner-total-label">${copy().plannerTotal}</span><strong>${adjusted.levels} ${levelLabel}</strong></div>
      <span class="planner-breakdown">${adjusted.baseLevels} + ${adjusted.additionalLevels} ${copy().plannerAdditional}</span>
    </div>
    <ol class="planner-step-list">${adjusted.sequence.map((step) => {
      const tooExpensive = step.adjustedCost >= 40;
      return `
      <li class="${tooExpensive ? "is-too-expensive" : ""}"><span>${escapeHTML(language === "de" ? step.description : step.descriptionEn)}</span>
        <strong>${step.adjustedCost} ${levelLabel}${step.additionalCost ? `<small>${escapeHTML(copy().plannerPriorWorkStep.replace("{levels}", String(step.additionalCost)))}</small>` : ""}${tooExpensive ? `<small class="anvil-warning">${copy().anvilTooExpensive}</small>` : ""}</strong>
      </li>`;
    }).join("")}</ol>`;
}

function renderItem(item) {
  const tasks = item.tasks.map((task) => renderTask(item, task)).filter(Boolean).join("");
  const upgrade = renderNetheriteUpgrade(item);
  const choices = (item.choices ?? []).map((choice) => renderChoice(item, choice)).filter(Boolean).join("");
    const recipe = RECIPES.find((entry) => entry.itemId === (item.baseItemId ?? item.id)
      && (!entry.editions || entry.editions.includes(edition)));
  const taskCount = item.tasks.length + (item.choices?.length ?? 0) + Number(Boolean(item.netheriteUpgrade));
  const done = getCompletedTotal(state, [item]);
  const progress = taskCount ? Math.round((done / taskCount) * 100) : 0;
  const categoryName = (language === "de" ? CATEGORIES : CATEGORIES_EN)[item.category];
  const itemName = itemDisplayName(item);
  const isHidden = hiddenItems.has(item.id);
  const itemActions = `
    <button type="button" class="item-drag-handle" data-drag-item="${item.id}" aria-label="${escapeHTML(copy().dragItem.replace("{item}", itemName))}" title="${escapeHTML(copy().dragItem.replace("{item}", itemName))}">⋮⋮</button>
    ${!item.collectionType ? `<button type="button" class="item-action-button" data-duplicate-item="${item.baseItemId ?? item.id}">${copy().duplicateItem}</button>` : ""}
    ${!item.collectionType ? `<button type="button" class="item-action-button" data-open-anvil="${item.id}">${copy().openAnvilCalculator}</button>` : ""}
    ${!item.collectionType ? `<button type="button" class="item-action-button" data-rename-item="${item.id}">${copy().renameItem}</button>` : ""}
    ${item.customItemId ? `<button type="button" class="item-action-button item-delete-copy" data-delete-copy="${item.id}">${copy().deleteCopy}</button>` : ""}
    <button type="button" class="item-action-button" data-${isHidden ? "unhide" : "hide"}-item="${item.id}">${isHidden ? copy().unhideItem : copy().hideItem}</button>`;
  const location = language === "de" ? item.location : item.locationEn;
  const locationInfo = location ? `
      <div class="item-location">
        <span class="location-label">${copy().foundAt}</span>
        <p>${escapeHTML(location)}</p>
      </div>` : "";
  const duplicateWith = language === "de" ? item.duplicateWith : item.duplicateWithEn;
  const duplicationInfo = duplicateWith ? `
      <div class="item-location item-duplication">
        <span class="location-label">${copy().duplicateWithLabel}</span>
        <p>${escapeHTML(duplicateWith)}</p>
      </div>` : "";
  return `
    <article class="item-card${progress > 0 ? " has-enchantment" : ""}${isHidden ? " is-hidden" : ""}" data-item-card="${item.id}"${item.customItemId ? ' data-item-copy="true"' : ""}>
      <div class="item-card-top">
        <div class="item-art" data-glyph="${escapeHTML(item.glyph)}">
          <span class="item-fallback" aria-hidden="true">${escapeHTML(item.glyph)}</span>
          <img src="https://minecraft.wiki/Special:FilePath/${encodeURIComponent(item.image)}" alt="${escapeHTML(item.name)} in Minecraft" loading="lazy" />
          <span class="item-glint" aria-hidden="true"></span>
        </div>
        <div class="item-title">
          <span class="item-category">${escapeHTML(categoryName)}</span>
          <h3>${escapeHTML(itemName)}</h3>
          ${language === "de" ? `<span class="item-english">${escapeHTML(item.english)}</span>` : ""}
        </div>
        <div class="item-card-actions">
          <span class="item-progress">${done}<span>/${taskCount}</span></span>
          <button type="button" class="item-reset-button" data-reset-item="${item.id}" aria-label="${escapeHTML(copy().resetItemLabel.replace("{item}", itemName))}" ${done === 0 ? "disabled" : ""}>${copy().resetItem}</button>
        </div>
      </div>
      <div class="item-custom-actions">${itemActions}</div>
      <div class="item-progress-track"><span style="width:${progress}%"></span></div>
      ${locationInfo}
      ${duplicationInfo}
      <div class="enchantment-list">${tasks}${upgrade}</div>
      ${choices ? `<div class="choice-list">${choices}</div>` : ""}
      ${renderRecipe(recipe)}
    </article>`;
}

function renderMobCard(mob) {
  const collected = Boolean(state[mob.id]?.tasks?.collected);
  const itemName = language === "de" ? mob.name : mob.english;
  const image = `https://minecraft.wiki/Special:FilePath/${encodeURIComponent(mob.image)}`;
  const collectionTask = hideCompletedRows && collected ? "" : `
      <label class="enchantment-row mob-collection-toggle" for="${mob.id}-collected">
        <input id="${mob.id}-collected" type="checkbox" data-item="${mob.id}" data-task="collected" ${collected ? "checked" : ""} />
        <span class="custom-check" aria-hidden="true"></span>
        <span class="enchantment-copy"><span class="enchantment-name">${copy().mobCollected}</span></span>
      </label>`;
  return `
    <article class="item-card mob-card${collected ? " has-enchantment" : ""}" data-mob-card="${mob.id}">
      <div class="item-card-top">
        <div class="item-art" data-glyph="♥">
          <span class="item-fallback" aria-hidden="true">♥</span>
          <img src="${image}" alt="" loading="lazy" />
          <span class="item-glint" aria-hidden="true"></span>
        </div>
        <div class="item-title">
          <span class="item-category">${copy().navMobs}</span>
          <h3>${escapeHTML(itemName)}</h3>
        </div>
        <div class="item-card-actions"><span class="item-progress">${Number(collected)}<span>/1</span></span></div>
      </div>
      <div class="mob-breeding-details">
        <section><h4>${copy().breedingFood}</h4><p>${escapeHTML(language === "de" ? mob.breedingFood : mob.breedingFoodEn)}</p></section>
        <section><h4>${copy().offspring}</h4><p>${escapeHTML(language === "de" ? mob.offspring : mob.offspringEn)}</p></section>
        ${mob.breedingNote ? `<p class="mob-breeding-note">${escapeHTML(language === "de" ? mob.breedingNote : mob.breedingNoteEn)}</p>` : ""}
      </div>
      ${collectionTask}
    </article>`;
}

function getActiveItems(items) {
  return items.filter((item) => !hiddenItems.has(item.id));
}

function itemIsIncomplete(item) {
  return getCompletedTotal(state, [item]) < getTaskTotal([item]);
}

function renderCards() {
  const matchingItems = getAvailableGearItems()
    .filter((item) => category === "hidden"
      ? hiddenItems.has(item.id)
      : !hiddenItems.has(item.id) && (category === "all" || item.category === category))
    .filter((item) => itemSearchText(item).includes(query));
  const filtered = matchingItems.filter((item) => !incompleteOnly || itemIsIncomplete(item));
  grid.innerHTML = filtered.map(renderItem).join("");
  emptyState.hidden = filtered.length !== 0;
  emptyState.textContent = incompleteOnly && matchingItems.length ? copy().incompleteEmptyState : copy().emptyState;
  grid.hidden = filtered.length === 0;
  grid.querySelectorAll(".item-art img").forEach((image) => {
    image.addEventListener("error", () => {
      image.hidden = true;
      image.closest(".item-art").classList.add("image-unavailable");
    }, { once: true });
  });
  updateProgress();
  updateCategoryCounts();
  renderAnvilPlanner();
}

function renderCollectibleCards() {
  const matchingItems = sortItems(getAvailableItems(COLLECTIBLES))
    .filter((item) => collectibleType === "hidden"
      ? hiddenItems.has(item.id)
      : !hiddenItems.has(item.id) && (collectibleType === "all" || item.collectionType === collectibleType))
    .filter((item) => itemSearchText(item).includes(collectibleQuery));
  const filtered = matchingItems.filter((item) => !collectiblesIncompleteOnly || itemIsIncomplete(item));
  collectibleGrid.innerHTML = filtered.map(renderItem).join("");
  collectibleEmptyState.hidden = filtered.length !== 0;
  collectibleEmptyState.textContent = collectiblesIncompleteOnly && matchingItems.length
    ? copy().collectiblesIncompleteEmptyState
    : copy().collectiblesEmptyState;
  collectibleGrid.hidden = filtered.length === 0;
  collectibleGrid.querySelectorAll(".item-art img").forEach((image) => {
    image.addEventListener("error", () => {
      image.hidden = true;
      image.closest(".item-art").classList.add("image-unavailable");
    }, { once: true });
  });
  updateProgress();
  updateCategoryCounts();
}

function renderMobCards() {
  const matchingMobs = sortItems(MOBS).filter((mob) => [
    mob.name,
    mob.english,
    mob.breedingFood,
    mob.breedingFoodEn,
    mob.offspring,
    mob.offspringEn,
    mob.breedingNote,
    mob.breedingNoteEn,
  ].join(" ").toLocaleLowerCase("de").includes(mobQuery));
  const filtered = matchingMobs.filter((mob) => !mobsIncompleteOnly || itemIsIncomplete(mob));
  mobGrid.innerHTML = filtered.map(renderMobCard).join("");
  mobEmptyState.hidden = filtered.length !== 0;
  mobEmptyState.textContent = mobsIncompleteOnly && matchingMobs.length
    ? copy().mobsIncompleteEmptyState
    : copy().mobsEmptyState;
  mobGrid.hidden = filtered.length === 0;
  mobGrid.querySelectorAll(".item-art img").forEach((image) => {
    image.addEventListener("error", () => {
      image.hidden = true;
      image.closest(".item-art").classList.add("image-unavailable");
    }, { once: true });
  });
  updateProgress();
}

function renderTradeableItem(profession, item) {
  const checked = Boolean(state[profession.id]?.tasks?.[item.id]);
  const id = `${profession.id}-${item.id}`;
  const name = language === "de" ? item.name : item.english;
  const note = language === "de" ? item.noteDe : item.noteEn;
  const direction = item.direction === "buys" ? copy().tradesBuys : copy().tradesSells;
  return `
    <label class="enchantment-row villager-trade-row${checked ? " is-checked" : ""}" for="${id}">
      <input id="${id}" type="checkbox" data-item="${profession.id}" data-task="${item.id}" aria-label="${escapeHTML(`${name} — ${direction}`)}" ${checked ? "checked" : ""} />
      <span class="custom-check" aria-hidden="true"></span>
      <span class="trade-item-copy">
        <span class="trade-item-name">${escapeHTML(name)}</span>
        ${note ? `<small class="trade-note">${escapeHTML(note)}</small>` : ""}
      </span>
    </label>`;
}

function renderTradingCard(profession, filteredItems) {
  const completed = getCompletedTotal(state, [profession]);
  const total = profession.tasks.length;
  const itemGroups = [
    { id: "buys", label: copy().tradesBuys },
    { id: "sells", label: copy().tradesSells },
  ].map((group) => ({
    ...group,
    items: filteredItems.filter((item) => item.direction === group.id),
  })).filter((group) => group.items.length);
  const workstation = language === "de" ? profession.workstation : profession.workstationEn;
  return `
    <article class="item-card villager-profession-card${completed ? " has-enchantment" : ""}" data-profession-card="${profession.id}">
      <div class="item-card-top">
        <div class="item-art" data-glyph="${escapeHTML(profession.glyph)}">
          <span class="item-fallback" aria-hidden="true">${escapeHTML(profession.glyph)}</span>
          <img src="https://minecraft.wiki/Special:FilePath/${encodeURIComponent(profession.image)}" alt="" loading="lazy" />
          <span class="item-glint" aria-hidden="true"></span>
        </div>
        <div class="item-title">
          <span class="item-category">${escapeHTML(copy().tradesBadge)}</span>
          <h3>${escapeHTML(language === "de" ? profession.name : profession.english)}</h3>
          ${language === "de" ? `<span class="item-english">${escapeHTML(profession.english)}</span>` : ""}
          <p class="profession-workstation"><span>${copy().tradesWorkstation}:</span> ${escapeHTML(workstation)}</p>
        </div>
        <div class="item-card-actions"><span class="item-progress">${completed}<span>/${total}</span></span></div>
      </div>
      <div class="item-progress-track"><span style="width:${total ? Math.round((completed / total) * 100) : 0}%"></span></div>
      <div class="villager-trade-groups">
        ${itemGroups.map((group) => `
          <section class="villager-trade-group">
            <h4>${escapeHTML(group.label)}</h4>
            <div class="villager-trade-list">
              ${group.items.map((item) => renderTradeableItem(profession, item)).join("")}
            </div>
          </section>`).join("")}
      </div>
    </article>`;
}

function renderTradingCards() {
  const professions = getAvailableTradingProfessions().map((profession) => {
    const nameText = [profession.name, profession.english, profession.workstation, profession.workstationEn].join(" ").toLocaleLowerCase("de");
    const professionMatches = !tradesQuery || nameText.includes(tradesQuery);
    const filteredItems = profession.tradeableItems.filter((item) => {
      const itemText = `${item.english} ${item.name} ${item.noteEn} ${item.noteDe}`.toLocaleLowerCase("de");
      const matchesSearch = professionMatches || itemText.includes(tradesQuery);
      const incomplete = !state[profession.id]?.tasks?.[item.id];
      return matchesSearch && (!tradesIncompleteOnly || incomplete) && (!hideCompletedRows || incomplete);
    });
    return { profession, items: filteredItems };
  }).filter((entry) => entry.items.length);
  tradesGrid.innerHTML = professions.map(({ profession, items }) => renderTradingCard(profession, items)).join("");
  tradesEmptyState.hidden = professions.length !== 0;
  tradesGrid.hidden = professions.length === 0;
  tradesGrid.querySelectorAll(".item-art img").forEach((image) => {
    image.addEventListener("error", () => {
      image.hidden = true;
      image.closest(".item-art").classList.add("image-unavailable");
    }, { once: true });
  });
  updateProgress();
}

function updateProgress() {
  document.querySelectorAll(".progress-panel").forEach((panel) => {
    const items = panel.dataset.progressScope === "collectibles"
      ? getActiveItems(getAvailableItems(COLLECTIBLES))
      : panel.dataset.progressScope === "mobs"
        ? MOBS
        : panel.dataset.progressScope === "trades"
          ? getAvailableTradingProfessions()
        : getActiveItems(getAvailableGearItems());
    const total = getTaskTotal(items);
    const completed = getCompletedTotal(state, items);
    const percent = total ? Math.round((completed / total) * 100) : 0;
    const label = panel.querySelector(".progress-percent");
    panel.querySelector(".progress-count-number").textContent = `${completed} / ${total}`;
    label.textContent = language === "de" ? `${percent} % abgeschlossen` : `${percent}% ${copy().complete}`;
    panel.querySelector(".progress-fill").style.width = `${percent}%`;
    const track = panel.querySelector(".progress-track");
    track.setAttribute("aria-valuenow", String(percent));
    track.setAttribute("aria-valuetext", label.textContent);
  });
  updateAchievements();
}

function updateCategoryCounts() {
  const allGearItems = getAvailableGearItems();
  const allCollectibles = getAvailableItems(COLLECTIBLES);
  const gearItems = getActiveItems(allGearItems);
  const collectibles = getActiveItems(allCollectibles);
  for (const key of ["all", "armor", "weapons", "tools", "hidden"]) {
    if (key === "hidden") {
      document.querySelector(`[data-count="${key}"]`).textContent = String(allGearItems.filter((item) => hiddenItems.has(item.id)).length);
      continue;
    }
    const count = key === "all" ? gearItems.length : gearItems.filter((item) => item.category === key).length;
    document.querySelector(`[data-count="${key}"]`).textContent = String(count);
  }
  document.querySelector('[data-collectible-count="all"]').textContent = String(collectibles.length);
  document.querySelector('[data-collectible-count="templates"]').textContent = String(collectibles.filter((item) => item.collectionType === "templates").length);
  document.querySelector('[data-collectible-count="music"]').textContent = String(collectibles.filter((item) => item.collectionType === "music").length);
  document.querySelector('[data-collectible-count="horns"]').textContent = String(collectibles.filter((item) => item.collectionType === "horns").length);
  document.querySelector('[data-collectible-count="sherds"]').textContent = String(collectibles.filter((item) => item.collectionType === "sherds").length);
  document.querySelector('[data-collectible-count="banner-patterns"]').textContent = String(collectibles.filter((item) => item.collectionType === "banner-patterns").length);
  document.querySelector('[data-collectible-count="hidden"]').textContent = String(allCollectibles.filter((item) => hiddenItems.has(item.id)).length);
}

function updateAchievements() {
  const gearItems = getActiveItems(getAvailableGearItems());
  const collectibles = getActiveItems(getAvailableItems(COLLECTIBLES));
  const mobs = MOBS;
  const trades = getAvailableTradingProfessions();
  const allItems = [...gearItems, ...collectibles, ...mobs, ...trades];
  const completed = getCompletedTotal(state, allItems);
  const total = getTaskTotal(allItems);
  const percent = total ? Math.floor((completed / total) * 100) : 0;
  document.querySelector("#achievement-progress").textContent = `${percent}%`;
  document.querySelector("#milestone-list").innerHTML = [25, 50, 75, 100].map((threshold) => {
    const unlocked = percent >= threshold;
    return `<div class="milestone-card${unlocked ? " is-unlocked" : ""}" aria-label="${threshold}% ${unlocked ? copy().badgeUnlocked : copy().badgeLocked}">${unlocked ? "✓" : "◇"} ${threshold}%</div>`;
  }).join("");

  const badges = [
    { items: gearItems.filter((item) => item.category === "armor"), icon: "◈", name: copy().armorBadge, description: copy().armorBadgeDescription },
    { items: gearItems.filter((item) => item.category === "weapons"), icon: "⚔", name: copy().weaponsBadge, description: copy().weaponsBadgeDescription },
    { items: gearItems.filter((item) => item.category === "tools"), icon: "⚒", name: copy().toolsBadge, description: copy().toolsBadgeDescription },
    { items: collectibles, icon: "♫", name: copy().collectiblesBadge, description: copy().collectiblesBadgeDescription },
    { items: mobs, icon: "♥", name: copy().mobsBadge, description: copy().mobsBadgeDescription },
    { items: trades, icon: "♙", name: copy().tradesBadge, description: copy().tradesBadgeDescription },
    { items: allItems, icon: "✦", name: copy().completionBadge, description: copy().completionBadgeDescription },
  ];
  document.querySelector("#badge-grid").innerHTML = badges.map((badge) => {
    const badgeTotal = getTaskTotal(badge.items);
    const badgeCompleted = getCompletedTotal(state, badge.items);
    const unlocked = badgeTotal > 0 && badgeCompleted === badgeTotal;
    const status = unlocked
      ? copy().badgeUnlocked
      : copy().badgeSteps.replace("{done}", String(badgeCompleted)).replace("{total}", String(badgeTotal));
    return `<article class="badge-card${unlocked ? " is-unlocked" : ""}" aria-label="${escapeHTML(`${badge.name}: ${status}. ${badge.description}`)}"><span class="badge-icon" aria-hidden="true">${badge.icon}</span><strong class="badge-name">${escapeHTML(badge.name)}</strong><span class="badge-status">${escapeHTML(status)}</span></article>`;
  }).join("");
}

function onGridChange(event) {
  const input = event.target;
  if (!(input instanceof HTMLInputElement)) return;
  const item = getItemById(input.dataset.item);
  if (!item) return;
  const saved = itemState(item);
  let field = "";
  let previousValue;
  let nextValue;
  if (input.type === "checkbox") {
    field = input.dataset.task;
    previousValue = Boolean(saved.tasks[field]);
    nextValue = input.checked;
    saved.tasks[field] = nextValue;
  } else if (input.type === "radio") {
    field = input.dataset.choice;
    previousValue = saved.choices[field] ?? "";
    nextValue = input.value;
    saved.choices[field] = nextValue;
  } else {
    return;
  }
  if (previousValue !== nextValue) showUndoToast(item, input.type, field, previousValue, nextValue);
  saveState();
  renderCards();
  renderCollectibleCards();
  renderMobCards();
  renderTradingCards();
}

function dismissUndoToast() {
  window.clearTimeout(undoTimer);
  undoTimer = 0;
  undoAction = null;
  undoToast.hidden = true;
}

function showUndoToast(item, inputType, field, previousValue, nextValue) {
  window.clearTimeout(undoTimer);
  undoAction = () => {
    const saved = itemState(item);
    const fields = inputType === "checkbox" ? saved.tasks : saved.choices;
    const currentValue = inputType === "checkbox" ? Boolean(fields[field]) : fields[field] ?? "";
    if (currentValue !== nextValue) return;
    if (previousValue === false || previousValue === "") delete fields[field];
    else fields[field] = previousValue;
    saveState();
    renderCards();
    renderCollectibleCards();
    renderMobCards();
    renderTradingCards();
  };
  undoToastMessage.textContent = copy().undoProgress.replace("{item}", itemDisplayName(item));
  undoToastAction.textContent = copy().undoAction;
  undoToast.hidden = false;
  undoTimer = window.setTimeout(dismissUndoToast, 7000);
}

undoToastAction.addEventListener("click", () => {
  const action = undoAction;
  dismissUndoToast();
  if (action) action();
});

document.querySelector("#category-tabs").addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  category = button.dataset.category;
  document.querySelectorAll("#category-tabs .category-tab").forEach((tab) => {
    const active = tab === button;
    tab.classList.toggle("is-active", active);
    tab.setAttribute("aria-pressed", String(active));
  });
  renderCards();
});

document.querySelector("#collectible-tabs").addEventListener("click", (event) => {
  const button = event.target.closest("[data-collectible-type]");
  if (!button) return;
  collectibleType = button.dataset.collectibleType;
  document.querySelectorAll("#collectible-tabs .category-tab").forEach((tab) => {
    const active = tab === button;
    tab.classList.toggle("is-active", active);
    tab.setAttribute("aria-pressed", String(active));
  });
  renderCollectibleCards();
});

searchInput.addEventListener("input", () => {
  query = searchInput.value.trim().toLocaleLowerCase("de");
  renderCards();
});

incompleteOnlyCheckbox.addEventListener("change", () => {
  incompleteOnly = incompleteOnlyCheckbox.checked;
  renderCards();
});

collectibleSearchInput.addEventListener("input", () => {
  collectibleQuery = collectibleSearchInput.value.trim().toLocaleLowerCase("de");
  renderCollectibleCards();
});

collectiblesIncompleteOnlyCheckbox.addEventListener("change", () => {
  collectiblesIncompleteOnly = collectiblesIncompleteOnlyCheckbox.checked;
  renderCollectibleCards();
});

mobSearchInput.addEventListener("input", () => {
  mobQuery = mobSearchInput.value.trim().toLocaleLowerCase("de");
  renderMobCards();
});

mobsIncompleteOnlyCheckbox.addEventListener("change", () => {
  mobsIncompleteOnly = mobsIncompleteOnlyCheckbox.checked;
  renderMobCards();
});

tradesSearchInput.addEventListener("input", () => {
  tradesQuery = tradesSearchInput.value.trim().toLocaleLowerCase("de");
  renderTradingCards();
});

tradesIncompleteOnlyCheckbox.addEventListener("change", () => {
  tradesIncompleteOnly = tradesIncompleteOnlyCheckbox.checked;
  renderTradingCards();
});

hideCompletedRowsCheckboxes.forEach((checkbox) => {
  checkbox.addEventListener("change", () => {
    hideCompletedRows = checkbox.checked;
    hideCompletedRowsCheckboxes.forEach((control) => {
      control.checked = hideCompletedRows;
    });
    renderCards();
    renderCollectibleCards();
    renderMobCards();
    renderTradingCards();
    renderNotes();
  });
});

function updatePage() {
  currentPage = location.hash === "#collectibles" ? "collectibles"
    : location.hash === "#mobs" ? "mobs"
      : location.hash === "#trades" ? "trades"
        : ["#planner", "#planner-tool"].includes(location.hash) ? "planner"
          : location.hash === "#notes" ? "notes"
            : location.hash === "#glossary" ? "glossary" : "enchantments";
  const collectiblesPage = currentPage === "collectibles";
  const mobsPage = currentPage === "mobs";
  const tradesPage = currentPage === "trades";
  const plannerPage = currentPage === "planner";
  const notesPage = currentPage === "notes";
  const glossaryPage = currentPage === "glossary";
  document.querySelector("#enchantments-page").hidden = collectiblesPage || mobsPage || tradesPage || plannerPage || notesPage || glossaryPage;
  document.querySelector("#collectibles-page").hidden = !collectiblesPage;
  document.querySelector("#mobs-page").hidden = !mobsPage;
  document.querySelector("#trades-page").hidden = !tradesPage;
  document.querySelector("#notes-page").hidden = !notesPage;
  document.querySelector("#planner-page").hidden = !plannerPage;
  document.querySelector("#glossary-page").hidden = !glossaryPage;
  document.querySelector(".achievement-section").hidden = notesPage || plannerPage || glossaryPage;
  document.querySelectorAll(".site-nav-link").forEach((link) => {
    const active = link.hash === `#${currentPage}`;
    if (active) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
  if (location.hash === "#planner-tool") {
    document.querySelector("#planner-tool").scrollIntoView({ behavior: "smooth" });
  } else {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

window.addEventListener("hashchange", updatePage);

languageSelect.addEventListener("change", () => {
  selectLanguage(languageSelect.value);
});

editionSelect.addEventListener("change", () => {
  edition = editionSelect.value === "bedrock" ? "bedrock" : "java";
  renderVersionOptions();
  saveProfile();
  renderCards();
  renderCollectibleCards();
  renderTradingCards();
});

versionSelect.addEventListener("change", () => {
  selectedVersion = VERSION_PROFILES[edition].some((profile) => profile.version === versionSelect.value)
    ? versionSelect.value
    : VERSION_PROFILES[edition][0].version;
  saveProfile();
  renderCards();
  renderCollectibleCards();
  renderTradingCards();
});

grid.addEventListener("change", onGridChange);
collectibleGrid.addEventListener("change", onGridChange);
mobGrid.addEventListener("change", onGridChange);
tradesGrid.addEventListener("change", onGridChange);

document.querySelector("#trades-reset-progress").addEventListener("click", () => {
  if (!window.confirm(copy().confirmResetTrades)) return;
  VILLAGER_PROFESSIONS.forEach((profession) => {
    delete state[profession.id];
  });
  saveState();
  renderTradingCards();
});

function onItemReset(event) {
  const button = event.target.closest("button[data-reset-item]");
  if (!button) return;
  const item = getItemById(button.dataset.resetItem);
  if (!item || !window.confirm(copy().confirmResetItem.replace("{item}", itemDisplayName(item)))) return;
  state = resetItemState(state, item.id);
  saveState();
  renderCards();
  renderCollectibleCards();
}

grid.addEventListener("click", onItemReset);
collectibleGrid.addEventListener("click", onItemReset);

function moveItem(sourceId, targetId, placeAfter) {
  const order = getAllOrderedItems().map((item) => item.id);
  const sourceIndex = order.indexOf(sourceId);
  if (sourceIndex < 0 || !order.includes(targetId) || sourceId === targetId) return false;
  order.splice(sourceIndex, 1);
  const targetIndex = order.indexOf(targetId);
  order.splice(targetIndex + Number(placeAfter), 0, sourceId);
  if (!persistLayout(hiddenItems, order)) return false;
  renderCards();
  renderCollectibleCards();
  return true;
}

function persistVisibleItemOrder(container) {
  const visibleIds = [...container.querySelectorAll("[data-item-card]")].map((card) => card.dataset.itemCard);
  const visibleIdSet = new Set(visibleIds);
  let visibleIndex = 0;
  const order = getAllOrderedItems().map((item) => (
    visibleIdSet.has(item.id) ? visibleIds[visibleIndex++] : item.id
  ));
  return persistLayout(hiddenItems, order);
}

function cancelItemPositionAnimation(card) {
  const animation = itemPositionAnimations.get(card);
  if (!animation) return;
  animation.cancel();
  itemPositionAnimations.delete(card);
}

function placeDraggedCard(container, drag, targetCard, placeAfter) {
  const alreadyPlaced = placeAfter
    ? drag.placeholder.previousElementSibling === targetCard
    : drag.placeholder.nextElementSibling === targetCard;
  if (alreadyPlaced) return;

  const cards = [...container.querySelectorAll(".item-card")];
  cards.forEach(cancelItemPositionAnimation);
  const previousPositions = new Map(cards.map((card) => [card, card.getBoundingClientRect()]));
  const reference = placeAfter ? targetCard.nextElementSibling : targetCard;
  container.insertBefore(drag.placeholder, reference);
  drag.didReorder = true;

  cards.forEach((card) => {
    if (card === drag.placeholder) return;
    const previous = previousPositions.get(card);
    const current = card.getBoundingClientRect();
    const offsetX = previous.left - current.left;
    const offsetY = previous.top - current.top;
    if ((offsetX || offsetY) && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const animation = card.animate(
        [{ transform: `translate(${offsetX}px, ${offsetY}px)` }, { transform: "translate(0, 0)" }],
        { duration: 520, easing: "cubic-bezier(0.22, 0.72, 0.25, 1)" },
      );
      itemPositionAnimations.set(card, animation);
      animation.onfinish = () => {
        if (itemPositionAnimations.get(card) === animation) itemPositionAnimations.delete(card);
      };
    }
  });
}

function restoreDraggedCard(drag) {
  if (!drag.placeholder) return;
  if (drag.placeholder.parentElement === drag.container) drag.placeholder.replaceWith(drag.card);
  else drag.container.appendChild(drag.card);
  drag.card.classList.remove("is-dragging");
  if (drag.originalStyle === null) drag.card.removeAttribute("style");
  else drag.card.setAttribute("style", drag.originalStyle);
}

function attachItemOrdering(container) {
  container.addEventListener("pointerdown", (event) => {
    const handle = event.target.closest("button[data-drag-item]");
    if (!handle || event.button !== 0 || !event.isPrimary) return;
    const card = handle.closest("[data-item-card]");
    if (!card) return;
    itemDrag = {
      itemId: handle.dataset.dragItem,
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      dragging: false,
      didReorder: false,
      card,
      handle,
      container,
      bounds: card.getBoundingClientRect(),
      originalStyle: card.getAttribute("style"),
      offsetX: event.clientX - card.getBoundingClientRect().left,
      offsetY: event.clientY - card.getBoundingClientRect().top,
      originalOrder: [...container.querySelectorAll("[data-item-card]")].map((entry) => entry.dataset.itemCard),
    };
    handle.setPointerCapture(event.pointerId);
  });
  document.addEventListener("pointermove", (event) => {
    if (!itemDrag || itemDrag.container !== container || event.pointerId !== itemDrag.pointerId) return;
    if (!itemDrag.dragging) {
      const distance = Math.hypot(event.clientX - itemDrag.startX, event.clientY - itemDrag.startY);
      if (distance < 6) return;
      itemDrag.dragging = true;
      itemDrag.placeholder = document.createElement("div");
      itemDrag.placeholder.className = "item-card item-card-placeholder";
      itemDrag.placeholder.dataset.itemCard = itemDrag.itemId;
      itemDrag.placeholder.setAttribute("aria-hidden", "true");
      itemDrag.placeholder.style.height = `${itemDrag.bounds.height}px`;
      itemDrag.card.replaceWith(itemDrag.placeholder);
      document.body.appendChild(itemDrag.card);
      itemDrag.card.classList.add("is-dragging");
      document.body.classList.add("is-reordering");
    }
    event.preventDefault();
    itemDrag.card.style.left = `${event.clientX - itemDrag.offsetX}px`;
    itemDrag.card.style.top = `${event.clientY - itemDrag.offsetY}px`;
    itemDrag.card.style.width = `${itemDrag.bounds.width}px`;
    itemDrag.card.style.height = `${itemDrag.bounds.height}px`;
    const target = document.elementFromPoint(event.clientX, event.clientY);
    const card = target instanceof Element ? target.closest("[data-item-card]") : null;
    document.querySelectorAll(".item-card.drop-target").forEach((candidate) => candidate.classList.remove("drop-target"));
    if (card && card.dataset.itemCard !== itemDrag.itemId && container.contains(card)) {
      card.classList.add("drop-target");
      const bounds = card.getBoundingClientRect();
      const sourceIndex = itemDrag.originalOrder.indexOf(itemDrag.itemId);
      const targetIndex = itemDrag.originalOrder.indexOf(card.dataset.itemCard);
      const threshold = bounds.top + bounds.height * (sourceIndex < targetIndex ? 0.25 : 0.75);
      placeDraggedCard(container, itemDrag, card, event.clientY > threshold);
    }
  });
  document.addEventListener("pointerup", (event) => {
    if (!itemDrag || itemDrag.container !== container || event.pointerId !== itemDrag.pointerId) return;
    const drag = itemDrag;
    itemDrag = null;
    document.body.classList.remove("is-reordering");
    container.querySelectorAll("[data-item-card]").forEach(cancelItemPositionAnimation);
    document.querySelectorAll(".item-card.drop-target").forEach((card) => card.classList.remove("drop-target"));
    const saved = !drag.didReorder || persistVisibleItemOrder(container);
    restoreDraggedCard(drag);
    if (!saved) {
      renderCards();
      renderCollectibleCards();
    }
    container.querySelector(`[data-drag-item="${CSS.escape(drag.itemId)}"]`)?.focus();
  });
  document.addEventListener("pointercancel", (event) => {
    if (!itemDrag || itemDrag.container !== container || event.pointerId !== itemDrag.pointerId) return;
    const drag = itemDrag;
    itemDrag = null;
    document.body.classList.remove("is-reordering");
    container.querySelectorAll("[data-item-card]").forEach(cancelItemPositionAnimation);
    restoreDraggedCard(drag);
    drag.originalOrder.forEach((itemId) => {
      const card = container.querySelector(`[data-item-card="${CSS.escape(itemId)}"]`);
      if (card) container.appendChild(card);
    });
    document.querySelectorAll(".item-card.drop-target").forEach((card) => card.classList.remove("drop-target"));
  });
  container.addEventListener("keydown", (event) => {
    const handle = event.target.closest("button[data-drag-item]");
    if (!handle || !["ArrowUp", "ArrowDown"].includes(event.key)) return;
    const cards = [...container.querySelectorAll("[data-item-card]")];
    const index = cards.findIndex((card) => card.dataset.itemCard === handle.dataset.dragItem);
    const target = cards[index + (event.key === "ArrowUp" ? -1 : 1)];
    if (!target) return;
    event.preventDefault();
    if (moveItem(handle.dataset.dragItem, target.dataset.itemCard, event.key === "ArrowDown")) {
      container.querySelector(`[data-drag-item="${CSS.escape(handle.dataset.dragItem)}"]`)?.focus();
    }
  });
}

attachItemOrdering(grid);
attachItemOrdering(collectibleGrid);

function onItemAction(event) {
  const anvilButton = event.target.closest("button[data-open-anvil]");
  if (anvilButton) {
    const item = getItemById(anvilButton.dataset.openAnvil);
    if (!item) return;
    plannerChecklistContext = getChecklistAnvilContext(item);
    plannerItemId = item.baseItemId ?? item.id;
    plannerPriorWorkCount = 0;
    renderAnvilPlanner();
    location.hash = "#planner";
    return;
  }

  const visibilityButton = event.target.closest("button[data-hide-item], button[data-unhide-item]");
  if (visibilityButton) {
    const itemId = visibilityButton.dataset.hideItem ?? visibilityButton.dataset.unhideItem;
    if (!getItemById(itemId)) return;
    const nextHidden = new Set(hiddenItems);
    if (visibilityButton.hasAttribute("data-hide-item")) nextHidden.add(itemId);
    else nextHidden.delete(itemId);
    if (!persistLayout(nextHidden, itemOrder)) return;
    renderCards();
    renderCollectibleCards();
    return;
  }

  const duplicateButton = event.target.closest("button[data-duplicate-item]");
  if (duplicateButton) {
    const sourceId = duplicateButton.dataset.duplicateItem;
    if (!ITEMS.some((item) => item.id === sourceId)) return;
    const idNumber = Math.max(0, ...customItems.map((item) => Number(item.id.replace("custom-item-", "")))) + 1;
    const copyNumber = Math.max(0, ...customItems.filter((item) => item.sourceId === sourceId).map((item) => item.copyNumber)) + 1;
    const nextCustomItems = [...customItems, {
      id: `custom-item-${idNumber}`,
      sourceId,
      copyNumber,
      customName: "",
    }];
    if (!persistCustomItems(nextCustomItems)) return;
    customItems = nextCustomItems;
    state[`custom-item-${idNumber}`] = { tasks: {}, choices: {} };
    saveState();
    const order = getAllOrderedItems().map((item) => item.id);
    const copyIndex = order.indexOf(`custom-item-${idNumber}`);
    if (copyIndex >= 0) order.splice(copyIndex, 1);
    const sourceIndex = order.indexOf(sourceId);
    order.splice(sourceIndex + 1, 0, `custom-item-${idNumber}`);
    persistLayout(hiddenItems, order);
    if (category === "hidden") {
      category = ITEMS.find((item) => item.id === sourceId).category;
      document.querySelectorAll("#category-tabs .category-tab").forEach((tab) => {
        const active = tab.dataset.category === category;
        tab.classList.toggle("is-active", active);
        tab.setAttribute("aria-pressed", String(active));
      });
    }
    renderCards();
    renderCollectibleCards();
    return;
  }

  const renameButton = event.target.closest("button[data-rename-item]");
  if (renameButton) {
    const item = getItemById(renameButton.dataset.renameItem);
    if (!item || item.collectionType) return;
    const displayName = itemDisplayName(item);
    const currentName = item.customItemId ? item.customName : itemNames[item.id] ?? "";
    const name = window.prompt(copy().renameItemPrompt.replace("{item}", displayName), currentName);
    if (name === null) return;
    if (name.trim().length > 60) {
      showStorageNotice(copy().invalidCopyName);
      return;
    }
    if (item.customItemId) {
      const nextCustomItems = customItems.map((entry) => entry.id === item.id ? { ...entry, customName: name.trim() } : entry);
      if (!persistCustomItems(nextCustomItems)) return;
      customItems = nextCustomItems;
    } else {
      const nextItemNames = { ...itemNames };
      if (name.trim()) nextItemNames[item.id] = name.trim();
      else delete nextItemNames[item.id];
      if (!persistItemNames(nextItemNames)) return;
    }
    renderCards();
    renderCollectibleCards();
    return;
  }

  const deleteButton = event.target.closest("button[data-delete-copy]");
  if (deleteButton) {
    const item = getItemById(deleteButton.dataset.deleteCopy);
    if (!item || !window.confirm(copy().confirmDeleteCopy.replace("{item}", itemDisplayName(item)))) return;
    const nextCustomItems = customItems.filter((entry) => entry.id !== item.id);
    if (!persistCustomItems(nextCustomItems)) return;
    customItems = nextCustomItems;
    state = resetItemState(state, item.id);
    saveState();
    const nextHidden = new Set(hiddenItems);
    nextHidden.delete(item.id);
    persistLayout(nextHidden, itemOrder.filter((id) => id !== item.id), nextCustomItems);
    renderCards();
    renderCollectibleCards();
  }
}

grid.addEventListener("click", onItemAction);
collectibleGrid.addEventListener("click", onItemAction);

noteChecklistToggle.addEventListener("change", () => {
  noteChecklistFields.hidden = !noteChecklistToggle.checked;
});

noteForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const nextId = Math.max(0, ...notes.map((note) => Number(note.id.slice(5)))) + 1;
  const checklist = noteChecklistToggle.checked
    ? noteChecklistInput.value.split(/\r?\n/).map((text) => text.trim()).filter(Boolean).map((text) => ({ text, done: false }))
    : [];
  try {
    const nextNotes = sanitizeNotes([...notes, {
      id: `note-${nextId}`,
      name: noteNameInput.value.trim(),
      createdDate: getLocalDate(),
      description: document.querySelector("#note-description").value.trim(),
      completedDate: null,
      hidden: false,
      checklist,
    }]);
    if (!persistNotes(nextNotes)) return;
    notes = nextNotes;
    noteForm.reset();
    noteChecklistFields.hidden = true;
    noteFilter = "all";
    renderNotes();
    noteNameInput.focus();
  } catch (error) {
    showStorageNotice(`${copy().noteSaveError}: ${error.message}`);
  }
});

noteList.addEventListener("change", (event) => {
  const input = event.target;
  if (!(input instanceof HTMLInputElement)) return;
  if (input.dataset.noteTask) {
    const taskIndex = Number(input.dataset.noteTaskIndex);
    updateNote(input.dataset.noteTask, (note) => ({
      ...note,
      checklist: note.checklist.map((task, index) => index === taskIndex ? { ...task, done: input.checked } : task),
    }));
  }
});

noteList.addEventListener("click", (event) => {
  const completeButton = event.target.closest("button[data-note-complete]");
  if (completeButton) {
    const note = notes.find((entry) => entry.id === completeButton.dataset.noteComplete);
    if (!note) return;
    updateNote(note.id, (entry) => ({
      ...entry,
      completedDate: entry.completedDate ? null : getLocalDate(),
    }));
    return;
  }
  const visibilityButton = event.target.closest("button[data-note-visibility]");
  if (visibilityButton) {
    const note = notes.find((entry) => entry.id === visibilityButton.dataset.noteVisibility);
    if (!note) return;
    updateNote(note.id, (entry) => ({ ...entry, hidden: !entry.hidden }));
  }
});

noteFilterButtons.forEach((button) => button.addEventListener("click", () => {
  noteFilter = button.dataset.noteFilter;
  renderNotes();
}));

resetButtons.forEach((resetButton) => resetButton.addEventListener("click", () => {
  if (!window.confirm(copy().confirmReset)) return;
  state = {};
  saveState();
  renderCards();
  renderCollectibleCards();
  renderMobCards();
  renderTradingCards();
}));

plannerItemSelect.addEventListener("change", () => {
  plannerChecklistContext = null;
  plannerItemId = plannerItemSelect.value;
  renderAnvilPlanner();
});

plannerWorkSelect.addEventListener("change", () => {
  plannerPriorWorkCount = Number(plannerWorkSelect.value);
  renderAnvilPlanner();
});

function exportBackup() {
  const backup = {
    app: "enchanting-desk",
    formatVersion: 1,
    createdAt: new Date().toISOString(),
    progress: sanitizeChecklistState(state, customItems),
    customItems: sanitizeCustomItems(customItems),
    itemNames: sanitizeItemNames(itemNames),
    layout: sanitizeChecklistLayout({ hidden: [...hiddenItems], order: itemOrder }, customItems),
    notes: sanitizeNotes(notes),
    preferences: { language, edition, version: selectedVersion },
  };
  const blob = new Blob([`${JSON.stringify(backup, null, 2)}\n`], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `cmc-backup-${backup.createdAt.slice(0, 10)}.json`;
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 0);
  showStorageNotice(copy().backupExportSuccess);
}

function showBackupPreview(file, backup, progress, importedCustomItems, importedItemNames, importedLayout, importedNotes, preferences) {
  const profileItems = { edition: preferences.edition, version: preferences.version };
  const availableGear = getAvailableItems(ITEMS, profileItems);
  const sourceItems = new Map(availableGear.map((item) => [item.id, item]));
  const copiedItems = importedCustomItems.flatMap((entry) => {
    const source = sourceItems.get(entry.sourceId);
    return source ? [{ ...source, id: entry.id }] : [];
  });
  const hiddenIds = new Set(importedLayout.hidden);
  const previewItems = [
    ...availableGear,
    ...getAvailableItems(COLLECTIBLES, profileItems),
    ...MOBS,
    ...copiedItems,
  ].filter((item) => !hiddenIds.has(item.id));
  const completed = getCompletedTotal(progress, previewItems);
  const total = getTaskTotal(previewItems);
  const createdAt = typeof backup.createdAt === "string" ? new Date(backup.createdAt) : null;
  const createdLabel = createdAt && Number.isFinite(createdAt.getTime())
    ? new Intl.DateTimeFormat(language === "de" ? "de-DE" : "en-US", {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(createdAt)
    : copy().backupPreviewUnknown;
  const editionName = preferences.edition === "java" ? copy().javaEdition : copy().bedrockEdition;

  document.querySelector("#backup-preview-file").textContent = file.name;
  document.querySelector("#backup-preview-created").textContent = createdLabel;
  document.querySelector("#backup-preview-progress").textContent = `${completed} / ${total}`;
  document.querySelector("#backup-preview-copies").textContent = String(importedCustomItems.length);
  document.querySelector("#backup-preview-notes").textContent = String(importedNotes.length);
  document.querySelector("#backup-preview-profile").textContent = `${editionName} · ${preferences.version}`;
  backupPreviewExportStatus.textContent = "";
  pendingBackupImport = {
    progress,
    items: importedCustomItems,
    names: importedItemNames,
    layout: importedLayout,
    notes: importedNotes,
    preferences,
  };
  backupPreviewDialog.showModal();
}

function restorePendingBackup() {
  const imported = pendingBackupImport;
  pendingBackupImport = null;
  if (!imported) return;
  if (!persistBackup(imported.progress, imported.items, imported.names, imported.layout, imported.notes, imported.preferences)) return;
  state = imported.progress;
  customItems = imported.items;
  itemNames = imported.names;
  hiddenItems = new Set(imported.layout.hidden);
  itemOrder = imported.layout.order;
  notes = imported.notes;
  noteFilter = "all";
  language = imported.preferences.language;
  edition = imported.preferences.edition;
  selectedVersion = imported.preferences.version;
  languageSelect.value = language;
  editionSelect.value = edition;
  renderVersionOptions();
  translateStaticText();
  renderCards();
  renderCollectibleCards();
  renderMobCards();
  renderTradingCards();
  renderNotes();
  showStorageNotice(copy().backupImportSuccess);
}

async function importBackup(file) {
  if (!file) return;
  try {
    if (file.size > 1024 * 1024) throw new Error(copy().backupFileTooLarge);
    const backup = JSON.parse(await file.text());
    if (!backup || typeof backup !== "object" || Array.isArray(backup) || backup.app !== "enchanting-desk") {
      throw new Error(copy().backupInvalid);
    }
    if (backup.formatVersion !== 1) throw new Error(copy().backupVersionUnsupported);
    const preferences = backup.preferences;
    if (!preferences || !["en", "de"].includes(preferences.language)
      || !["java", "bedrock"].includes(preferences.edition)
      || !SUPPORTED_VERSIONS.includes(preferences.version)) {
      throw new Error(copy().backupInvalid);
    }
    const importedCustomItems = sanitizeCustomItems(backup.customItems);
    const importedItemNames = sanitizeItemNames(backup.itemNames ?? {});
    const importedProgress = sanitizeChecklistState(backup.progress, importedCustomItems);
    const importedLayout = sanitizeChecklistLayout(backup.layout ?? { hidden: [], order: [] }, importedCustomItems);
    const importedNotes = sanitizeNotes(backup.notes ?? []);
    showBackupPreview(file, backup, importedProgress, importedCustomItems, importedItemNames, importedLayout, importedNotes, preferences);
  } catch (error) {
    showStorageNotice(`${copy().backupImportError}: ${error.message}`);
  } finally {
    backupFileInput.value = "";
  }
}

document.querySelector("#backup-export").addEventListener("click", exportBackup);
document.querySelector("#backup-import").addEventListener("click", () => backupFileInput.click());
backupFileInput.addEventListener("change", () => importBackup(backupFileInput.files[0]));
document.querySelector("#backup-preview-export").addEventListener("click", () => {
  exportBackup();
  backupPreviewExportStatus.textContent = copy().backupPreviewExportDone;
});
document.querySelector("#backup-preview-cancel").addEventListener("click", () => backupPreviewDialog.close("cancel"));
document.querySelector("#backup-preview-confirm").addEventListener("click", () => {
  backupPreviewDialog.close("restore");
  restorePendingBackup();
});
backupPreviewDialog.addEventListener("close", () => {
  if (backupPreviewDialog.returnValue !== "restore") pendingBackupImport = null;
});

document.addEventListener("keydown", (event) => {
  if (event.key === "/" && currentPage !== "glossary" && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
    event.preventDefault();
    if (currentPage === "notes") noteNameInput.focus();
    else if (currentPage === "planner") plannerItemSelect.focus();
    else (currentPage === "collectibles"
        ? collectibleSearchInput
        : currentPage === "mobs" ? mobSearchInput
          : currentPage === "trades" ? tradesSearchInput : searchInput).focus();
  }
});

readState();
languageSelect.value = language;
editionSelect.value = edition;
renderVersionOptions();
translateStaticText();
renderCards();
renderCollectibleCards();
renderMobCards();
renderTradingCards();
noteChecklistFields.hidden = true;
renderNotes();
updatePage();
