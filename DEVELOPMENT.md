# Tabitha Workspaces development contract

Tabitha Workspaces is a maintained, cross-browser successor to
[robkam/Tabitha](https://github.com/robkam/Tabitha). It is an independent rebuild, not an
official continuation endorsed by the original author.

## Version 1.19 collection tools

Collection filters and URL sorting affect the displayed rows. Selection inversion changes the
matching rows and retains selections outside the filter. Plain-text export writes one HTTP(S) URL
per line using the existing private-export confirmation. These features use the existing library
schema and browser permissions.

## Version 1 scope

- One local-first library shared by the dashboard, popup, and background worker.
- Workspaces, folders, saved tab collections, links, notes, tags, and soft deletion.
- Capture and restore browser windows with duplicate-safe restoration.
- Live-tab view, opt-in automatic recovery snapshots, context menus, and shortcuts.
- Search across saved content and `[[internal note links]]` with backlinks.
- Versioned JSON import/export with full-library and independently restorable per-folder backups.
- Themes, density, accent color, and restore preferences.
- Separate, verified Manifest V3 packages for Chromium and Firefox.
- No analytics, advertising, accounts, remote code, or transmission of browsing data.

## Deliberate exclusions

Google Drive synchronization is not part of version 1. It requires an OAuth client, external
data transmission consent, store-review configuration, token security, and conflict resolution.
The storage and import/export layers remain provider-neutral so an explicitly authorized sync
provider can be added later without changing the library schema.

## Release gates

Run `npm run validate`. Both browser manifests must contain only the permissions documented in
the README, both distributable ZIP files must be generated, and the full test suite must pass.
Store submission is a separate step because it requires developer accounts and store review.

## Version 1.5 feedback release

Version 1.5 is a bounded reliability and large-library release. Folder exports are independent
versioned envelopes; a protected folder carries its existing encrypted vault without plaintext
workspaces or content. WebDAV synchronization compares both copies to their last common
fingerprint and uses remote validators for replacement uploads. Divergent edits become an explicit
conflict rather than a timestamp guess. Search can be scoped to workspaces, collections, or URLs,
and collection collapse state persists for libraries with hundreds of collections.

## Version 1.6 workspace model release

Version 1.6 makes the information architecture match the data model. A workspace owns its complete
set of saved collections and their Cards, Compact, List, expand, and collapse controls. The live
Open windows destination is strictly current browser state, grouped by browser window and tab.
Legacy dashboard hashes continue to resolve so existing bookmarks and popup actions remain safe.

## Version 1.7 navigation consistency release

Version 1.7 makes the saved/live distinction a prominent two-mode switch without changing the
library schema. Live browser windows gain the same individual and all-at-once collapse behavior as
saved collections, with collapse state retained only for the current dashboard session because
browser window IDs are ephemeral. List layout keeps direct tab editing and also exposes the full
collection editor. Selecting a collection layout expands that workspace's collections so the
visual change cannot be hidden behind collapsed headings.

## Version 1.8 collection ordering release

Version 1.8 makes newly captured manual collections immediately visible at the top of Custom order.
Each workspace independently persists a Custom, Newest added, Oldest added, or A–Z display order.
Changing a sort mode does not rewrite collection data; dragging within any sorted view converts the
visible sequence into contiguous Custom order for that workspace. Existing libraries normalize to
Custom order without a schema-version change.

## Version 1.9 workspace reliability release

Version 1.9 makes workspace targeting durable across every extension surface. One renameable Home
workspace is retained permanently and sorted first, the last selected workspace becomes the popup
and background capture target, and newly created folders and workspaces become the active
destination. Folder expansion persists, workspaces and collections can be pinned or starred, and
drag operations provide explicit browser drag data. Search and List layout can open one saved tab,
while collection names support direct inline editing after capture. Enabled WebDAV sync checks
immediately when configured and shortly after each local library write without weakening three-way
conflict detection.

## Version 1.10 organization feedback release

Version 1.10 completes the remaining organization feedback from Rob Kam. Folder and workspace creation
are distinct labeled actions, Starred is a first-class sidebar view, and collection search results
reveal their exact destination. Multi-selection can merge workspaces or collections without permanently
deleting the superseded containers. The Open windows view can capture any listed window or append one
open tab to an existing collection, while saved tabs can move between collections by drag and drop.
Collection containers are not draggable while their inline name editor is active.

## Version 1.11 feedback reliability release

Version 1.11 applies Rob Kam's August 27 follow-up without changing the library schema. Recycle-bin
and date presentation are deterministic, saved tabs can be removed directly, inline tab edits save
reliably, and new collections become immediately visible at the top of Custom order. Collection drag
operations auto-scroll near viewport edges while retaining every existing drop target. Home follows
the same explicit starring rule as other workspaces, window capture names its destination more clearly,
and search can restore a containing collection into a new window. WebDAV Save and enable is one
background-owned configuration-and-sync operation; missing remote files are created on that first
automatic sync, while credential changes clear stale common-version metadata without weakening real
three-way conflict detection. Workspace/collection merging and other-window capture remain supported.

## Version 1.3 feedback release

Version 1.3 incorporates direct user feedback with a versioned data-model migration. Folders are
top-level isolated containers and workspaces live inside them; the prior version 1 layout migrates
into one Personal folder without dropping content. Session list mode exposes every saved tab as an
editable favicon, title, and URL row with a direct delete action. Optional password protection is
not included: adding meaningful local isolation requires a separately reviewed encryption and key-
management design, not a cosmetic UI lock. Store packages and reviewer source must be built from
the same tagged commit.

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

Choose browser, day-first, month-first, or ISO date display. New generated collection names and saved-date labels follow the preference. Preview, select, apply, and undo recognized older generated names; custom names, automatic snapshots, trashed content, and locked folders are excluded. Collection tools filter saved titles and URLs, sort the display by title or domain, select matching tabs, restore a subset, duplicate a collection, or copy a selection into another unlocked workspace while preserving originals. Export selected or all HTTP(S) links as Markdown or bookmark HTML after reviewing the full-URL privacy notice.

## Version 1.16.0: reviewed improvements

New and upgraded libraries now default to **day / month / year**, even when the browser language is US English. The old unconfigured Browser locale setting migrates to day-first. Existing explicit day-first, month-first and ISO choices remain intact; choosing Browser locale again is supported and persists. Browser language is not a reliable indication of the computer's regional date settings. All manual capture entry points use the stored format. Existing collection names remain saved text: use Settings → Date display → Preview old date names, review the changes and apply them with Undo available. Custom names are retained.

Collection tools now offers an exact **Filter by domain** selector alongside text search, **Copy selected URLs** to the clipboard, and **Remove selected saved tabs** with **Undo saved-tab removal**. Domain filtering changes only the visible rows. Clipboard copying includes full HTTP(S) URLs and query strings, after confirmation. Removal affects saved tabs only and keeps the collection and open browser tabs. Undo remains available in the current panel until you leave it or choose another collection; it refuses to overwrite subsequent saved-tab edits, additions, moves or removals. Locked, trashed and missing collections are refused. Keep a full-library JSON backup for durable recovery.

## Version 1.16.1: reviewed improvements

New libraries default to browser locale, so US-English browsers use month-first and British-English browsers use day-first. Browser language can differ from the operating system's region; select Day / month / year explicitly when needed. Every valid saved date preference remains intact, including preferences selected before 1.16 and formats assigned by 1.16's previous default. This patch never guesses which older choice was deliberate. Existing 1.16 users who want automatic browser dates can select Browser locale in Settings → Date display. JSON backup/import retains the saved format and library schema 3.

Older generated-name repair is now a collapsed contextual section under Settings → Date display. It appears only when eligible older names need changing, a review is pending, or Undo is still available. Expand Repair older generated date names to preview, review and apply changes. After repair, Undo stays available in the current Settings session; when no repair is needed and there is no pending review/Undo, the section disappears. Custom names, locked folders and trashed collections retain the existing safeguards. No old names are changed automatically.

Current download labels, URLs and build-output examples now agree on version 1.16.1. Historical version sections document their respective releases.

## 1.17.0 read-only sync review

Add count-only two-copy inspection through one GET and a background-owned serialized review. Never apply a review, persist downloaded content, decrypt vaults or change sync configuration during review. Existing download confirmation, conflict detection, conditional upload and stale-restore guards remain unchanged. No three-way merge or base-snapshot storage is introduced. Require full validation and independent review before publication.

Release validation: 100 automated tests, Chromium/Firefox builds, manifest checks, ZIP packaging, CodeQL and shipped-dependency audit pass. Independent technical review found no actionable findings. Installed Chromium/Firefox and live WebDAV-provider acceptance remain unverified. Firefox lint has one existing bundled innerHTML warning and no errors.

## 1.17.1 build dependency maintenance

Only sharp and its platform packages, source-map-js, release metadata and advisory documentation change. Keep Node requirements, runtime dependencies, extension code, permissions and library schema unchanged. Run a clean npm ci, the full validation suite, and both full and shipped audits. Node-forge has no published patched version in the reviewed dependency path; do not replace it with a stub or claim it fixed.

## 1.19.1 verification

Run npm run validate on Node 24, then check both packaged manifests against the tag and retain the source ZIP.

## Recovery tools

Collection reconciliation operates on stored copies with unchanged non-collection data. It requires a matching WebDAV fingerprint and a strong ETag. A concurrent edit after a remote write can leave two distinct copies requiring another review.

## 1.20.0 verification

Open Overview and expand Restore windows, checkpoints and WebDAV conflicts. Save a named point before reorganizing. Checkpoints retain earlier local data until cleared or rotated. Review requires a WebDAV server with strong ETags. A live two-device sync and browser store submission are outside the automated checks.
