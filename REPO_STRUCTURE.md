# Repository Structure
*Wrath of the Righteous — PF1e → PF2e Conversion*
*FoundryVTT v13 · PF2e system v7.11.1*

---

## Two-Repo Layout

| Repo | GitHub URL | Purpose |
|---|---|---|
| `wotr-mythic-ruleset` | `github.com/PaulOverbite/wotr-PF2E-Conversion` (repo 1) | Shared mythic rules module; install prerequisite for all books |
| `wotr-books` | `github.com/PaulOverbite/wotr-PF2E-Conversion` (repo 2) | All 6 book modules + `wotr-complete` master merge |

The two repos are independent. `wotr-mythic-ruleset` is a dependency of every book module, declared in each `module.json` under `relationships.requires`.

---

## Repo 1: `wotr-mythic-ruleset`

```
wotr-mythic-ruleset/
├── module.json                   ← Foundry module manifest
├── README.md
├── CONTRIBUTING.md
├── init-repo.sh                  ← One-time git setup script
├── .gitignore
│
├── scripts/
│   └── init.js                   ← Bootstrap script (runs on Foundry ready hook)
│
├── styles/                       ← CSS (if needed)
├── lang/
│   └── en.json                   ← Localization strings
├── artwork/                      ← Module-specific art assets
│
└── packs/                        ← Source JSON for compendium packs
    ├── feats/                    ← 29 mythic feats (all 7 Callings)
    │   └── *.json
    ├── items/                    ← 7 Calling effect items
    │   └── *.json
    ├── journals/                 ← Trial catalog, mythic reference, GM notes
    │   └── *.json
    └── macros/                   ← Session Start, MP Tracker, Grant Calling, Tier Advancement
        └── *.json
```

### Branch Strategy

```
main          ← stable releases only
  └── dev     ← integration
        ├── feature/mythic-campaign-traits
        ├── feature/mythic-righteous-medals
        └── ...

release       ← orphan branch; built LevelDB packs only (never merged to main/dev)
```

---

## Repo 2: `wotr-books`

```
wotr-books/
├── README.md
├── CONTRIBUTING.md
├── init-repo.sh                  ← One-time git setup script
├── .gitignore
│
├── design/                       ← Shared cross-campaign design docs
│   ├── README.md
│   ├── CC-1_WotR_Callings.md
│   ├── CC-1b_WotR_Mythic_Trials_and_Deeds.md
│   ├── CC-1c_Mythic_Abilities_Reference.md
│   ├── CC-2_Campaign_Traits.md
│   └── CC-3_Righteous_Medals.md
│
├── wotr-book1-worldwound-incursion/
├── wotr-book2-sword-of-valor/
├── wotr-book3-demons-heresy/
├── wotr-book4-midnight-isles/
├── wotr-book5-herald-ivory-labyrinth/
├── wotr-book6-city-of-locusts/
└── wotr-complete/                ← Master merge of all 6 books
```

### Per-Book Module Structure (identical for all 6 books)

```
wotr-bookN-<name>/
├── module.json                   ← Foundry module manifest (declares wotr-mythic-ruleset dependency)
├── design/
│   └── README.md                 ← Book-specific conversion notes
│
├── scripts/
│   └── init.js                   ← Bootstrap script
│
├── styles/                       ← CSS
├── lang/
│   └── en.json
├── artwork/                      ← Map art, token art, handout images
│
└── packs/                        ← Source JSON for compendium packs
    ├── actors/                   ← NPCs, monsters
    ├── items/                    ← Weapons, armor, magic items
    ├── journals/                 ← Read-aloud text, GM notes, handouts, lore
    ├── macros/                   ← Automation, book-specific mechanics
    ├── scenes/                   ← Maps with walls, lighting, tokens
    ├── rolltables/               ← Random encounter tables, loot tables
    └── playlists/                ← Music and ambient audio
```

### Module IDs and Naming

| Module ID | Book |
|---|---|
| `wotr-mythic-ruleset` | Shared mythic rules (Repo 1) |
| `wotr-book1-worldwound-incursion` | #1 — The Worldwound Incursion |
| `wotr-book2-sword-of-valor` | #2 — Sword of Valor |
| `wotr-book3-demons-heresy` | #3 — Demon's Heresy |
| `wotr-book4-midnight-isles` | #4 — The Midnight Isles |
| `wotr-book5-herald-ivory-labyrinth` | #5 — Herald of the Ivory Labyrinth |
| `wotr-book6-city-of-locusts` | #6 — City of Locusts |
| `wotr-complete` | Master merge (all 6 books) |

### Branch Strategy

```
main          ← stable, tested releases (a book merges here when fully playtest-ready)
  └── dev     ← integration (all feature branches merge here first)
        ├── feature/book1-actors
        ├── feature/book1-journals
        ├── feature/book1-devotion-points
        ├── feature/book2-army-rules
        ├── feature/book2-siege-tracker
        ├── feature/book3-hex-crawl
        ├── feature/book4-notoriety
        ├── feature/shared-campaign-traits    ← CC-2
        ├── feature/shared-righteous-medals   ← CC-3
        └── ...

release       ← orphan branch; built LevelDB packs for all books (never merged back)
```

**Rules:**
- Never commit directly to `main`
- Feature branches always cut from `dev`: `git checkout -b feature/book1-actors dev`
- PRs target `dev`; `main` is promoted from `dev` only when a book is complete
- `release` branch is updated by the fvtt pack workflow only

---

## Compendium Pack Workflow

### Source JSON (tracked in main/dev)
Unpack LevelDB → edit JSON → commit source JSON. The `packs/*/` directories hold human-readable JSON that git can diff.

```bash
fvtt package unpack --type Module --id wotr-book1-worldwound-incursion \
  --compendium wotr-b1-actors \
  --outputDirectory wotr-book1-worldwound-incursion/packs/actors/
```

### Built LevelDB (release branch only)
Pack JSON → LevelDB → commit to `release` branch only.

```bash
fvtt package pack --type Module --id wotr-book1-worldwound-incursion \
  --compendium wotr-b1-actors \
  --inputDirectory wotr-book1-worldwound-incursion/packs/actors/

git checkout release
# copy built packs over
git add wotr-book1-worldwound-incursion/packs/actors/
git commit -m "book1: pack actors v0.2.0"
git push origin release
```

### .gitignore
LevelDB binary files (`.ldb`, `.log`, `LOCK`, `CURRENT`, `MANIFEST-*`, `.sst`) are ignored on `main` and `dev`. They are only committed on the `release` branch.

---

## GitHub Releases

Tag stable releases on `main`:
```bash
git tag -a v1.0.0-book1 -m "Book 1 complete — The Worldwound Incursion"
git push origin v1.0.0-book1
```

Attach the corresponding `release` branch build as a zip artifact to the GitHub Release. Foundry module installers fetch from the `download` URL in `module.json`.

---

*Last updated: 2026-03-15*
