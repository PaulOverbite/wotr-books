/**
 * wotr-book6-city-of-locusts | scripts/init.js
 * Bootstrap script: creates compendium documents on first load.
 * Re-run: localStorage.removeItem("wotr-book6-city-of-locusts.bootstrapped")
 */

const MODULE_ID = "wotr-book6-city-of-locusts";
const FLAG_KEY = `${MODULE_ID}.bootstrapped`;

Hooks.once("ready", async () => {
  if (localStorage.getItem(FLAG_KEY)) return;
  if (!game.user.isGM) return;

  ui.notifications.info(`${MODULE_ID} | Bootstrapping compendium data…`);

  // ── Actors (NPCs / Monsters) ───────────────────────────────────────────────
  const actors = [];   // TODO: populate from conversion work

  // ── Items ─────────────────────────────────────────────────────────────────
  const items = [];

  // ── Macros (Devotion Points, Ascension Event) ──────────────────────────────
  const macros = [];

  // ── Roll Tables ───────────────────────────────────────────────────────────
  const rolltables = [];

  const packMap = {
    "wotr-b6-actors":     { cls: Actor,     docs: actors },
    "wotr-b6-items":      { cls: Item,      docs: items },
    "wotr-b6-macros":     { cls: Macro,     docs: macros },
    "wotr-b6-rolltables": { cls: RollTable, docs: rolltables },
  };

  for (const [packName, { cls, docs }] of Object.entries(packMap)) {
    if (!docs.length) continue;
    const pack = game.packs.get(`${MODULE_ID}.${packName}`);
    if (!pack) { console.warn(`${MODULE_ID} | Pack not found: ${packName}`); continue; }
    const existing = await pack.getDocuments();
    if (existing.length > 0) continue;
    await cls.createDocuments(docs, { pack: pack.collection, keepId: true });
    console.log(`${MODULE_ID} | Bootstrapped ${docs.length} docs into ${packName}`);
  }

  localStorage.setItem(FLAG_KEY, "1");
  ui.notifications.info(`${MODULE_ID} | Bootstrap complete.`);
});
