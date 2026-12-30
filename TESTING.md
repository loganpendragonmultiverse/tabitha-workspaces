# Testing Tabitha Workspaces

Use Node.js 20.19 or later. The release workflow currently uses Node.js 24.

```shell
npm ci
npm run validate
```

The validation command checks formatting, ESLint, strict TypeScript, domain tests with coverage,
Chromium and Firefox Manifest V3 builds, manifest permissions, Firefox AMO validation, and all
release ZIP files. The built dashboard HTML must not contain `modulepreload`; this prevents the
cross-world preload warnings reported by Chromium.

Before release, also load both unpacked output directories and verify the dashboard, popup, capture,
restore, full-library and per-folder JSON export/import, protected-folder backup encryption, scoped
search, all workspace collections in each layout, persistent collection collapse state, live tabs
grouped under the correct browser windows, the Workspaces/Open windows mode switch, individual and
all-at-once live-window collapsing, the collection Edit action in List layout, automatic collection
expansion after a layout change, top insertion after Save current window, independent per-workspace
Custom/Newest/Oldest/A–Z ordering, sorted-view dragging that returns the workspace to Custom order,
persistent folder expansion, Home/pinned/starred ordering, new-folder and new-workspace targeting,
remembered popup capture targeting, inline collection renaming, individual saved-tab opening from
search and List layout, exact collection focus from search, labeled folder/workspace creation,
the Starred sidebar view, recoverable workspace and collection merges, per-window capture, saving one
live tab to an existing collection, saved-tab drag and drop between collections, rename-time drag
suppression, immediate WebDAV enablement sync, automatic WebDAV upload after a local
library change, legacy `#/sessions` and `#/live` redirects, optional new-tab behavior, top-level
folder migration, editable tab rows, WebDAV permission prompt, and an intentional sync conflict.
For version 1.11, also verify newest-first recycle-bin ordering, UK dates, direct saved-tab removal,
top insertion after empty collection creation, drag-edge auto-scroll with unchanged edge drops,
title/URL persistence on blur and Enter, first-enable Koofr/WebDAV file creation without a false
conflict, explicit Home starring, the popup and dashboard save-destination labels, and the New window
action from collection and tab search results. Keep workspace/collection merge and explicit
other-window capture in the regression pass.
Store review and signing occur separately from the GitHub release.

## Version 1.19.0: collection tools

Verify that pin and exact duplicate URL filters work with text search and domain filtering. Verify
that full-URL sorting leaves saved order intact and inverting a filtered selection keeps hidden
selections. Export a selected subset and the entire collection as plain text, then check that each
file contains one HTTP(S) URL per line and no notes or settings.

## Version 1.12.0: reviewed improvements

Add reviewed duplicate-URL merges, private diagnostic summaries and interrupted-sync safeguards.

Settings now reviews exact or normalized URLs across selected unprotected collections, previews duplicate groups and creates a merged copy while retaining originals. Query strings remain significant; fragment removal is explicit. Changed source collections require a fresh preview. Protected and trashed folders are excluded. Diagnostic exports contain status categories and elapsed time, without server URLs, usernames, credentials, raw errors or browsing content. Concurrent sync requests are rejected, and a downloaded restore is refused if local data changed during transfer. Protected-library imports reject plaintext content and ambiguous legacy protection. Tests cover interrupted upload, truncated download, stale restore, duplicate policies and diagnostic redaction. Component desktop and narrow-width QA passed; the full dashboard retains its existing desktop minimum width. Native extension installation and a real WebDAV server were not exercised in this release.

Validation: `npm run validate` and `npm audit --omit=dev`.

## Version 1.13.0: reviewed improvements

Add a right-hand live-tab capture panel, searchable multi-tab capture, browser favicon recovery and safer WebDAV fingerprint migration.

Open windows toggles a third column beside saved collections. Drag one tab or a selected set directly onto a collection; source tabs remain open. Search filters titles and URLs, Select visible batches matching tabs, and duplicate skipping is explicit. A keyboard capture destination offers an alternative to dragging. Capture rechecks current browser tabs and the destination before saving. Chromium uses its favicon API for imported URL-only entries; Firefox can recover matching icons from currently open tabs, with a letter fallback when no icon is available. Missing icons are not sent to a third-party favicon service. Close controls have a smaller neutral glyph. Sync fingerprints are independent of JSON object key order, accept the previous fingerprint format and recognize an unchanged strong remote ETag while retaining conditional upload and real conflict protection. Actual Koofr account testing was not available; no claim is made that every provider-specific conflict is resolved.

Validation: complete project validation, 75 automated tests, Chromium/Firefox builds and packaging, manifest checks, Firefox lint and dependency audit. Controlled browser fixtures exercise the full dashboard; native installed-extension and live Koofr acceptance remain unverified. The full dashboard retains a desktop minimum width; the panel stacks below content on narrower desktop windows.

## Version 1.14.0: feedback refinements

Workspaces now closes the live panel; Open windows uses compact favicon/title rows with per-window collapse; duplicate review is collapsible; full-library exports expose settings explicitly; and generated collection/date labels follow the browser/system locale. README release links are current. The release includes only dependency updates that passed the existing validation gates.

## Version 1.15.0: saved-tab tools and explicit dates

Run `npm run validate`. Regressions cover legacy settings normalization, explicit date formats, reviewed name repair and Undo, stale/locked sources, selection validation, non-mutating sorting, copy identity isolation, and escaped export content. Before release, exercise an installed Chromium and Firefox extension with an existing library: save/copy/restore/export, date repair/Undo, protected folders, JSON recovery, and WebDAV conflict behavior. Live Koofr acceptance requires a real account.

## Version 1.16.0: reviewed improvements

New and upgraded libraries now default to **day / month / year**, even when the browser language is US English. The old unconfigured Browser locale setting migrates to day-first. Existing explicit day-first, month-first and ISO choices remain intact; choosing Browser locale again is supported and persists. Browser language is not a reliable indication of the computer's regional date settings. All manual capture entry points use the stored format. Existing collection names remain saved text: use Settings → Date display → Preview old date names, review the changes and apply them with Undo available. Custom names are retained.

Collection tools now offers an exact **Filter by domain** selector alongside text search, **Copy selected URLs** to the clipboard, and **Remove selected saved tabs** with **Undo saved-tab removal**. Domain filtering changes only the visible rows. Clipboard copying includes full HTTP(S) URLs and query strings, after confirmation. Removal affects saved tabs only and keeps the collection and open browser tabs. Undo remains available in the current panel until you leave it or choose another collection; it refuses to overwrite subsequent saved-tab edits, additions, moves or removals. Locked, trashed and missing collections are refused. Keep a full-library JSON backup for durable recovery.

Regression checks cover migration of the old US-browser default, explicit format retention, exact-domain filtering, clipboard URL order and scheme filtering, selection removal/Undo, stale edits and locked/trash guards. Test an installed Chromium extension with legacy settings and en-US language: Save current window must immediately create a day-first name; verify popup capture, explicit browser locale persistence, old-name repair/Undo, clipboard consent, removal/all-tabs removal/Undo and unchanged open tabs. Native Firefox and real Koofr acceptance remain separate verification limits.

## Version 1.16.1: reviewed improvements

New libraries default to browser locale, so US-English browsers use month-first and British-English browsers use day-first. Browser language can differ from the operating system's region; select Day / month / year explicitly when needed. Every valid saved date preference remains intact, including preferences selected before 1.16 and formats assigned by 1.16's previous default. This patch never guesses which older choice was deliberate. Existing 1.16 users who want automatic browser dates can select Browser locale in Settings → Date display. JSON backup/import retains the saved format and library schema 3.

Older generated-name repair is now a collapsed contextual section under Settings → Date display. It appears only when eligible older names need changing, a review is pending, or Undo is still available. Expand Repair older generated date names to preview, review and apply changes. After repair, Undo stays available in the current Settings session; when no repair is needed and there is no pending review/Undo, the section disappears. Custom names, locked folders and trashed collections retain the existing safeguards. No old names are changed automatically.

Current download labels, URLs and build-output examples now agree on version 1.16.1. Historical version sections document their respective releases.

Validation: npm run validate and npm audit --omit=dev. Installed Chromium acceptance covers fresh US/British browser locales, previous saved formats with missing/false/true explicit flags, JSON export/import, collapsed repair only when needed, repair/Undo retention and disappearance after revisiting Settings, custom names, capture and the existing collection tools. Native Firefox and live Koofr acceptance remain separate limits.

## Read-only sync-review acceptance

Compare identical, changed and one-sided entities without names, URLs, note text, IDs, credentials or vault ciphertext in the summary. Require exactly one GET, no PUT and no local/config writes; test missing/truncated/error responses and concurrent local edits. Verify the Settings comparison table, dismissal, and existing backup/confirmed-download controls in both browsers. No real provider acceptance is claimed from mocked HTTP fixtures.

## Recovery tools

In two profiles edit different collections. Compare, select one remote collection, review order and save. Verify that a changed ETag blocks upload. Test rollback, locked folders and reopening a group with duplicate and restricted destinations.
