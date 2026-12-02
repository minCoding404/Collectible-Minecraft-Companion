import {
  buildTradeableItems,
  getTradeableEnchantments,
  VILLAGER_PROFESSIONS as RAW_VILLAGER_PROFESSIONS,
  VILLAGER_TRADE_LEVELS,
} from "./villager-trades.js";

export { buildTradeableItems, getTradeableEnchantments, VILLAGER_TRADE_LEVELS };

export const ENCHANTMENT_INFO = {
  "Mending": "Repariert den Gegenstand mit eingesammelten Erfahrungspunkten.",
  "Unbreaking III": "Lässt Haltbarkeit beim Benutzen häufiger unangetastet und verlängert so die Lebensdauer.",
  "Respiration III": "Verlängert die Atemzeit unter Wasser und verbessert die Sicht dort.",
  "Aqua Affinity": "Erhöht die Abbaugeschwindigkeit unter Wasser.",
  "Thorns III": "Verletzt Angreifer bei Treffern, verbraucht dabei aber zusätzliche Haltbarkeit.",
  "Protection IV": "Verringert den meisten eingehenden Schaden.",
  "Projectile Protection IV": "Verringert Schaden durch Geschosse wie Pfeile.",
  "Blast Protection IV": "Verringert Explosionsschaden und Rückstoß.",
  "Fire Protection IV": "Verringert Feuer- und Lavaschaden sowie Brenndauer.",
  "Feather Falling IV": "Verringert Fallschaden.",
  "Depth Strider III": "Erhöht die Bewegungsgeschwindigkeit im Wasser.",
  "Frost Walker II": "Gefriert Wasserblöcke unter den Füßen vorübergehend zu Eis.",
  "Soul Speed III": "Erhöht die Laufgeschwindigkeit auf Seelensand und Seelenerde.",
  "Swift Sneak III": "Erhöht die Bewegungsgeschwindigkeit beim Schleichen.",
  "Sharpness V": "Erhöht den Schaden gegen die meisten Kreaturen.",
  "Smite V": "Erhöht den Schaden gegen Untote wie Zombies und Skelette.",
  "Bane of Arthropods V": "Erhöht den Schaden gegen Gliederfüßer wie Spinnen und Bienen.",
  "Sweeping Edge III": "Erhöht den Schaden von Schwungangriffen mit dem Schwert (Java Edition).",
  "Looting III": "Erhöht die Menge und Chance auf Beute von besiegten Kreaturen.",
  "Fire Aspect II": "Setzt getroffene Ziele in Brand; besiegte Tiere lassen gegartes Fleisch fallen.",
  "Knockback II": "Schleudert getroffene Ziele weiter zurück.",
  "Lunge III": "Ermöglicht beim Speerstoß einen schnellen Ausfallschritt; verbraucht dabei viel Hunger.",
  "Efficiency V": "Erhöht die Abbaugeschwindigkeit mit dem passenden Werkzeug.",
  "Silk Touch": "Lässt viele Blöcke in ihrer ursprünglichen Form fallen.",
  "Fortune III": "Erhöht bei vielen Blöcken die Anzahl oder Chance wertvoller Drops.",
  "Power V": "Erhöht den Schaden von Pfeilen, die mit dem Bogen abgeschossen werden.",
  "Infinity": "Ermöglicht unbegrenzt viele normale Pfeile, solange mindestens einer im Inventar liegt.",
  "Flame": "Setzt Ziele mit abgeschossenen Pfeilen in Brand.",
  "Punch II": "Erhöht den Rückstoß von Pfeilen.",
  "Quick Charge III": "Verkürzt die Ladezeit der Armbrust.",
  "Multishot": "Schießt drei Projektile gleichzeitig, verbraucht dafür aber mehr Haltbarkeit.",
  "Piercing IV": "Lässt Armbrustbolzen mehrere Ziele durchdringen; getroffene Pfeile können eingesammelt werden.",
  "Loyalty III + Channeling": "Treue bringt den geworfenen Dreizack zurück. Entladung ruft bei Gewittern Blitze auf getroffene Ziele.",
  "Riptide III": "Schleudert dich mit dem Dreizack durch Wasser oder Regen statt ihn zu werfen.",
  "Impaling V": "Erhöht den Schaden gegen aquatische Kreaturen (Java) beziehungsweise nasse Ziele (Bedrock).",
  "Wind Burst III": "Schleudert dich nach einem erfolgreichen Streitkolben-Sprungangriff wieder nach oben.",
  "Density V": "Erhöht den Streitkolben-Schaden abhängig von der Fallhöhe.",
  "Breach IV": "Verringert die Wirksamkeit der Rüstung des getroffenen Ziels.",
  "Luck of the Sea III": "Erhöht beim Angeln die Chance auf Schätze und senkt die Chance auf Müll.",
  "Lure III": "Verkürzt die Wartezeit, bis beim Angeln etwas anbeißt.",
};

export const ENCHANTMENT_INFO_EN = {
  "Mending": "Repairs the item using experience orbs you collect.",
  "Unbreaking III": "Gives the item a chance to avoid durability loss when used.",
  "Respiration III": "Extends underwater breathing time and improves underwater vision.",
  "Aqua Affinity": "Increases mining speed underwater.",
  "Thorns III": "Damages attackers when they hit you, at the cost of extra durability.",
  "Protection IV": "Reduces most incoming damage.",
  "Projectile Protection IV": "Reduces damage from projectiles such as arrows.",
  "Blast Protection IV": "Reduces explosion damage and knockback.",
  "Fire Protection IV": "Reduces fire and lava damage, as well as burning time.",
  "Feather Falling IV": "Reduces fall damage.",
  "Depth Strider III": "Increases movement speed in water.",
  "Frost Walker II": "Temporarily freezes water blocks beneath your feet.",
  "Soul Speed III": "Increases movement speed on soul sand and soul soil.",
  "Swift Sneak III": "Increases movement speed while sneaking.",
  "Sharpness V": "Increases damage against most creatures.",
  "Smite V": "Increases damage against undead mobs such as zombies and skeletons.",
  "Bane of Arthropods V": "Increases damage against arthropods such as spiders and bees.",
  "Sweeping Edge III": "Increases sword sweep-attack damage (Java Edition).",
  "Looting III": "Increases the amount and chance of drops from defeated mobs.",
  "Fire Aspect II": "Sets targets on fire; defeated animals drop cooked meat.",
  "Knockback II": "Knocks hit targets farther away.",
  "Lunge III": "Dashes you forward when thrusting with a spear, consuming a lot of hunger.",
  "Efficiency V": "Increases mining speed with the appropriate tool.",
  "Silk Touch": "Makes many blocks drop in their original form.",
  "Fortune III": "Increases the number or chance of valuable drops from many blocks.",
  "Power V": "Increases the damage of arrows fired from a bow.",
  "Infinity": "Provides unlimited regular arrows while at least one is in your inventory.",
  "Flame": "Sets targets on fire with arrows.",
  "Punch II": "Increases arrow knockback.",
  "Quick Charge III": "Reduces crossbow loading time.",
  "Multishot": "Fires three projectiles at once, but uses extra durability.",
  "Piercing IV": "Lets crossbow bolts pass through multiple targets; hit arrows can be retrieved.",
  "Loyalty III + Channeling": "Loyalty returns a thrown trident. Channeling summons lightning on hit targets during thunderstorms.",
  "Riptide III": "Propels you through water or rain instead of throwing the trident.",
  "Impaling V": "Increases damage to aquatic mobs (Java) or wet targets (Bedrock).",
  "Wind Burst III": "Launches you back upward after a successful mace smash.",
  "Density V": "Increases mace damage based on fall distance.",
  "Breach IV": "Reduces the effectiveness of the target's armor.",
  "Luck of the Sea III": "Increases the chance of fishing up treasure and lowers the chance of junk.",
  "Lure III": "Reduces the time it takes for a fish to bite.",
};

export const CHOICE_LABELS_EN = {
  "Schutzart": "Protection type",
  "Bewegung im Wasser": "Water movement",
  "Schadensverzauberung": "Damage enchantment",
  "Blockdrops": "Block drops",
  "Reparatur oder Pfeile": "Repair or arrows",
  "Armbrust-Schuss": "Crossbow shot",
  "Wurfverzauberung": "Throwing enchantment",
};

export const ITEMS = [
  {
    id: "helmet",
    name: "Helm",
    english: "Helmet",
    category: "armor",
    netheriteUpgrade: true,
    image: "Netherite_Helmet.png",
    glyph: "⛑",
    tasks: [
      { id: "mending", name: "Reparatur", english: "Mending" },
      { id: "unbreaking", name: "Haltbarkeit III", english: "Unbreaking III" },
      { id: "respiration", name: "Atmung III", english: "Respiration III" },
      { id: "aqua-affinity", name: "Wasseraffinität", english: "Aqua Affinity" },
      { id: "thorns", name: "Dornen III", english: "Thorns III", optional: true },
    ],
    choices: [
      {
        id: "protection",
        label: "Schutzart",
        options: [
          { id: "protection", name: "Schutz IV", english: "Protection IV" },
          { id: "projectile-protection", name: "Geschoss-Schutz IV", english: "Projectile Protection IV" },
          { id: "blast-protection", name: "Explosionsschutz IV", english: "Blast Protection IV" },
          { id: "fire-protection", name: "Feuerschutz IV", english: "Fire Protection IV" },
        ],
      },
    ],
  },
  {
    id: "chestplate",
    name: "Brustplatte",
    english: "Chestplate",
    category: "armor",
    netheriteUpgrade: true,
    image: "Netherite_Chestplate.png",
    glyph: "▣",
    tasks: [
      { id: "mending", name: "Reparatur", english: "Mending" },
      { id: "unbreaking", name: "Haltbarkeit III", english: "Unbreaking III" },
      { id: "thorns", name: "Dornen III", english: "Thorns III", optional: true },
    ],
    choices: [
      {
        id: "protection",
        label: "Schutzart",
        options: [
          { id: "protection", name: "Schutz IV", english: "Protection IV" },
          { id: "projectile-protection", name: "Geschoss-Schutz IV", english: "Projectile Protection IV" },
          { id: "blast-protection", name: "Explosionsschutz IV", english: "Blast Protection IV" },
          { id: "fire-protection", name: "Feuerschutz IV", english: "Fire Protection IV" },
        ],
      },
    ],
  },
  {
    id: "leggings",
    name: "Beinschutz",
    english: "Leggings",
    category: "armor",
    netheriteUpgrade: true,
    image: "Netherite_Leggings.png",
    glyph: "▤",
    tasks: [
      { id: "mending", name: "Reparatur", english: "Mending" },
      { id: "unbreaking", name: "Haltbarkeit III", english: "Unbreaking III" },
      { id: "thorns", name: "Dornen III", english: "Thorns III", optional: true },
      { id: "swift-sneak", name: "Schleichen III", english: "Swift Sneak III" },
    ],
    choices: [
      {
        id: "protection",
        label: "Schutzart",
        options: [
          { id: "protection", name: "Schutz IV", english: "Protection IV" },
          { id: "projectile-protection", name: "Geschoss-Schutz IV", english: "Projectile Protection IV" },
          { id: "blast-protection", name: "Explosionsschutz IV", english: "Blast Protection IV" },
          { id: "fire-protection", name: "Feuerschutz IV", english: "Fire Protection IV" },
        ],
      },
    ],
  },
  {
    id: "boots",
    name: "Stiefel",
    english: "Boots",
    category: "armor",
    netheriteUpgrade: true,
    image: "Netherite_Boots.png",
    glyph: "◢",
    tasks: [
      { id: "mending", name: "Reparatur", english: "Mending" },
      { id: "feather-falling", name: "Federfall IV", english: "Feather Falling IV" },
      { id: "unbreaking", name: "Haltbarkeit III", english: "Unbreaking III" },
      { id: "soul-speed", name: "Seelenläufer III", english: "Soul Speed III", optional: true },
      { id: "thorns", name: "Dornen III", english: "Thorns III", optional: true },
    ],
    choices: [
      {
        id: "protection",
        label: "Schutzart",
        options: [
          { id: "protection", name: "Schutz IV", english: "Protection IV" },
          { id: "projectile-protection", name: "Geschoss-Schutz IV", english: "Projectile Protection IV" },
          { id: "blast-protection", name: "Explosionsschutz IV", english: "Blast Protection IV" },
          { id: "fire-protection", name: "Feuerschutz IV", english: "Fire Protection IV" },
        ],
      },
      {
        id: "movement",
        label: "Bewegung im Wasser",
        options: [
          { id: "depth-strider", name: "Wasserläufer III", english: "Depth Strider III" },
          { id: "frost-walker", name: "Eisläufer II", english: "Frost Walker II" },
        ],
      },
    ],
  },
  {
    id: "elytra",
    name: "Elytren",
    english: "Elytra",
    category: "armor",
    image: "Elytra.png",
    glyph: "⋈",
    tasks: [
      { id: "unbreaking", name: "Haltbarkeit III", english: "Unbreaking III" },
      { id: "mending", name: "Reparatur", english: "Mending" },
    ],
  },
  {
    id: "sword",
    name: "Schwert",
    english: "Sword",
    category: "weapons",
    netheriteUpgrade: true,
    image: "Netherite_Sword.png",
    glyph: "⚔",
    tasks: [
      { id: "unbreaking", name: "Haltbarkeit III", english: "Unbreaking III" },
      { id: "mending", name: "Reparatur", english: "Mending" },
      { id: "sweeping-edge", name: "Schwungkraft III", english: "Sweeping Edge III", note: "Nur Java Edition" },
      { id: "looting", name: "Plünderung III", english: "Looting III" },
      { id: "fire-aspect", name: "Verbrennung II", english: "Fire Aspect II", optional: true },
      { id: "knockback", name: "Rückstoß II", english: "Knockback II", optional: true },
    ],
    choices: [
      {
        id: "damage",
        label: "Schadensverzauberung",
        options: [
          { id: "sharpness", name: "Schärfe V", english: "Sharpness V" },
          { id: "smite", name: "Bann V", english: "Smite V" },
          { id: "bane-of-arthropods", name: "Nemesis der Gliederfüßer V", english: "Bane of Arthropods V" },
        ],
      },
    ],
  },
  {
    id: "spear",
    name: "Speer",
    english: "Spear",
    category: "weapons",
    netheriteUpgrade: true,
    image: "Spear.png",
    glyph: "↟",
    tasks: [
      { id: "unbreaking", name: "Haltbarkeit III", english: "Unbreaking III" },
      { id: "mending", name: "Reparatur", english: "Mending" },
      { id: "looting", name: "Plünderung III", english: "Looting III" },
      { id: "lunge", name: "Ausfallschritt III", english: "Lunge III", note: "Verbraucht beim Ausfallschritt viel Hunger." },
      { id: "fire-aspect", name: "Verbrennung II", english: "Fire Aspect II", optional: true },
      { id: "knockback", name: "Rückstoß II", english: "Knockback II", optional: true },
    ],
    choices: [
      {
        id: "damage",
        label: "Schadensverzauberung",
        options: [
          { id: "sharpness", name: "Schärfe V", english: "Sharpness V" },
          { id: "smite", name: "Bann V", english: "Smite V" },
          { id: "bane-of-arthropods", name: "Nemesis der Gliederfüßer V", english: "Bane of Arthropods V" },
        ],
      },
    ],
  },
  {
    id: "axe",
    name: "Axt",
    english: "Axe",
    category: "weapons",
    netheriteUpgrade: true,
    image: "Netherite_Axe.png",
    glyph: "⚒",
    tasks: [
      { id: "unbreaking", name: "Haltbarkeit III", english: "Unbreaking III" },
      { id: "mending", name: "Reparatur", english: "Mending" },
      { id: "efficiency", name: "Effizienz V", english: "Efficiency V" },
    ],
    choices: [
      {
        id: "damage",
        label: "Schadensverzauberung",
        options: [
          { id: "sharpness", name: "Schärfe V", english: "Sharpness V" },
          { id: "smite", name: "Bann V", english: "Smite V" },
          { id: "bane-of-arthropods", name: "Nemesis der Gliederfüßer V", english: "Bane of Arthropods V" },
        ],
      },
      {
        id: "block-drops",
        label: "Blockdrops",
        options: [
          { id: "silk-touch", name: "Behutsamkeit", english: "Silk Touch" },
          { id: "fortune", name: "Glück III", english: "Fortune III" },
        ],
      },
    ],
  },
  {
    id: "mace",
    name: "Streitkolben",
    english: "Mace",
    category: "weapons",
    image: "Mace.png",
    glyph: "⚒",
    tasks: [
      { id: "unbreaking", name: "Haltbarkeit III", english: "Unbreaking III" },
      { id: "mending", name: "Reparatur", english: "Mending" },
      { id: "wind-burst", name: "Windstoß III", english: "Wind Burst III" },
      { id: "fire-aspect", name: "Verbrennung II", english: "Fire Aspect II" },
    ],
    choices: [
      {
        id: "damage",
        label: "Schadensverzauberung",
        options: [
          { id: "density", name: "Wucht V", english: "Density V" },
          { id: "breach", name: "Durchbruch IV", english: "Breach IV" },
          { id: "smite", name: "Bann V", english: "Smite V" },
          { id: "bane-of-arthropods", name: "Nemesis der Gliederfüßer V", english: "Bane of Arthropods V" },
        ],
      },
    ],
  },
  {
    id: "bow",
    name: "Bogen",
    english: "Bow",
    category: "weapons",
    image: "Bow.png",
    glyph: "➶",
    tasks: [
      { id: "power", name: "Stärke V", english: "Power V" },
      { id: "unbreaking", name: "Haltbarkeit III", english: "Unbreaking III" },
      { id: "flame", name: "Flamme", english: "Flame" },
      { id: "punch", name: "Schlag II", english: "Punch II", optional: true },
    ],
    choices: [
      {
        id: "repair",
        label: "Reparatur oder Pfeile",
        options: [
          { id: "infinity", name: "Unendlichkeit", english: "Infinity" },
          { id: "mending", name: "Reparatur", english: "Mending" },
        ],
      },
    ],
  },
  {
    id: "crossbow",
    name: "Armbrust",
    english: "Crossbow",
    category: "weapons",
    image: "Crossbow.png",
    glyph: "➶",
    tasks: [
      { id: "quick-charge", name: "Schnellladen III", english: "Quick Charge III", note: "Schnellladen III gibt es nicht am Zaubertisch." },
      { id: "unbreaking", name: "Haltbarkeit III", english: "Unbreaking III" },
      { id: "mending", name: "Reparatur", english: "Mending" },
    ],
    choices: [
      {
        id: "projectile",
        label: "Armbrust-Schuss",
        options: [
          { id: "multishot", name: "Mehrfachschuss", english: "Multishot" },
          { id: "piercing", name: "Durchschuss IV", english: "Piercing IV" },
        ],
      },
    ],
  },
  {
    id: "trident",
    name: "Dreizack",
    english: "Trident",
    category: "weapons",
    image: "Trident.png",
    glyph: "Ψ",
    tasks: [
      { id: "mending", name: "Reparatur", english: "Mending" },
      { id: "unbreaking", name: "Haltbarkeit III", english: "Unbreaking III" },
      { id: "impaling", name: "Harpune V", english: "Impaling V", note: "Wirkt in Java Edition vor allem gegen aquatische Kreaturen; in Bedrock Edition breiter wirksam." },
    ],
    choices: [
      {
        id: "throwing",
        label: "Wurfverzauberung",
        options: [
          { id: "loyalty-channeling", name: "Treue III + Entladung", english: "Loyalty III + Channeling", enchantmentIds: ["loyalty", "channeling"] },
          { id: "riptide", name: "Sog III", english: "Riptide III" },
        ],
      },
    ],
  },
  {
    id: "pickaxe",
    name: "Spitzhacke",
    english: "Pickaxe",
    category: "tools",
    netheriteUpgrade: true,
    image: "Netherite_Pickaxe.png",
    glyph: "⛏",
    tasks: [
      { id: "unbreaking", name: "Haltbarkeit III", english: "Unbreaking III" },
      { id: "mending", name: "Reparatur", english: "Mending" },
      { id: "efficiency", name: "Effizienz V", english: "Efficiency V" },
    ],
    choices: [
      {
        id: "block-drops",
        label: "Blockdrops",
        options: [
          { id: "fortune", name: "Glück III", english: "Fortune III" },
          { id: "silk-touch", name: "Behutsamkeit", english: "Silk Touch" },
        ],
      },
    ],
  },
  {
    id: "shovel",
    name: "Schaufel",
    english: "Shovel",
    category: "tools",
    netheriteUpgrade: true,
    image: "Netherite_Shovel.png",
    glyph: "⚒",
    tasks: [
      { id: "unbreaking", name: "Haltbarkeit III", english: "Unbreaking III" },
      { id: "mending", name: "Reparatur", english: "Mending" },
      { id: "efficiency", name: "Effizienz V", english: "Efficiency V" },
    ],
    choices: [
      {
        id: "block-drops",
        label: "Blockdrops",
        options: [
          { id: "silk-touch", name: "Behutsamkeit", english: "Silk Touch" },
          { id: "fortune", name: "Glück III", english: "Fortune III" },
        ],
      },
    ],
  },
  {
    id: "hoe",
    name: "Hacke",
    english: "Hoe",
    category: "tools",
    netheriteUpgrade: true,
    image: "Netherite_Hoe.png",
    glyph: "⚒",
    tasks: [
      { id: "unbreaking", name: "Haltbarkeit III", english: "Unbreaking III" },
      { id: "mending", name: "Reparatur", english: "Mending" },
      { id: "efficiency", name: "Effizienz V", english: "Efficiency V" },
    ],
    choices: [
      {
        id: "block-drops",
        label: "Blockdrops",
        options: [
          { id: "silk-touch", name: "Behutsamkeit", english: "Silk Touch" },
          { id: "fortune", name: "Glück III", english: "Fortune III" },
        ],
      },
    ],
  },
  {
    id: "fishing-rod",
    name: "Angel",
    english: "Fishing Rod",
    category: "tools",
    image: "Fishing_Rod.png",
    glyph: "〽",
    tasks: [
      { id: "unbreaking", name: "Haltbarkeit III", english: "Unbreaking III" },
      { id: "mending", name: "Reparatur", english: "Mending" },
      { id: "luck-of-the-sea", name: "Glück des Meeres III", english: "Luck of the Sea III" },
      { id: "lure", name: "Köder III", english: "Lure III" },
    ],
  },
  {
    id: "shears",
    name: "Schere",
    english: "Shears",
    category: "tools",
    image: "Shears.png",
    glyph: "✂",
    tasks: [
      { id: "unbreaking", name: "Haltbarkeit III", english: "Unbreaking III" },
      { id: "mending", name: "Reparatur", english: "Mending" },
      { id: "efficiency", name: "Effizienz V", english: "Efficiency V" },
      { id: "silk-touch", name: "Behutsamkeit", english: "Silk Touch", note: "Nur Bedrock Edition" },
    ],
  },
  {
    id: "flint-and-steel",
    name: "Feuerzeug",
    english: "Flint and Steel",
    category: "tools",
    image: "Flint_and_Steel.png",
    glyph: "♨",
    tasks: [
      { id: "unbreaking", name: "Haltbarkeit III", english: "Unbreaking III" },
      { id: "mending", name: "Reparatur", english: "Mending" },
    ],
  },
  {
    id: "shield",
    name: "Schild",
    english: "Shield",
    category: "tools",
    image: "Shield.png",
    glyph: "⬟",
    tasks: [
      { id: "unbreaking", name: "Haltbarkeit III", english: "Unbreaking III" },
      { id: "mending", name: "Reparatur", english: "Mending" },
    ],
  },
  {
    id: "carrot-on-a-stick",
    name: "Karottenrute",
    english: "Carrot on a Stick",
    category: "tools",
    image: "Carrot_on_a_Stick.png",
    glyph: "♧",
    tasks: [
      { id: "unbreaking", name: "Haltbarkeit III", english: "Unbreaking III" },
      { id: "mending", name: "Reparatur", english: "Mending" },
    ],
  },
  {
    id: "warped-fungus-on-a-stick",
    name: "Wirrpilzrute",
    english: "Warped Fungus on a Stick",
    category: "tools",
    image: "Warped_Fungus_on_a_Stick.png",
    glyph: "♧",
    tasks: [
      { id: "unbreaking", name: "Haltbarkeit III", english: "Unbreaking III" },
      { id: "mending", name: "Reparatur", english: "Mending" },
    ],
  },
  {
    id: "brush",
    name: "Pinsel",
    english: "Brush",
    category: "tools",
    image: "Brush.png",
    glyph: "✎",
    tasks: [
      { id: "unbreaking", name: "Haltbarkeit III", english: "Unbreaking III" },
      { id: "mending", name: "Reparatur", english: "Mending" },
    ],
  },
];

function makeCollectible({ id, name, english, image, glyph, collectionType, location, locationEn, duplicateWith, duplicateWithEn, editions }) {
  return {
    id,
    name,
    english,
    category: "collectibles",
    image,
    glyph,
    collectionType,
    tasks: [{ id: "collected", name: "Gesammelt", english: "Collected" }],
    location,
    locationEn,
    duplicateWith,
    duplicateWithEn,
    editions,
  };
}

const ARMOR_TRIM_DUPLICATION_MATERIALS = {
  sentry: { name: "Bruchstein", english: "Cobblestone" },
  vex: { name: "Bruchstein", english: "Cobblestone" },
  wild: { name: "Bemooster Bruchstein", english: "Mossy Cobblestone" },
  coast: { name: "Bruchstein", english: "Cobblestone" },
  dune: { name: "Sandstein", english: "Sandstone" },
  wayfinder: { name: "Keramik", english: "Terracotta" },
  raiser: { name: "Keramik", english: "Terracotta" },
  shaper: { name: "Keramik", english: "Terracotta" },
  host: { name: "Keramik", english: "Terracotta" },
  ward: { name: "Bruchtiefenschiefer", english: "Cobbled Deepslate" },
  silence: { name: "Bruchtiefenschiefer", english: "Cobbled Deepslate" },
  tide: { name: "Prismarin", english: "Prismarine" },
  snout: { name: "Schwarzstein", english: "Blackstone" },
  rib: { name: "Netherstein", english: "Netherrack" },
  eye: { name: "Endstein", english: "End Stone" },
  spire: { name: "Purpurblock", english: "Purpur Block" },
  flow: { name: "Windrute", english: "Breeze Rod" },
  bolt: { name: "Kupferblock", english: "Copper Block" },
};

function makeSmithingTemplate(id, name, english, image, location, locationEn) {
  const duplicationMaterial = ARMOR_TRIM_DUPLICATION_MATERIALS[id];
  return makeCollectible({
    id: `template-${id}`,
    name,
    english,
    image: `Invicon_${image}.png`,
    glyph: "✦",
    collectionType: "templates",
    location,
    locationEn,
    duplicateWith: duplicationMaterial ? `7 Diamanten + ${duplicationMaterial.name}` : undefined,
    duplicateWithEn: duplicationMaterial ? `7 Diamonds + ${duplicationMaterial.english}` : undefined,
  });
}

const COMMON_DISC_DROP = "A skeleton, stray, or bogged must kill a creeper; the disc is random.";
const COMMON_DISC_DROP_DE = "Ein Skelett, Streuner oder Bogged muss einen Creeper töten; die Schallplatte ist zufällig.";

function makeMusicDisc(id, name, image, location, locationEn) {
  return makeCollectible({
    id: `disc-${id.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
    name: `Schallplatte ${name}`,
    english: `Music Disc ${name}`,
    image: `Invicon_Music_Disc_${image}.png`,
    glyph: "♫",
    collectionType: "music",
    location: location ?? COMMON_DISC_DROP_DE,
    locationEn: locationEn ?? COMMON_DISC_DROP,
  });
}

export const SMITHING_TEMPLATES = [
  makeSmithingTemplate("netherite-upgrade", "Netherit-Aufwertung", "Netherite Upgrade", "Netherite_Upgrade", "Bastion: Schatztruhe (garantiert); Brücken-, Hoglinstall- und normale Truhen (je 10 %).", "Bastion remnant: treasure chest (guaranteed); bridge, hoglin stable, and generic chests (10% each)."),
  makeSmithingTemplate("sentry", "Wachposten-Rüstungsverzierung", "Sentry Armor Trim", "Sentry_Armor_Trim", "Truhe in einem Plünderer-Außenposten (25 %).", "Pillager Outpost chest (25%)."),
  makeSmithingTemplate("vex", "Vex-Rüstungsverzierung", "Vex Armor Trim", "Vex_Armor_Trim", "Zufällige Beutetruhen in einem Waldanwesen (50 %).", "Random-loot chests in a Woodland Mansion (50%)."),
  makeSmithingTemplate("wild", "Wildnis-Rüstungsverzierung", "Wild Armor Trim", "Wild_Armor_Trim", "Dschungeltempel-Truhe (33,3 %).", "Jungle Temple chest (33.3%)."),
  makeSmithingTemplate("coast", "Küsten-Rüstungsverzierung", "Coast Armor Trim", "Coast_Armor_Trim", "Schiffswrack: Schatz-, Karten- oder Versorgungstruhe (je 16,7 %).", "Shipwreck: treasure, map, or supply chest (16.7% each)."),
  makeSmithingTemplate("dune", "Dünen-Rüstungsverzierung", "Dune Armor Trim", "Dune_Armor_Trim", "Truhe in einer Wüstenpyramide (14,3 %).", "Desert Pyramid chest (14.3%)."),
  makeSmithingTemplate("wayfinder", "Wegfinder-Rüstungsverzierung", "Wayfinder Armor Trim", "Wayfinder_Armor_Trim", "Seltenes verdächtiges Kies in Trail-Ruinen (8,3 %).", "Rare suspicious gravel in Trail Ruins (8.3%)."),
  makeSmithingTemplate("raiser", "Aufsteiger-Rüstungsverzierung", "Raiser Armor Trim", "Raiser_Armor_Trim", "Seltenes verdächtiges Kies in Trail-Ruinen (8,3 %).", "Rare suspicious gravel in Trail Ruins (8.3%)."),
  makeSmithingTemplate("shaper", "Gestalter-Rüstungsverzierung", "Shaper Armor Trim", "Shaper_Armor_Trim", "Seltenes verdächtiges Kies in Trail-Ruinen (8,3 %).", "Rare suspicious gravel in Trail Ruins (8.3%)."),
  makeSmithingTemplate("host", "Gastgeber-Rüstungsverzierung", "Host Armor Trim", "Host_Armor_Trim", "Seltenes verdächtiges Kies in Trail-Ruinen (8,3 %).", "Rare suspicious gravel in Trail Ruins (8.3%)."),
  makeSmithingTemplate("ward", "Wächter-Rüstungsverzierung", "Ward Armor Trim", "Ward_Armor_Trim", "Truhe in einer Antiken Stadt (5 %).", "Ancient City chest (5%)."),
  makeSmithingTemplate("silence", "Stille-Rüstungsverzierung", "Silence Armor Trim", "Silence_Armor_Trim", "Truhe in einer Antiken Stadt (1,2 %).", "Ancient City chest (1.2%)."),
  makeSmithingTemplate("tide", "Gezeiten-Rüstungsverzierung", "Tide Armor Trim", "Tide_Armor_Trim", "20 % Chance als Beute von einem getöteten Elder Guardian.", "20% chance to drop from a defeated Elder Guardian."),
  makeSmithingTemplate("snout", "Schnauzen-Rüstungsverzierung", "Snout Armor Trim", "Snout_Armor_Trim", "Bastion: Brücken-, Schatz-, Hoglinstall- oder normale Truhe (je 8,3 %).", "Bastion Remnant: bridge, treasure, hoglin stable, or generic chest (8.3% each)."),
  makeSmithingTemplate("rib", "Rippen-Rüstungsverzierung", "Rib Armor Trim", "Rib_Armor_Trim", "Truhe in einer Netherfestung (6,7 %).", "Nether Fortress chest (6.7%)."),
  makeSmithingTemplate("eye", "Augen-Rüstungsverzierung", "Eye Armor Trim", "Eye_Armor_Trim", "Festung: Altartruhe (10 %) oder Bibliothekstruhe (garantiert).", "Stronghold: altar chest (10%) or library chest (guaranteed)."),
  makeSmithingTemplate("spire", "Turm-Rüstungsverzierung", "Spire Armor Trim", "Spire_Armor_Trim", "Truhe in einer Endstadt (6,7 %).", "End City chest (6.7%)."),
  makeSmithingTemplate("flow", "Fluss-Rüstungsverzierung", "Flow Armor Trim", "Flow_Armor_Trim", "Unheilvolle Vault in einer Prüfungskammer (22,5 %).", "Ominous Vault in a Trial Chamber (22.5%)."),
  makeSmithingTemplate("bolt", "Blitz-Rüstungsverzierung", "Bolt Armor Trim", "Bolt_Armor_Trim", "Vault oder Belohnungstruhe in einer Prüfungskammer (6,3 %).", "Vault or reward chest in a Trial Chamber (6.3%)."),
];

export const MUSIC_DISCS = [
  makeMusicDisc("13", "13", "13", "Monsterraum (21,5 %), Waldanwesen (21,8 %) oder Antike Stadt (16,1 %); außerdem Creeper-Beute.", "Monster Room (21.5%), Woodland Mansion (21.8%), or Ancient City (16.1%); also a creeper drop."),
  makeMusicDisc("cat", "cat", "cat", "Monsterraum (21,5 %), Waldanwesen (21,8 %) oder Antike Stadt (16,1 %); außerdem Creeper-Beute.", "Monster Room (21.5%), Woodland Mansion (21.8%), or Ancient City (16.1%); also a creeper drop."),
  makeMusicDisc("blocks", "blocks", "blocks"),
  makeMusicDisc("chirp", "chirp", "chirp"),
  makeMusicDisc("far", "far", "far"),
  makeMusicDisc("mall", "mall", "mall"),
  makeMusicDisc("mellohi", "mellohi", "mellohi"),
  makeMusicDisc("stal", "stal", "stal"),
  makeMusicDisc("strad", "strad", "strad"),
  makeMusicDisc("ward", "ward", "ward"),
  makeMusicDisc("11", "11", "11"),
  makeMusicDisc("wait", "wait", "wait"),
  makeMusicDisc("otherside", "otherside", "otherside", "Monsterraum (3,1 %), Festungs-Altartruhe (2,5 %) oder Antike Stadt (8,4 %).", "Monster Room (3.1%), Stronghold altar chest (2.5%), or Ancient City (8.4%)."),
  makeMusicDisc("pigstep", "Pigstep", "Pigstep", "Allgemeine Truhen in Bastionen (5,6 %).", "Generic chests in Bastion Remnants (5.6%)."),
  makeMusicDisc("5", "5", "5", "Antike Stadt: Disc-Fragmente (29,5 %); neun Fragmente ergeben eine Schallplatte.", "Ancient City: disc fragments (29.5%); craft one disc from nine fragments."),
  makeMusicDisc("relic", "Relic", "Relic", "Verdächtiges Kies in Trail-Ruinen (8,3 %).", "Suspicious gravel in Trail Ruins (8.3%)."),
  makeMusicDisc("precipice", "Precipice", "Precipice", "Vaults und Belohnungstruhen in Prüfungskammern (3,6 %).", "Vaults and reward chests in Trial Chambers (3.6%)."),
  makeMusicDisc("creator", "Creator", "Creator", "Unheilvolle Vaults in Prüfungskammern (7,5 %).", "Ominous Vaults in Trial Chambers (7.5%)."),
  makeMusicDisc("creator-music-box", "Creator (Music Box)", "Creator_(Music_Box)", "Verzierte Krüge in Prüfungskammern (1,4 %).", "Decorated pots in Trial Chambers (1.4%)."),
  makeMusicDisc("tears", "Tears", "Tears", "Lass einen vom Spieler abgewehrten Ghast-Feuerball einen Ghast treffen.", "Hit a Ghast with a fireball deflected by the player."),
  makeMusicDisc("lava-chicken", "Lava Chicken", "Lava_Chicken", "Beute von einem Chicken Jockey; zuerst den Reiter töten.", "Dropped by a Chicken Jockey; kill the rider before the chicken."),
  makeMusicDisc("bounce", "Bounce", "Bounce", "Truhen in Minenschächten innerhalb von Schwefelhöhlen (42,1 %).", "Mineshaft chests in Sulfur Caves (42.1%)."),
];

const GOAT_HORN_DROP_LOCATIONS = {
  regular: {
    location: "Von einer erwachsenen normalen Ziege fallen gelassen, wenn sie einen natürlich vorkommenden harten Block rammt.",
    locationEn: "Dropped by a regular adult goat when it rams a naturally occurring hard block.",
  },
  screaming: {
    location: "Von einer erwachsenen Schreiziege fallen gelassen, wenn sie einen natürlich vorkommenden harten Block rammt.",
    locationEn: "Dropped by an adult screaming goat when it rams a naturally occurring hard block.",
  },
};

function makeGoatHorn(sound, screaming = false) {
  return makeCollectible({
    id: `goat-horn-${sound.toLowerCase()}`,
    name: `Ziegenhorn: ${sound}`,
    english: `Goat Horn: ${sound}`,
    image: "Invicon_Goat_Horn.png",
    glyph: "♫",
    collectionType: "horns",
    ...(screaming ? GOAT_HORN_DROP_LOCATIONS.screaming : GOAT_HORN_DROP_LOCATIONS.regular),
  });
}

export const GOAT_HORNS = [
  makeGoatHorn("Ponder"),
  makeGoatHorn("Sing"),
  makeGoatHorn("Seek"),
  makeGoatHorn("Feel"),
  makeGoatHorn("Admire", true),
  makeGoatHorn("Call", true),
  makeGoatHorn("Yearn", true),
  makeGoatHorn("Dream", true),
];

const POTTERY_SHERD_LOCATIONS = {
  desertPyramid: {
    location: "Verdächtigen Sand in Wüstenpyramiden ausbürsten.",
    locationEn: "Brush suspicious sand in desert pyramids.",
  },
  desertWell: {
    location: "Verdächtigen Sand in Wüstenbrunnen ausbürsten.",
    locationEn: "Brush suspicious sand in desert wells.",
  },
  warmOceanRuins: {
    location: "Verdächtigen Sand in warmen Ozeanruinen ausbürsten.",
    locationEn: "Brush suspicious sand in warm ocean ruins.",
  },
  coldOceanRuins: {
    location: "Verdächtigen Kies in kalten Ozeanruinen ausbürsten.",
    locationEn: "Brush suspicious gravel in cold ocean ruins.",
  },
  trailRuins: {
    location: "Seltenen verdächtigen Kies in Trail-Ruinen ausbürsten.",
    locationEn: "Brush rare suspicious gravel in Trail Ruins.",
  },
  trialChambers: {
    location: "Verzierte Krüge in Prüfungskammern zerbrechen.",
    locationEn: "Break decorated pots in Trial Chambers.",
  },
};

function makePotterySherd(id, location) {
  const name = id.replace(/-/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase());
  return makeCollectible({
    id: `sherd-${id}`,
    name: `Töpferscherbe: ${name}`,
    english: `${name} Pottery Sherd`,
    image: `Invicon_${name.replace(/ /g, "_")}_Pottery_Sherd.png`,
    glyph: "◈",
    collectionType: "sherds",
    ...POTTERY_SHERD_LOCATIONS[location],
  });
}

export const POTTERY_SHERDS = [
  makePotterySherd("angler", "warmOceanRuins"),
  makePotterySherd("archer", "desertPyramid"),
  makePotterySherd("arms-up", "desertWell"),
  makePotterySherd("blade", "coldOceanRuins"),
  makePotterySherd("brewer", "desertWell"),
  makePotterySherd("burn", "trailRuins"),
  makePotterySherd("danger", "trailRuins"),
  makePotterySherd("explorer", "coldOceanRuins"),
  makePotterySherd("flow", "trialChambers"),
  makePotterySherd("friend", "trailRuins"),
  makePotterySherd("guster", "trialChambers"),
  makePotterySherd("heart", "trailRuins"),
  makePotterySherd("heartbreak", "trailRuins"),
  makePotterySherd("howl", "trailRuins"),
  makePotterySherd("miner", "desertPyramid"),
  makePotterySherd("mourner", "coldOceanRuins"),
  makePotterySherd("plenty", "coldOceanRuins"),
  makePotterySherd("prize", "desertPyramid"),
  makePotterySherd("scrape", "trialChambers"),
  makePotterySherd("sheaf", "trailRuins"),
  makePotterySherd("shelter", "warmOceanRuins"),
  makePotterySherd("skull", "desertPyramid"),
  makePotterySherd("snort", "warmOceanRuins"),
];

const BANNER_PATTERN_LOCATIONS = {
  fieldMasoned: {
    location: "Aus Papier und Ziegeln herstellen.",
    locationEn: "Craft with paper and bricks.",
  },
  bordureIndented: {
    location: "Aus Papier und Ranken herstellen.",
    locationEn: "Craft with paper and vines.",
  },
  flowerCharge: {
    location: "Aus Papier und einer Margerite herstellen.",
    locationEn: "Craft with paper and an oxeye daisy.",
  },
  creeperCharge: {
    location: "Aus Papier und einem Creeper-Kopf herstellen.",
    locationEn: "Craft with paper and a creeper head.",
  },
  skullCharge: {
    location: "Aus Papier und einem Witherskelettschädel herstellen.",
    locationEn: "Craft with paper and a wither skeleton skull.",
  },
  thing: {
    location: "Aus Papier und einem verzauberten goldenen Apfel herstellen.",
    locationEn: "Craft with paper and an enchanted golden apple.",
  },
  globe: {
    location: "Nur Bedrock Edition: Meister-Kartograf bietet das Muster für 8 Smaragde an.",
    locationEn: "Bedrock Edition only: buy from a master cartographer for 8 emeralds.",
  },
  snout: {
    location: "Truhe in einer Bastionsruine (10,1 %).",
    locationEn: "Bastion Remnant generic chest (10.1%).",
  },
  flow: {
    location: "Unheilvolle Vault in einer Prüfungskammer (15 %).",
    locationEn: "Ominous vault in a Trial Chamber (15%).",
  },
  guster: {
    location: "Vault oder Belohnungstruhe in einer Prüfungskammer (4,2 %).",
    locationEn: "Vault or reward chest in a Trial Chamber (4.2%).",
  },
};

function makeBannerPattern(id, englishName, image, location, editions) {
  const name = englishName.replace(/\b\w/g, (letter) => letter.toUpperCase());
  return makeCollectible({
    id: `banner-pattern-${id}`,
    name: `Bannermuster: ${name}`,
    english: `${name} Banner Pattern`,
    image,
    glyph: "▧",
    collectionType: "banner-patterns",
    ...BANNER_PATTERN_LOCATIONS[location],
    ...(editions ? { editions } : {}),
  });
}

export const BANNER_PATTERNS = [
  makeBannerPattern("field-masoned", "Field Masoned", "ItemSprite_field-masoned-banner-pattern.png", "fieldMasoned"),
  makeBannerPattern("bordure-indented", "Bordure Indented", "ItemSprite_bordure-indented-banner-pattern.png", "bordureIndented"),
  makeBannerPattern("flower-charge", "Flower Charge", "ItemSprite_flower-charge-banner-pattern.png", "flowerCharge"),
  makeBannerPattern("creeper-charge", "Creeper Charge", "ItemSprite_creeper-charge-banner-pattern.png", "creeperCharge"),
  makeBannerPattern("skull-charge", "Skull Charge", "ItemSprite_skull-charge-banner-pattern.png", "skullCharge"),
  makeBannerPattern("thing", "Thing", "ItemSprite_thing-banner-pattern.png", "thing"),
  makeBannerPattern("globe", "Globe", "ItemSprite_globe-banner-pattern.png", "globe", ["bedrock"]),
  makeBannerPattern("snout", "Snout", "ItemSprite_snout-banner-pattern.png", "snout"),
  makeBannerPattern("flow", "Flow", "ItemSprite_flow-banner-pattern.png", "flow"),
  makeBannerPattern("guster", "Guster", "ItemSprite_guster-banner-pattern.png", "guster"),
];

export const COLLECTIBLES = [...SMITHING_TEMPLATES, ...MUSIC_DISCS, ...GOAT_HORNS, ...POTTERY_SHERDS, ...BANNER_PATTERNS];

function makeBreedableMob(id, name, english, image, food, foodEn, offspring, offspringEn, breedingNote, breedingNoteEn) {
  return {
    id: `mob-${id}`,
    name,
    english,
    image,
    category: "mobs",
    tasks: [{ id: "collected", name: "Gesammelt", english: "Collected" }],
    breedingFood: food,
    breedingFoodEn: foodEn,
    offspring,
    offspringEn,
    breedingNote,
    breedingNoteEn,
  };
}

export const MOBS = [
  makeBreedableMob("horse", "Pferd", "Horse", "EntitySprite_creamy-horse.png", "Goldener Apfel, verzauberter goldener Apfel oder goldene Karotte", "Golden apple, enchanted golden apple, or golden carrot", "Fohlen", "Foal", "Beide Eltern müssen gezähmt sein. Ein Pferd und ein Esel erzeugen ein Maultier.", "Both parents must be tamed. A horse and a donkey produce a mule."),
  makeBreedableMob("donkey", "Esel", "Donkey", "EntitySprite_donkey.png", "Goldener Apfel, verzauberter goldener Apfel oder goldene Karotte", "Golden apple, enchanted golden apple, or golden carrot", "Eselfohlen", "Donkey foal", "Beide Eltern müssen gezähmt sein. Ein Esel und ein Pferd erzeugen ein Maultier.", "Both parents must be tamed. A donkey and a horse produce a mule."),
  makeBreedableMob("cow", "Kuh", "Cow", "EntitySprite_cow.png", "Weizen", "Wheat", "Kalb", "Calf", "", ""),
  makeBreedableMob("goat", "Ziege", "Goat", "EntitySprite_goat.png", "Weizen", "Wheat", "Zicklein", "Kid", "", ""),
  makeBreedableMob("mooshroom", "Mooshroom", "Mooshroom", "EntitySprite_mooshroom.png", "Weizen", "Wheat", "Mooshroom-Kalb", "Baby mooshroom", "", ""),
  makeBreedableMob("sheep", "Schaf", "Sheep", "EntitySprite_sheep.png", "Weizen", "Wheat", "Lamm", "Lamb", "", ""),
  makeBreedableMob("pig", "Schwein", "Pig", "EntitySprite_pig.png", "Karotte, Kartoffel oder Rote Bete", "Carrot, potato, or beetroot", "Ferkel", "Piglet", "", ""),
  makeBreedableMob("chicken", "Huhn", "Chicken", "EntitySprite_chicken.png", "Weizen-, Kürbis-, Melonen- oder Rote-Bete-Samen, Fackelblumensamen oder Kannenpflanzen-Samen", "Wheat, pumpkin, melon, or beetroot seeds, torchflower seeds, or pitcher pods", "Küken", "Chick", "Hühner legen außerdem auch ohne Zucht Eier.", "Chickens also lay eggs without breeding."),
  makeBreedableMob("wolf", "Wolf", "Wolf", "EntitySprite_tamed-wolf.png", "Rohes oder gebratenes Fleisch; Fisch und Kanincheneintopf nur in Java Edition", "Raw or cooked meat; fish and rabbit stew in Java Edition only", "Welpe", "Puppy", "Wölfe müssen gezähmt, vollständig geheilt und stehend sein. Knochen lösen keinen Zuchtmodus aus.", "Wolves must be tamed, at full health, and standing. Bones do not trigger breeding."),
  makeBreedableMob("cat", "Katze", "Cat", "EntitySprite_cat.png", "Roher Kabeljau oder roher Lachs", "Raw cod or raw salmon", "Kätzchen", "Kitten", "Katzen müssen gezähmt und vollständig geheilt sein; mindestens eine Katze muss stehen.", "Cats must be tamed and at full health; at least one cat must be standing."),
  makeBreedableMob("ocelot", "Ozelot", "Ocelot", "EntitySprite_ocelot.png", "Roher Kabeljau oder roher Lachs", "Raw cod or raw salmon", "Baby-Ozelot", "Baby ocelot", "Ozelote müssen dem Spieler vertrauen; sie werden nicht gezähmt.", "Ocelots must trust the player; they are not tamed."),
  makeBreedableMob("axolotl", "Axolotl", "Axolotl", "EntitySprite_axolotl.png", "Eimer mit tropischem Fisch", "Bucket of tropical fish", "Baby-Axolotl", "Baby axolotl", "Nur tropische Fische im Eimer funktionieren; beim Füttern erhältst du den Wassereimer zurück.", "Only bucketed tropical fish work; feeding returns an empty water bucket."),
  makeBreedableMob("llama", "Lama", "Llama", "EntitySprite_creamy-llama.png", "Heuballen", "Hay bale", "Lamafohlen", "Baby llama", "Lamas müssen vor der Zucht gezähmt werden.", "Llamas must be tamed before breeding."),
  makeBreedableMob("trader-llama", "Händlerlama", "Trader Llama", "EntitySprite_creamy-trader-llama.png", "Heuballen", "Hay bale", "Händlerlamafohlen", "Baby trader llama", "Händlerlamas müssen vor der Zucht gezähmt werden.", "Trader llamas must be tamed before breeding."),
  makeBreedableMob("rabbit", "Kaninchen", "Rabbit", "EntitySprite_brown-rabbit.png", "Löwenzahn, Karotte oder goldene Karotte", "Dandelion, carrot, or golden carrot", "Junges Kaninchen", "Baby rabbit", "", ""),
  makeBreedableMob("turtle", "Schildkröte", "Turtle", "EntitySprite_turtle.png", "Seegras", "Seagrass", "Schildkröteneier", "Turtle eggs", "Schildkröten legen Eier am Strand, an dem sie geschlüpft sind oder gespawnt wurden. Auf Sand schlüpfen sie zu Babyschildkröten.", "Turtles lay eggs at their home beach, where they spawned or hatched. The eggs hatch into baby turtles on sand."),
  makeBreedableMob("panda", "Panda", "Panda", "EntitySprite_normal-panda.png", "Bambus", "Bamboo", "Pandababy", "Baby panda", "In der Nähe muss Bambus wachsen: Java benötigt mindestens eine Bambuspflanze im Bereich 7×7×3, Bedrock mindestens acht Pflanzen im Umkreis von fünf Blöcken.", "Bamboo plants must be nearby: Java needs at least one plant in a 7×7×3 area; Bedrock needs at least eight plants within five blocks."),
  makeBreedableMob("fox", "Fuchs", "Fox", "EntitySprite_fox.png", "Süße Beeren oder Leuchtbeeren", "Sweet berries or glow berries", "Fuchsjunges", "Baby fox", "Das Jungtier vertraut dem Spieler, der die Eltern gezüchtet hat.", "The baby fox trusts the player who bred its parents."),
  makeBreedableMob("bee", "Biene", "Bee", "EntitySprite_bee.png", "Blumen und blühende Blöcke", "Flowers and flowering blocks", "Babybiene", "Baby bee", "Die meisten Blumen und blühenden Blöcke funktionieren. Wither-Rosen und offene Augenblüten lösen keinen Zuchtmodus aus.", "Most flowers and flowering blocks work. Wither roses and open eyeblossoms do not trigger breeding."),
  makeBreedableMob("strider", "Schreiter", "Strider", "EntitySprite_strider.png", "Wirrpilz", "Warped fungus", "Babyschreiter", "Baby strider", "", ""),
  makeBreedableMob("hoglin", "Hoglin", "Hoglin", "EntitySprite_hoglin.png", "Karmesinpilz", "Crimson fungus", "Baby-Hoglin", "Baby hoglin", "Fliehende Hoglins können nicht gezüchtet werden; zombifizierte Hoglins ebenfalls nicht.", "Hoglins that are fleeing cannot breed; zombified hoglins cannot breed either."),
  makeBreedableMob("frog", "Frosch", "Frog", "EntitySprite_frog.png", "Schleimball", "Slimeball", "Froschlaich, daraus Kaulquappen", "Frogspawn, then tadpoles", "Frösche legen Froschlaich auf Wasser; daraus schlüpfen Kaulquappen.", "Frogs lay frogspawn on water; tadpoles hatch from it."),
  makeBreedableMob("camel", "Kamel", "Camel", "EntitySprite_camel.png", "Kaktus", "Cactus", "Kamelfohlen", "Baby camel", "Kakteen als Futter schaden Kamelen nicht; Kontakt mit platzierten Kakteen verursacht trotzdem Schaden.", "Cactus used as food does not hurt camels, but touching a placed cactus still does."),
  makeBreedableMob("sniffer", "Schnüffler", "Sniffer", "EntitySprite_sniffer.png", "Fackelblumensamen", "Torchflower seeds", "Schnüfflerei, daraus Schnüfflerbaby", "Sniffer egg, then snifflet", "Schnüffler legen ein Ei, das du platzieren musst, damit ein Schnüfflerbaby schlüpft. Auf Moos schlüpft es schneller.", "Sniffers lay an egg that you must place for a snifflet to hatch. It hatches faster on moss."),
  makeBreedableMob("armadillo", "Gürteltier", "Armadillo", "EntitySprite_armadillo.png", "Spinnenauge", "Spider eye", "Baby-Gürteltier", "Baby armadillo", "Zusammengerollte Gürteltiere können nicht fressen.", "Rolled-up armadillos cannot eat."),
  makeBreedableMob("nautilus", "Nautilus", "Nautilus", "EntitySprite_nautilus.png", "Kabeljau, Lachs, Kugelfisch oder tropischer Fisch (roh oder im Eimer); Kabeljau und Lachs auch gekocht", "Cod, salmon, pufferfish, or tropical fish (raw or bucketed); cod and salmon can also be cooked", "Baby-Nautilus", "Baby nautilus", "Nautilus müssen zuerst mit Kugelfischen gezähmt werden. Beim Füttern eines Fischeimers erhältst du den Wassereimer zurück.", "Nautiluses must first be tamed with pufferfish. Feeding a fish bucket returns an empty water bucket."),
  makeBreedableMob("villager", "Dorfbewohner", "Villager", "EntitySprite_villager.png", "Brot, Karotten, Kartoffeln oder Rote Bete", "Bread, carrots, potatoes, or beetroot", "Dorfbewohnerbaby", "Baby villager", "Beide Dorfbewohner benötigen ausreichend Nahrung (je 3 Brot oder 12 Karotten/Kartoffeln/Rote Bete) und ein freies gültiges Bett.", "Both villagers need enough food (3 bread or 12 carrots/potatoes/beetroot each) and a valid unclaimed bed."),
];

const BOOK_ENCHANTMENTS = getTradeableEnchantments(ITEMS);

export const VILLAGER_PROFESSIONS = RAW_VILLAGER_PROFESSIONS.map((profession) => {
  const tradeableItems = buildTradeableItems(profession, profession.trades, BOOK_ENCHANTMENTS);
  return {
    ...profession,
    tradeableItems,
    tasks: tradeableItems.map(({ id, name, english }) => ({ id, name, english })),
  };
});

export const ALL_ITEMS = [...ITEMS, ...COLLECTIBLES, ...MOBS, ...VILLAGER_PROFESSIONS];

export function getAdjustedRecipe(recipe, previousWorkCount = 0) {
  if (!Number.isInteger(previousWorkCount) || previousWorkCount < 0 || previousWorkCount > 5) {
    throw new RangeError("Previous anvil work must be an integer from 0 to 5.");
  }
  let priorWorkPenalty = 2 ** previousWorkCount - 1;
  let baselinePriorWorkPenalty = 0;
  let additionalLevels = 0;
  const sequence = recipe.sequence.map((step) => {
    let stepAdjustment = 0;
    for (let count = 0; count < (step.itemApplications ?? 0); count += 1) {
      stepAdjustment += priorWorkPenalty - baselinePriorWorkPenalty;
      priorWorkPenalty = priorWorkPenalty * 2 + 1;
      baselinePriorWorkPenalty = baselinePriorWorkPenalty * 2 + 1;
    }
    additionalLevels += stepAdjustment;
    return {
      ...step,
      adjustedCost: step.cost + stepAdjustment,
      additionalCost: stepAdjustment,
    };
  });
  return {
    ...recipe,
    sequence,
    baseLevels: recipe.levels,
    additionalLevels,
    levels: recipe.levels + additionalLevels,
  };
}

// Edition-specific anvil multipliers from the Minecraft Wiki's anvil mechanics table.
const ANVIL_ENCHANTMENT_COSTS = {
  "aqua-affinity": { level: 1, java: 4, bedrock: 2 },
  "bane-of-arthropods": { level: 5, java: 2, bedrock: 1 },
  "blast-protection": { level: 4, java: 4, bedrock: 2 },
  breach: { level: 4, java: 4, bedrock: 2 },
  channeling: { level: 1, java: 8, bedrock: 4 },
  density: { level: 5, java: 2, bedrock: 1 },
  "depth-strider": { level: 3, java: 4, bedrock: 2 },
  efficiency: { level: 5, java: 1, bedrock: 1 },
  "feather-falling": { level: 4, java: 2, bedrock: 1 },
  "fire-aspect": { level: 2, java: 4, bedrock: 2 },
  flame: { level: 1, java: 4, bedrock: 2 },
  "fire-protection": { level: 4, java: 2, bedrock: 1 },
  fortune: { level: 3, java: 4, bedrock: 2 },
  "frost-walker": { level: 2, java: 4, bedrock: 2 },
  impaling: { level: 5, java: 4, bedrock: 2 },
  infinity: { level: 1, java: 8, bedrock: 4 },
  knockback: { level: 2, java: 2, bedrock: 1 },
  looting: { level: 3, java: 4, bedrock: 2 },
  loyalty: { level: 3, java: 1, bedrock: 1 },
  "luck-of-the-sea": { level: 3, java: 4, bedrock: 2 },
  lure: { level: 3, java: 4, bedrock: 2 },
  mending: { level: 1, java: 4, bedrock: 2 },
  multishot: { level: 1, java: 4, bedrock: 2 },
  "projectile-protection": { level: 4, java: 2, bedrock: 1 },
  piercing: { level: 4, java: 1, bedrock: 1 },
  power: { level: 5, java: 1, bedrock: 1 },
  protection: { level: 4, java: 1, bedrock: 1 },
  punch: { level: 2, java: 4, bedrock: 2 },
  "quick-charge": { level: 3, java: 2, bedrock: 1 },
  respiration: { level: 3, java: 4, bedrock: 2 },
  riptide: { level: 3, java: 4, bedrock: 2 },
  sharpness: { level: 5, java: 1, bedrock: 1 },
  "silk-touch": { level: 1, java: 8, bedrock: 4 },
  smite: { level: 5, java: 2, bedrock: 1 },
  "soul-speed": { level: 3, java: 8, bedrock: 4 },
  "swift-sneak": { level: 3, java: 8, bedrock: 4 },
  "sweeping-edge": { level: 3, java: 4, bedrock: 2 },
  thorns: { level: 3, java: 8, bedrock: 4 },
  unbreaking: { level: 3, java: 2, bedrock: 1 },
  "wind-burst": { level: 3, java: 4, bedrock: 2 },
  lunge: { level: 3, java: 2, bedrock: 1 },
};

function priorWorkPenalty(priorUses) {
  return 2 ** priorUses - 1;
}

function compareAnvilPlans(candidate, current) {
  return !current
    || candidate.tooExpensiveCount < current.tooExpensiveCount
    || (candidate.tooExpensiveCount === current.tooExpensiveCount && candidate.totalLevels < current.totalLevels)
    || (candidate.tooExpensiveCount === current.tooExpensiveCount
      && candidate.totalLevels === current.totalLevels
      && candidate.steps.length < current.steps.length);
}

export function getCheapestAnvilPlan(enchantmentIds, {
  appliedIds = [],
  edition = "java",
  priorWorkCount = 0,
} = {}) {
  if (!Array.isArray(enchantmentIds) || !enchantmentIds.every((id) => typeof id === "string")) {
    throw new TypeError("Enchantment IDs must be an array of strings.");
  }
  if (!Array.isArray(appliedIds) || !appliedIds.every((id) => typeof id === "string")) {
    throw new TypeError("Applied enchantment IDs must be an array of strings.");
  }
  if (!["java", "bedrock"].includes(edition)) throw new TypeError("Edition must be java or bedrock.");
  if (!Number.isInteger(priorWorkCount) || priorWorkCount < 0 || priorWorkCount > 5) {
    throw new RangeError("Previous anvil work must be an integer from 0 to 5.");
  }

  const applied = new Set(appliedIds);
  const neededIds = [...new Set(enchantmentIds)].filter((id) => !applied.has(id));
  const unknownIds = neededIds.filter((id) => !ANVIL_ENCHANTMENT_COSTS[id]);
  if (unknownIds.length) throw new RangeError(`Unknown anvil enchantment cost: ${unknownIds.join(", ")}.`);
  if (neededIds.length > 10) throw new RangeError("An anvil plan cannot contain more than 10 missing enchantments.");
  if (!neededIds.length) return { neededIds, steps: [], totalLevels: 0, tooExpensiveCount: 0 };

  const fullMask = (1 << neededIds.length) - 1;
  const idsForMask = (mask) => neededIds.filter((_, index) => mask & (1 << index));
  // Enchanted books contribute half their multiplier, rounded up, per enchantment level.
  const enchantmentBookCost = (mask) => idsForMask(mask).reduce((total, id) => {
    const multiplier = ANVIL_ENCHANTMENT_COSTS[id][edition];
    return total + Math.max(1, Math.ceil(multiplier / 2))
      * ANVIL_ENCHANTMENT_COSTS[id].level;
  }, 0);

  const bookPlans = new Map();
  for (let mask = 1; mask <= fullMask; mask += 1) {
    const plans = new Map();
    if ((mask & (mask - 1)) === 0) {
      plans.set(0, { uses: 0, totalLevels: 0, tooExpensiveCount: 0, steps: [] });
    } else {
      for (let leftMask = (mask - 1) & mask; leftMask; leftMask = (leftMask - 1) & mask) {
        const rightMask = mask ^ leftMask;
        if (!rightMask || leftMask > rightMask) continue;
        for (const [targetMask, sacrificeMask] of [[leftMask, rightMask], [rightMask, leftMask]]) {
          for (const target of bookPlans.get(targetMask).values()) {
            for (const sacrifice of bookPlans.get(sacrificeMask).values()) {
              const cost = priorWorkPenalty(target.uses) + priorWorkPenalty(sacrifice.uses)
                + enchantmentBookCost(sacrificeMask);
              const uses = Math.max(target.uses, sacrifice.uses) + 1;
              const candidate = {
                uses,
                totalLevels: target.totalLevels + sacrifice.totalLevels + cost,
                tooExpensiveCount: target.tooExpensiveCount + sacrifice.tooExpensiveCount + Number(cost >= 40),
                steps: [
                  ...target.steps,
                  ...sacrifice.steps,
                  { type: "combine-books", targetIds: idsForMask(targetMask), sacrificeIds: idsForMask(sacrificeMask), cost },
                ],
              };
              if (compareAnvilPlans(candidate, plans.get(uses))) plans.set(uses, candidate);
            }
          }
        }
      }
    }
    bookPlans.set(mask, plans);
  }

  const itemPlans = new Map();
  function planItemApplications(completedMask, itemUses) {
    if (completedMask === fullMask) return { totalLevels: 0, tooExpensiveCount: 0, steps: [] };
    const key = `${completedMask}:${itemUses}`;
    if (itemPlans.has(key)) return itemPlans.get(key);
    let best = null;
    const remainingMask = fullMask ^ completedMask;
    for (let batchMask = remainingMask; batchMask; batchMask = (batchMask - 1) & remainingMask) {
      const afterBatch = completedMask | batchMask;
      for (const book of bookPlans.get(batchMask).values()) {
        const cost = priorWorkPenalty(itemUses) + priorWorkPenalty(book.uses) + enchantmentBookCost(batchMask);
        const following = planItemApplications(afterBatch, itemUses + 1);
        const candidate = {
          totalLevels: book.totalLevels + cost + following.totalLevels,
          tooExpensiveCount: book.tooExpensiveCount + Number(cost >= 40) + following.tooExpensiveCount,
          steps: [
            ...book.steps,
            { type: "apply-book", enchantmentIds: idsForMask(batchMask), itemPriorUses: itemUses, cost },
            ...following.steps,
          ],
        };
        if (compareAnvilPlans(candidate, best)) best = candidate;
      }
    }
    itemPlans.set(key, best);
    return best;
  }

  const plan = planItemApplications(0, priorWorkCount);
  return { neededIds, steps: plan.steps, totalLevels: plan.totalLevels, tooExpensiveCount: plan.tooExpensiveCount };
}

export function sanitizeCustomItems(value) {
  if (!Array.isArray(value)) throw new TypeError("Custom items must be an array.");
  const ids = new Set();
  const copyNumbers = new Set();
  return value.map((entry) => {
    if (!entry || typeof entry !== "object" || Array.isArray(entry)) {
      throw new TypeError("Each custom item must be an object.");
    }
    const source = ITEMS.find((item) => item.id === entry.sourceId);
    if (!source || !/^custom-item-\d+$/.test(entry.id) || !Number.isInteger(entry.copyNumber) || entry.copyNumber < 1) {
      throw new TypeError("A custom item has invalid identity data.");
    }
    const customName = entry.customName ?? "";
    if (typeof customName !== "string" || customName.length > 60) {
      throw new TypeError("A custom item name must be 60 characters or fewer.");
    }
    const copyKey = `${entry.sourceId}:${entry.copyNumber}`;
    if (ids.has(entry.id) || copyNumbers.has(copyKey) || ALL_ITEMS.some((item) => item.id === entry.id)) {
      throw new TypeError("Custom item identifiers must be unique.");
    }
    ids.add(entry.id);
    copyNumbers.add(copyKey);
    return { id: entry.id, sourceId: entry.sourceId, copyNumber: entry.copyNumber, customName: customName.trim() };
  });
}

export function sanitizeItemNames(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    throw new TypeError("Item names must be an object.");
  }
  const validIds = new Set(ITEMS.map((item) => item.id));
  return Object.fromEntries(Object.entries(value).flatMap(([id, name]) => {
    if (!validIds.has(id)) return [];
    if (typeof name !== "string" || name.length > 60) {
      throw new TypeError("Item names must be strings of 60 characters or fewer.");
    }
    const trimmed = name.trim();
    return trimmed ? [[id, trimmed]] : [];
  }));
}

function isValidNoteDate(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const timestamp = Date.parse(`${value}T00:00:00Z`);
  return Number.isFinite(timestamp) && new Date(timestamp).toISOString().slice(0, 10) === value;
}

export function sanitizeNotes(value) {
  if (!Array.isArray(value) || value.length > 500) {
    throw new TypeError("Notes must be an array containing no more than 500 entries.");
  }
  const ids = new Set();
  return value.map((entry) => {
    if (!entry || typeof entry !== "object" || Array.isArray(entry)
      || !/^note-\d+$/.test(entry.id) || ids.has(entry.id)
      || typeof entry.name !== "string" || !entry.name.trim() || entry.name.length > 80
      || typeof entry.description !== "string" || entry.description.length > 2000
      || !isValidNoteDate(entry.createdDate)
      || (entry.completedDate !== null && entry.completedDate !== undefined && !isValidNoteDate(entry.completedDate))
      || typeof entry.hidden !== "boolean" || !Array.isArray(entry.checklist) || entry.checklist.length > 100) {
      throw new TypeError("A note contains invalid or unsupported data.");
    }
    ids.add(entry.id);
    const checklist = entry.checklist.map((task) => {
      if (!task || typeof task !== "object" || Array.isArray(task)
        || typeof task.text !== "string" || !task.text.trim() || task.text.length > 200
        || typeof task.done !== "boolean") {
        throw new TypeError("A note checklist contains invalid task data.");
      }
      return { text: task.text.trim(), done: task.done };
    });
    return {
      id: entry.id,
      name: entry.name.trim(),
      createdDate: entry.createdDate,
      description: entry.description.trim(),
      completedDate: entry.completedDate || null,
      hidden: entry.hidden,
      checklist,
    };
  });
}

export function sanitizeChecklistLayout(layout, customItems = []) {
  if (!layout || typeof layout !== "object" || Array.isArray(layout)) {
    throw new TypeError("Checklist layout must be an object.");
  }
  const validIds = new Set([
    ...ALL_ITEMS.map((item) => item.id),
    ...sanitizeCustomItems(customItems).map((item) => item.id),
  ]);
  const normalizeIds = (ids) => {
    if (!Array.isArray(ids)) return [];
    return [...new Set(ids.filter((id) => typeof id === "string" && validIds.has(id)))];
  };
  return {
    hidden: normalizeIds(layout.hidden),
    order: normalizeIds(layout.order),
  };
}

export function sanitizeChecklistState(progress, customItems = []) {
  if (!progress || typeof progress !== "object" || Array.isArray(progress)) {
    throw new TypeError("Checklist progress must be an object.");
  }
  const validCustomItems = sanitizeCustomItems(customItems);
  const items = [
    ...ALL_ITEMS,
    ...validCustomItems.map((entry) => ({
      ...ITEMS.find((item) => item.id === entry.sourceId),
      id: entry.id,
      baseItemId: entry.sourceId,
    })),
  ];
  return Object.fromEntries(items.flatMap((item) => {
    const saved = progress[item.id];
    if (!saved || typeof saved !== "object" || Array.isArray(saved)) return [];
    const savedTasks = saved.tasks && typeof saved.tasks === "object" && !Array.isArray(saved.tasks) ? saved.tasks : {};
    const savedChoices = saved.choices && typeof saved.choices === "object" && !Array.isArray(saved.choices) ? saved.choices : {};
    const allowedTasks = new Set([
      ...item.tasks.map((task) => task.id),
      ...(MATERIALS[item.baseItemId ?? item.id] ?? []).map((material) => `material-${material.id}`),
      ...(item.netheriteUpgrade ? ["netherite-upgrade"] : []),
    ]);
    const tasks = Object.fromEntries(Object.entries(savedTasks).filter(([id, checked]) => allowedTasks.has(id) && checked === true));
    const choices = Object.fromEntries((item.choices ?? []).flatMap((choice) => {
      const selected = savedChoices[choice.id];
      return choice.options.some((option) => option.id === selected) ? [[choice.id, selected]] : [];
    }));
    return Object.keys(tasks).length || Object.keys(choices).length ? [[item.id, { tasks, choices }]] : [];
  }));
}

export const SUPPORTED_VERSIONS = ["1.21.11", "1.21.9", "1.21", "1.20", "1.19", "1.16"];

export const VERSION_PROFILES = {
  java: [
    { version: "1.21.11", label: "1.21.11" },
    { version: "1.21.9", label: "1.21.9" },
    { version: "1.21", label: "1.21" },
    { version: "1.20", label: "1.20" },
    { version: "1.19", label: "1.19" },
    { version: "1.16", label: "1.16" },
  ],
  bedrock: [
    { version: "1.21.11", label: "1.21.130" },
    { version: "1.21.9", label: "1.21.111" },
    { version: "1.21", label: "1.21.0" },
    { version: "1.20", label: "1.20.0" },
    { version: "1.19", label: "1.19.0" },
    { version: "1.16", label: "1.16.0" },
  ],
};

export const ITEM_MIN_VERSIONS = {
  mace: "1.21",
  spear: "1.21.11",
};

export const TASK_MIN_VERSIONS = {
  "soul-speed": "1.16",
  "swift-sneak": "1.19",
  "wind-burst": "1.21",
  density: "1.21",
  breach: "1.21",
  lunge: "1.21.11",
};

export const COLLECTIBLE_MIN_VERSIONS = {
  "template-netherite-upgrade": "1.16",
  "template-sentry": "1.20",
  "template-vex": "1.20",
  "template-wild": "1.20",
  "template-coast": "1.20",
  "template-dune": "1.20",
  "template-wayfinder": "1.20",
  "template-raiser": "1.20",
  "template-shaper": "1.20",
  "template-host": "1.20",
  "template-ward": "1.20",
  "template-silence": "1.20",
  "template-tide": "1.20",
  "template-snout": "1.20",
  "template-rib": "1.20",
  "template-eye": "1.20",
  "template-spire": "1.20",
  "template-flow": "1.21",
  "template-bolt": "1.21",
  "disc-otherside": "1.18",
  "disc-5": "1.19",
  "disc-relic": "1.20",
  "disc-precipice": "1.21",
  "disc-creator": "1.21.9",
  "disc-creator-music-box": "1.21.9",
  "disc-tears": "1.21.11",
  "disc-lava-chicken": "1.21.11",
  "disc-bounce": "1.21.11",
  "goat-horn-ponder": "1.19",
  "goat-horn-sing": "1.19",
  "goat-horn-seek": "1.19",
  "goat-horn-feel": "1.19",
  "goat-horn-admire": "1.19",
  "goat-horn-call": "1.19",
  "goat-horn-yearn": "1.19",
  "goat-horn-dream": "1.19",
  "sherd-angler": "1.20",
  "sherd-archer": "1.20",
  "sherd-arms-up": "1.20",
  "sherd-blade": "1.20",
  "sherd-brewer": "1.20",
  "sherd-burn": "1.20",
  "sherd-danger": "1.20",
  "sherd-explorer": "1.20",
  "sherd-flow": "1.21",
  "sherd-friend": "1.20",
  "sherd-guster": "1.21",
  "sherd-heart": "1.20",
  "sherd-heartbreak": "1.20",
  "sherd-howl": "1.20",
  "sherd-miner": "1.20",
  "sherd-mourner": "1.20",
  "sherd-plenty": "1.20",
  "sherd-prize": "1.20",
  "sherd-scrape": "1.21",
  "sherd-sheaf": "1.20",
  "sherd-shelter": "1.20",
  "sherd-skull": "1.20",
  "sherd-snort": "1.20",
  "banner-pattern-field-masoned": "1.16",
  "banner-pattern-bordure-indented": "1.16",
  "banner-pattern-flower-charge": "1.16",
  "banner-pattern-creeper-charge": "1.16",
  "banner-pattern-skull-charge": "1.16",
  "banner-pattern-thing": "1.16",
  "banner-pattern-globe": "1.16.100",
  "banner-pattern-snout": "1.16",
  "banner-pattern-flow": "1.21",
  "banner-pattern-guster": "1.21",
};

export const MATERIALS = {
  helmet: [
    { id: "diamonds", group: "crafting", name: "Diamanten × 5", english: "Diamonds × 5" },
    { id: "netherite-ingot", group: "smithing", name: "Netheritbarren × 1", english: "Netherite ingot × 1" },
    { id: "upgrade-template", group: "smithing", name: "Netherit-Aufwertungsvorlage × 1", english: "Netherite Upgrade template × 1" },
  ],
  chestplate: [
    { id: "diamonds", group: "crafting", name: "Diamanten × 8", english: "Diamonds × 8" },
    { id: "netherite-ingot", group: "smithing", name: "Netheritbarren × 1", english: "Netherite ingot × 1" },
    { id: "upgrade-template", group: "smithing", name: "Netherit-Aufwertungsvorlage × 1", english: "Netherite Upgrade template × 1" },
  ],
  leggings: [
    { id: "diamonds", group: "crafting", name: "Diamanten × 7", english: "Diamonds × 7" },
    { id: "netherite-ingot", group: "smithing", name: "Netheritbarren × 1", english: "Netherite ingot × 1" },
    { id: "upgrade-template", group: "smithing", name: "Netherit-Aufwertungsvorlage × 1", english: "Netherite Upgrade template × 1" },
  ],
  boots: [
    { id: "diamonds", group: "crafting", name: "Diamanten × 4", english: "Diamonds × 4" },
    { id: "netherite-ingot", group: "smithing", name: "Netheritbarren × 1", english: "Netherite ingot × 1" },
    { id: "upgrade-template", group: "smithing", name: "Netherit-Aufwertungsvorlage × 1", english: "Netherite Upgrade template × 1" },
  ],
  sword: [
    { id: "diamonds", group: "crafting", name: "Diamanten × 2", english: "Diamonds × 2" },
    { id: "sticks", group: "crafting", name: "Stöcke × 1", english: "Sticks × 1" },
    { id: "netherite-ingot", group: "smithing", name: "Netheritbarren × 1", english: "Netherite ingot × 1" },
    { id: "upgrade-template", group: "smithing", name: "Netherit-Aufwertungsvorlage × 1", english: "Netherite Upgrade template × 1" },
  ],
  spear: [
    { id: "diamonds", group: "crafting", name: "Diamant × 1", english: "Diamond × 1" },
    { id: "sticks", group: "crafting", name: "Stöcke × 2", english: "Sticks × 2" },
    { id: "netherite-ingot", group: "smithing", name: "Netheritbarren × 1", english: "Netherite ingot × 1" },
    { id: "upgrade-template", group: "smithing", name: "Netherit-Aufwertungsvorlage × 1", english: "Netherite Upgrade template × 1" },
  ],
  axe: [
    { id: "diamonds", group: "crafting", name: "Diamanten × 3", english: "Diamonds × 3" },
    { id: "sticks", group: "crafting", name: "Stöcke × 2", english: "Sticks × 2" },
    { id: "netherite-ingot", group: "smithing", name: "Netheritbarren × 1", english: "Netherite ingot × 1" },
    { id: "upgrade-template", group: "smithing", name: "Netherit-Aufwertungsvorlage × 1", english: "Netherite Upgrade template × 1" },
  ],
  mace: [
    { id: "breeze-rod", group: "crafting", name: "Breeze-Rute × 1", english: "Breeze rod × 1" },
    { id: "heavy-core", group: "crafting", name: "Schwerer Kern × 1", english: "Heavy core × 1" },
  ],
  bow: [
    { id: "sticks", group: "crafting", name: "Stöcke × 3", english: "Sticks × 3" },
    { id: "string", group: "crafting", name: "Fäden × 3", english: "String × 3" },
  ],
  crossbow: [
    { id: "sticks", group: "crafting", name: "Stöcke × 3", english: "Sticks × 3" },
    { id: "string", group: "crafting", name: "Fäden × 2", english: "String × 2" },
    { id: "iron-ingot", group: "crafting", name: "Eisenbarren × 1", english: "Iron ingot × 1" },
    { id: "tripwire-hook", group: "crafting", name: "Haken × 1", english: "Tripwire hook × 1" },
  ],
  pickaxe: [
    { id: "diamonds", group: "crafting", name: "Diamanten × 3", english: "Diamonds × 3" },
    { id: "sticks", group: "crafting", name: "Stöcke × 2", english: "Sticks × 2" },
    { id: "netherite-ingot", group: "smithing", name: "Netheritbarren × 1", english: "Netherite ingot × 1" },
    { id: "upgrade-template", group: "smithing", name: "Netherit-Aufwertungsvorlage × 1", english: "Netherite Upgrade template × 1" },
  ],
  shovel: [
    { id: "diamonds", group: "crafting", name: "Diamant × 1", english: "Diamond × 1" },
    { id: "sticks", group: "crafting", name: "Stöcke × 2", english: "Sticks × 2" },
    { id: "netherite-ingot", group: "smithing", name: "Netheritbarren × 1", english: "Netherite ingot × 1" },
    { id: "upgrade-template", group: "smithing", name: "Netherit-Aufwertungsvorlage × 1", english: "Netherite Upgrade template × 1" },
  ],
  hoe: [
    { id: "diamonds", group: "crafting", name: "Diamanten × 2", english: "Diamonds × 2" },
    { id: "sticks", group: "crafting", name: "Stöcke × 2", english: "Sticks × 2" },
    { id: "netherite-ingot", group: "smithing", name: "Netheritbarren × 1", english: "Netherite ingot × 1" },
    { id: "upgrade-template", group: "smithing", name: "Netherit-Aufwertungsvorlage × 1", english: "Netherite Upgrade template × 1" },
  ],
  "fishing-rod": [
    { id: "sticks", group: "crafting", name: "Stöcke × 3", english: "Sticks × 3" },
    { id: "string", group: "crafting", name: "Fäden × 2", english: "String × 2" },
  ],
  shears: [
    { id: "iron-ingots", group: "crafting", name: "Eisenbarren × 2", english: "Iron ingots × 2" },
  ],
  "flint-and-steel": [
    { id: "iron-ingot", group: "crafting", name: "Eisenbarren × 1", english: "Iron ingot × 1" },
    { id: "flint", group: "crafting", name: "Feuerstein × 1", english: "Flint × 1" },
  ],
  shield: [
    { id: "planks", group: "crafting", name: "Bretter × 6", english: "Planks × 6" },
    { id: "iron-ingot", group: "crafting", name: "Eisenbarren × 1", english: "Iron ingot × 1" },
  ],
  "carrot-on-a-stick": [
    { id: "fishing-rod", group: "crafting", name: "Angel × 1", english: "Fishing rod × 1" },
    { id: "carrot", group: "crafting", name: "Karotte × 1", english: "Carrot × 1" },
  ],
  "warped-fungus-on-a-stick": [
    { id: "fishing-rod", group: "crafting", name: "Angel × 1", english: "Fishing rod × 1" },
    { id: "warped-fungus", group: "crafting", name: "Wirrpilz × 1", english: "Warped fungus × 1" },
  ],
  brush: [
    { id: "feather", group: "crafting", name: "Feder × 1", english: "Feather × 1" },
    { id: "copper-ingot", group: "crafting", name: "Kupferbarren × 1", english: "Copper ingot × 1" },
    { id: "stick", group: "crafting", name: "Stock × 1", english: "Stick × 1" },
  ],
};

export const RECIPES = [
  {
    itemId: "helmet",
    item: "Helm",
    levels: 27,
    sequence: [
      { description: "(Helm + Atmung III)", descriptionEn: "(Helmet + Respiration III)", cost: 6, itemApplications: 1 },
      { description: "(Schutz IV + Wasseraffinität)", descriptionEn: "(Protection IV + Aqua Affinity)", cost: 2 },
      { description: "Beide Ergebnisse kombinieren", descriptionEn: "Combine both results", cost: 8, itemApplications: 1 },
      { description: "(Haltbarkeit III + Reparatur)", descriptionEn: "(Unbreaking III + Mending)", cost: 2 },
      { description: "Auf den Helm anwenden", descriptionEn: "Apply to the helmet", cost: 9, itemApplications: 1 },
    ],
    note: "Ohne Dornen III. Mit Dornen III steigt das Optimum laut Guide auf 45 Level.",
    noteEn: "Without Thorns III. The guide's optimal order with Thorns III costs 45 levels.",
  },
  {
    itemId: "chestplate",
    item: "Brustplatte",
    levels: 13,
    sequence: [
      { description: "(Brustplatte + Schutz IV)", descriptionEn: "(Chestplate + Protection IV)", cost: 4, itemApplications: 1 },
      { description: "(Haltbarkeit III + Reparatur)", descriptionEn: "(Unbreaking III + Mending)", cost: 2 },
      { description: "Beide Ergebnisse kombinieren", descriptionEn: "Combine both results", cost: 7, itemApplications: 1 },
    ],
  },
  {
    itemId: "leggings",
    item: "Beinschutz",
    levels: 28,
    sequence: [
      { description: "(Beinschutz + Schleichen III)", descriptionEn: "(Leggings + Swift Sneak III)", cost: 12, itemApplications: 1 },
      { description: "(Haltbarkeit III + Reparatur)", descriptionEn: "(Unbreaking III + Mending)", cost: 2 },
      { description: "Beide Ergebnisse kombinieren", descriptionEn: "Combine both results", cost: 7, itemApplications: 1 },
      { description: "Schutz IV hinzufügen", descriptionEn: "Add Protection IV", cost: 7, itemApplications: 1 },
    ],
    note: "Ohne Dornen III.",
    noteEn: "Without Thorns III.",
  },
  {
    itemId: "boots",
    item: "Stiefel",
    levels: 30,
    sequence: [
      { description: "(Stiefel + Wasserläufer III)", descriptionEn: "(Boots + Depth Strider III)", cost: 6, itemApplications: 1 },
      { description: "(Schutz IV + Haltbarkeit III)", descriptionEn: "(Protection IV + Unbreaking III)", cost: 3 },
      { description: "Beide Ergebnisse kombinieren", descriptionEn: "Combine both results", cost: 9, itemApplications: 1 },
      { description: "(Federfall IV + Reparatur)", descriptionEn: "(Feather Falling IV + Mending)", cost: 2 },
      { description: "Auf die Stiefel anwenden", descriptionEn: "Apply to the boots", cost: 10, itemApplications: 1 },
    ],
    note: "Ohne Dornen III und Seelenläufer III.",
    noteEn: "Without Thorns III or Soul Speed III.",
  },
  {
    itemId: "sword",
    item: "Schwert",
    editions: ["java"],
    levels: 49,
    sequence: [
      { description: "(Schwert + Plünderung III)", descriptionEn: "(Sword + Looting III)", cost: 6, itemApplications: 1 },
      { description: "(Schwungkraft III + Haltbarkeit III)", descriptionEn: "(Sweeping Edge III + Unbreaking III)", cost: 3 },
      { description: "Bücher-Ergebnis anwenden", descriptionEn: "Apply combined book", cost: 11, itemApplications: 1 },
      { description: "(Schärfe V + Rückstoß II)", descriptionEn: "(Sharpness V + Knockback II)", cost: 2 },
      { description: "Bücher-Ergebnis anwenden", descriptionEn: "Apply combined book", cost: 11, itemApplications: 1 },
      { description: "(Verbrennung II + Reparatur)", descriptionEn: "(Fire Aspect II + Mending)", cost: 2 },
      { description: "Bücher-Ergebnis anwenden", descriptionEn: "Apply combined book", cost: 14, itemApplications: 1 },
    ],
    note: "Beispiel mit optionalem Rückstoß II und Verbrennung II.",
    noteEn: "Example with optional Knockback II and Fire Aspect II.",
  },
  {
    itemId: "bow",
    item: "Bogen",
    levels: 29,
    sequence: [
      { description: "(Bogen + Stärke V)", descriptionEn: "(Bow + Power V)", cost: 5, itemApplications: 1 },
      { description: "(Unendlichkeit + Haltbarkeit III)", descriptionEn: "(Infinity + Unbreaking III)", cost: 3 },
      { description: "Beide Ergebnisse kombinieren", descriptionEn: "Combine both results", cost: 9, itemApplications: 1 },
      { description: "(Schlag II + Flamme)", descriptionEn: "(Punch II + Flame)", cost: 2 },
      { description: "Auf den Bogen anwenden", descriptionEn: "Apply to the bow", cost: 10, itemApplications: 1 },
    ],
    note: "Dieses Beispiel nutzt Unendlichkeit statt Reparatur.",
    noteEn: "This example uses Infinity instead of Mending.",
  },
  {
    itemId: "elytra",
    item: "Elytren",
    levels: 6,
    sequence: [
      { description: "(Elytren + Haltbarkeit III)", descriptionEn: "(Elytra + Unbreaking III)", cost: 3, itemApplications: 1 },
      { description: "Reparatur hinzufügen", descriptionEn: "Add Mending", cost: 3, itemApplications: 1 },
    ],
  },
];

export const CATEGORIES = {
  armor: "Rüstung",
  weapons: "Waffen",
  tools: "Werkzeuge",
  collectibles: "Sammlerstücke",
};

export const CATEGORIES_EN = {
  armor: "Armor",
  weapons: "Weapons",
  tools: "Tools",
  collectibles: "Collectibles",
};

export function getTaskTotal(items = ALL_ITEMS) {
  return items.reduce((total, item) => (
    total + item.tasks.length + (item.choices?.length ?? 0) + Number(Boolean(item.netheriteUpgrade))
  ), 0);
}

export function getCompletedTotal(state, items = ALL_ITEMS) {
  return items.reduce((total, item) => {
    const saved = state[item.id] ?? {};
    const checked = item.tasks.filter((task) => saved.tasks?.[task.id]).length;
    const chosen = item.choices?.filter((choice) => Boolean(saved.choices?.[choice.id])).length ?? 0;
    const netheriteUpgrade = item.netheriteUpgrade && saved.tasks?.["netherite-upgrade"] ? 1 : 0;
    return total + checked + chosen + netheriteUpgrade;
  }, 0);
}

export function resetItemState(state, itemId) {
  const updatedState = { ...state };
  delete updatedState[itemId];
  return updatedState;
}
