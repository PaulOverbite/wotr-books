# wotr-books

**Wrath of the Righteous — PF1e → PF2e Conversion (All Six Books)**
*FoundryVTT v13 · PF2e system v7.11.1*

This repository contains all six book modules for the Wrath of the Righteous Adventure Path conversion, plus the `wotr-complete` master merge module.

> **Prerequisite:** Install [`wotr-mythic-ruleset`](https://github.com/PaulOverbite/wotr-PF2E-Conversion/tree/main/wotr-mythic-ruleset) before any book module.

## Modules

| Folder | Module ID | Book |
|---|---|---|
| `wotr-book1-worldwound-incursion/` | `wotr-book1-worldwound-incursion` | #1 — The Worldwound Incursion |
| `wotr-book2-sword-of-valor/` | `wotr-book2-sword-of-valor` | #2 — Sword of Valor |
| `wotr-book3-demons-heresy/` | `wotr-book3-demons-heresy` | #3 — Demon's Heresy |
| `wotr-book4-midnight-isles/` | `wotr-book4-midnight-isles` | #4 — The Midnight Isles |
| `wotr-book5-herald-ivory-labyrinth/` | `wotr-book5-herald-ivory-labyrinth` | #5 — Herald of the Ivory Labyrinth |
| `wotr-book6-city-of-locusts/` | `wotr-book6-city-of-locusts` | #6 — City of Locusts |
| `wotr-complete/` | `wotr-complete` | Master merge (all books) |

## design/

Shared conversion design documents live in `design/`. Book-specific design docs live inside each book's folder.

## Branches

| Branch | Purpose |
|---|---|
| `main` | Stable, tested releases |
| `dev` | Integration — all feature branches merge here first |
| `feature/book1-*` | Book 1 active work |
| `feature/book2-*` | Book 2 active work |
| `feature/book3-*` | Book 3 active work |
| `feature/book4-*` | Book 4 active work |
| `feature/book5-*` | Book 5 active work |
| `feature/book6-*` | Book 6 active work |
| `feature/shared-*` | Cross-book mechanics (CC-2, CC-3, etc.) |
| `release` | Built/packed LevelDB compendium output for all books |

## Development

See [CONTRIBUTING.md](CONTRIBUTING.md) for setup instructions, branch workflow, and commit conventions.

## License

Content is derivative of Paizo's Wrath of the Righteous Adventure Path. See [LICENSE.md](LICENSE.md).
