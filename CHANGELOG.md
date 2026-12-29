# Changelog

## [2026-12-29]

### Added

- `family.json` is now **322 rows** (311 active / 8 frozen / 3 retired): all **316 public packages** from `official-market-submission/submissions.json` are covered; the 185 previously missing packages use `collection=submitted` and `installScope=public-catalog` (plus the existing 3 retired and 3 infrastructure rows).
- `taxonomy.v1.json` now has 276 items and a `submitted` collection; `views/*`, `docs/taxonomy.html` (322 rows) and the 185 new `docs/family/*.html` pages follow.
- The market index and page cover 320 plugins (320 with Chinese titles), with non-domain entries linking to their family pages.

### Changed

- README/ROSTER/TAXONOMY and diagram counts distinguish the 137-row curated core from the 322-row full roster; `build-family`, `build-docs`, `check-docs`, market scripts and the FAMILY mirror were updated.

## [2026-11-01]

### Added

- Four-axis taxonomy (`TAXONOMY.md`, `taxonomy.v1.json`).
- 125-row `family.json` with category, archetype, domain and lifecycle views.
- Generated `docs/taxonomy.html` filter page.
- `scripts/check-taxonomy.mjs`, `scripts/build-family.mjs`, `scripts/build-docs.mjs`, `scripts/check-docs.mjs`.
- Standard repository files and a docs CI workflow.

### Changed

- `packages.json` release URLs now match the current package versions.
- The domain index links the taxonomy and the 125-row view.
