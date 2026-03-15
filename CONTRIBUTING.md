# Contributing

## Prerequisites

- Node.js 18+
- FoundryVTT v13 (local install for testing)
- PF2e system v7.11.1
- `fvtt` CLI (`npm install -g @foundryvtt/foundryvtt-cli`) — required for packing/unpacking LevelDB compendiums

## Setup

```bash
git clone https://github.com/PaulOverbite/wotr-PF2E-Conversion.git wotr-books
cd wotr-books
git checkout dev
```

Symlink a book module into your Foundry userData for live testing:
```bash
ln -s /path/to/wotr-books/wotr-book1-worldwound-incursion \
      /path/to/foundrydata/Data/modules/wotr-book1-worldwound-incursion
```

## Branch Workflow

```
main          ← stable releases only (merge from dev via PR)
  └── dev     ← integration (merge from feature branches)
        ├── feature/book1-actors
        ├── feature/book1-journals
        ├── feature/book2-army-rules
        ├── feature/shared-campaign-traits
        └── ...

release       ← built LevelDB packs (never merge into main/dev)
```

**Rules:**
- Never commit directly to `main` or `dev`
- All work starts from `dev`: `git checkout -b feature/book1-<thing> dev`
- PRs must target `dev`, not `main`
- `main` is updated only when a book is fully playtest-ready
- `release` branch is updated by the pack script (see below) — do not hand-edit it

## Commit Convention

```
<scope>: <short description>

book1: add Gray Garrison encounter stat blocks
book2: implement Siege Points macro
shared: convert campaign trait CC-2 to PF2e feats
meta: update CONTRIBUTING.md
```

Scopes: `book1` `book2` `book3` `book4` `book5` `book6` `shared` `complete` `meta`

## Packing Compendiums

Unpack a compendium for editing:
```bash
fvtt package unpack --type Module --id wotr-book1-worldwound-incursion \
  --compendium actors --outputDirectory wotr-book1-worldwound-incursion/packs/actors/
```

Pack compendium back to LevelDB:
```bash
fvtt package pack --type Module --id wotr-book1-worldwound-incursion \
  --compendium actors --inputDirectory wotr-book1-worldwound-incursion/packs/actors/
```

Commit LevelDB output to `release` branch:
```bash
git checkout release
# copy built packs in
git add wotr-book1-worldwound-incursion/packs/
git commit -m "book1: pack actors v0.2.0"
git push origin release
```

## Tagging Releases

```bash
git checkout main
git tag -a v1.0.0-book1 -m "Book 1 complete — The Worldwound Incursion"
git push origin v1.0.0-book1
```

Use `release` branch HEAD + the corresponding tag for GitHub Releases attachments.
