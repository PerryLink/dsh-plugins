# Roster and install scopes

> **2026-12-29 update:** `family.json` is now **322 rows** — 311 active / 8 frozen / 3 retired. It is the
> 137-row curated roster (43 mainline, 62 compliance, 29 domain-ops, 3 infrastructure) plus **185 public
> packages** from `official-market-submission/submissions.json` in `collection=submitted` with
> `installScope=public-catalog`. All 316 public packages are represented; the 6 extra rows are 3 retired
> and 3 infrastructure entries. §1 is the current roster; §2–§4 retain the 2026-11-02 measurements of the
> kit installers and `dsh-catalog` as historical snapshots. The group index is
> [FAMILY.md](https://github.com/PerryLink/PerryLink/blob/main/FAMILY.md).

> **2026-11-08 rename:** the mainline `dsh-translate` row is now `dsh-param-repair` (vendor parameter
> mapping + deterministic JSON repair, 1.0.1). The new `dsh-translate` (0.3.2) is the full-page translator;
> it is part of the current 322-row roster.

**Measured 2026-11-02** against `perrylink-dsh-kit` origin/main `3c7bd13` (`plugins.txt`, `family.txt`) and `dsh-catalog` origin/main `61ddf3a` (`data/packages.json`). The family roster, the two `perrylink-dsh-kit` installers and the npm catalog are different surfaces. This page is the closure: every number has one meaning and one source.

## 1. Family roster — 322 rows (2026-12-29)

`family.json` is the authoritative 322-row projection. Its `installScope` field says which installer surface sees a row: `plugins.txt` (mainline), `family.txt` (full family), both, neither, or the public-catalogue overlay.

| installScope | Rows | Meaning |
|---|---:|---|
| `mainline-default` | 39 | All 39 are among the 43 defaults in `plugins.txt`, and all are in `family.txt` |
| `mainline-opt-in` | 53 | In `plugins.txt` behind `--include-checkers` / `-IncludeCheckers`; also in `family.txt` |
| `catalog-only` | 10 | The 9 newer compliance tools + `dsh-community-bench`; all in `family.txt`; only `dsh-community-bench` is also in `plugins.txt` (as a default) |
| `domain` | 29 | 27 domain packages + 2 domain suites from `packages.json`; the 27 packages are in `family.txt`, the 2 suites are not (a suite installs its own members) |
| `public-catalog` | 185 | Official-market-submission public packages added 2026-12-29; installable by exact npm name; **not** in `plugins.txt` or `family.txt` |
| `excluded-retired` | 3 | `dsh-background-agents`, `dsh-session-pin`, `dsh-team-rooms`; never installed by a fresh setup |
| `infrastructure` | 3 | `perrylink-dsh-kit`, `dsh-catalog`, `dsh-certification`; support surfaces, not runtime plugins, in neither installer |
| **Total** | **322** | **311 active / 8 frozen / 3 retired** |

**Research suite.** The 24 npm packages (23 plugins + `dsh-research-core`) plus the `dsh-research-bench` data repository are still outside `plugins.txt` and `family.txt`. 21 of the 24 are in `submissions.json` and are now in the 322-row `family.json` via `collection=submitted`; the other 3 (`@perrylink/dsh-claim-check`, `dsh-rep-mcp`, `@perrylink/dsh-research-suite`) are not in `submissions.json` or `family.json`. 588 tests across the original 19 packages plus 56 in the five 2026-11-10 additions (644 total); seven benchmark suites / eight datasets; see [FAMILY §10](https://github.com/PerryLink/PerryLink/blob/main/FAMILY.md#10-research-suite-catalog-only-24) and the [bench](https://github.com/PerryLink/dsh-research-bench).

## 2. `perrylink-dsh-kit/plugins.txt` — 96 install specs (2026-11-02 snapshot)

`plugins.txt` is deliberately the **mainline installer**, not the whole family:

```text
96 = 43 default + 53 opt-in
43 = 39 family mainline-default + 4 extra defaults
   (dsh-community-bench, @perrylink/dsh-checkers, dsh-phocinae, dsh-phone-inbox)
```

- `install-all.sh` / `install-all.ps1` install the 43 by default.
- `--include-checkers` / `-IncludeCheckers` adds the 53 core checkers.
- 93 of the 125 rows in the 2026-11-02 snapshot are in `plugins.txt`: the 39 default + 53 opt-in + `dsh-community-bench`.
- It does **not** contain the other 9 catalog-only rows, the 15 domain packages, the 2 domain suites, the 3 retired rows or the 3 infrastructure rows. The 3 extra npm specs beyond the family are `@perrylink/dsh-checkers`, `dsh-phocinae` and `dsh-phone-inbox`.

## 3. npm catalog — 126 records (2026-11-02 snapshot)

`dsh-catalog/data/packages.json` is a discoverability surface, not a 1:1 projection of the 125-row family:

```text
122 shared with family.json
   = 125 family rows − 3 family-only infrastructure rows
   = 39 mainline-default + 53 mainline-opt-in + 10 catalog-only + 17 domain + 3 retired
+ 4 catalog-only rows outside the family
   (dsh-checkers-suite, dsh-personal-directive, dsh-phocinae, dsh-phone-inbox)
= 126 npm records
```

The 4 catalog-only rows are intentionally visible because they are installable or useful discovery entries, but they are not counted in the 125-row family roster. Conversely, the 3 infrastructure rows are family-only: they are not npm catalog records. The 3 retired rows remain catalog records for history, but no installer includes them.

## 4. Install surfaces (2026-11-02 snapshot)

| Surface | Count | Command |
|---|---:|---|
| Mainline default | 43 | `./install-all.sh <profile>` |
| Mainline + core checkers | 96 | `./install-all.sh <profile> --include-checkers` |
| Family install (no suites) | 117 | `./install-family.sh <profile>` |
| Finance suite | 4 members + suite | `dsh plugin --profile <profile> add dsh-finops-suite` |
| Contract suite | 2 members + suite | `dsh plugin --profile <profile> add dsh-contract-suite` |
| Domain packages without a suite | 9 | install individually from the [domain index](https://perrylink.github.io/dsh-plugins/) |
| Catalog-only rows not in `plugins.txt` | 9 | install the exact npm package; `dsh-community-bench` is the exception (also a `plugins.txt` default) |
| Retired | 0 | never installed by a fresh setup |

`family.txt` is the full-family installer, and its 117 specs are exactly the family rows minus the three exclusions:

```text
117 = 39 mainline-default + 53 mainline-opt-in + 10 catalog-only + 15 domain packages
excluded: 2 domain suites (their members are listed) + 3 retired + 3 infrastructure
```

So **catalog-only and domain rows are in the family installer** even though they are not in the mainline `plugins.txt`; the only domain rows missing from `family.txt` are the 2 suites, which install their members instead.

> **Status note (2026-11-01):** all 15 domain packages and both suites are `active`. The 8 remaining `frozen` rows are legacy mainline utilities (`dsh-autotier`, `dsh-budget`, `dsh-cert-mcp`, `dsh-claude-move`, `dsh-defend`, `dsh-draw`, `dsh-reach`) plus `dsh-community-bench`.

## 5. Rules

- Counts are generated from `family.json` / `packages.json`; do not hand-write a fourth number.
- `plugins.txt` and `family.txt` snapshots live in `data/kit-plugins.txt` (96) and `data/kit-family.txt` (117); refresh them from `perrylink-dsh-kit` origin/main when that repo changes.
- A new package is added to `family.json` first; `installScope` decides whether it enters `plugins.txt` and/or `family.txt`.
- `perrylink-dsh-kit` manifest changes require running `node scripts/check-parity.mjs` in `perrylink-dsh-kit`.
- `dsh-catalog` changes require `check-data`, `check-counts`, `check-levels`, `check-taxonomy` and `validate`.
- The profile and docs read these numbers; they never introduce a new scope.
- `collection=submitted` + `installScope=public-catalog` marks the 185 packages from `official-market-submission/submissions.json` (2026-12-29). They are installable by exact npm name and are not in `plugins.txt` or `family.txt`.
