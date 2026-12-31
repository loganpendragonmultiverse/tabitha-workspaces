# Tabitha Workspaces

Tabitha Workspaces is a private, local-first browser workspace and tab collection manager for Chromium
and Firefox. It turns open tabs, research links, and connected notes into durable workspaces
without requiring an account or transmitting browsing data.

This project is a maintained, independent successor inspired by the discontinued
[robkam/Tabitha](https://github.com/robkam/Tabitha). See [NOTICE.md](NOTICE.md) for attribution.

## 1.20.0 · Restore previews and WebDAV recovery

Preview one saved window, see duplicate and restricted destinations, then restore groups of up to 100 tabs. Keep five local checkpoints and compare local and remote WebDAV collections before applying a choice. A mismatched ETag or non-collection change stops the merge.

Open Overview and expand Restore windows, checkpoints and WebDAV conflicts. Save a named point before reorganizing.

Checkpoints retain earlier local data until cleared or rotated. Review requires a WebDAV server with strong ETags. A live two-device sync and browser store submission are outside the automated checks.

## Download

- [Download Tabitha Workspaces 1.20.0 for Chrome and Chromium](https://github.com/loganpendragonmultiverse/tabitha-workspaces/releases/download/v1.20.0/tabitha-workspaces-1.20.0-chrome.zip)
- [Download Tabitha Workspaces 1.20.0 for Firefox](https://github.com/loganpendragonmultiverse/tabitha-workspaces/releases/download/v1.20.0/tabitha-workspaces-1.20.0-firefox.zip)
- [View the latest release and release notes](https://github.com/loganpendragonmultiverse/tabitha-workspaces/releases/latest)

After downloading, follow the short browser-specific steps in
[INSTALLATION.md](INSTALLATION.md).

## What it does

- Add explicit date-format preferences and reviewed repair with Undo for older generated collection names.
- Add saved-tab search, display sorting, batch selection, and selected-tab restoration.
- Add collection duplication and cross-workspace copies with fresh IDs and stale-source guards.
- Filter saved tabs by pinned status or exact duplicate URL and sort them by full URL without rewriting saved order.
- Invert the selection within the current filter while keeping selections outside that filter.
- Export collection links as Markdown, bookmark HTML, or plain-text URLs.
- Keep library schema 3, encrypted folders, WebDAV conflict handling, and existing full-library exports compatible.
- Uses top-level folders as isolated containers for one or more workspaces.
- Optionally password-protects any top-level folder with PBKDF2-derived AES-256-GCM encryption.
- Captures the current browser window as a restorable collection at the top of its workspace's
  custom order.
- Restores collections into a new or existing window and optionally skips duplicate URLs.
- Shows current browser windows and their open tabs in a separate live view that refreshes automatically.
- Keeps a clear Workspaces/Open windows switch at the top of the dashboard and lets live browser
  windows collapse individually or together.
- Saves individual links with descriptions and tags.
- Stores notes with `[[internal links]]` and backlink counts.
- Searches workspace names, folders, collections, saved tabs, URLs, notes, and tags, with direct
  Workspaces, Collections, and URLs filters.
- Soft-deletes workspaces, folders, collections, links, and notes into a recycle bin.
- Shows the newest recycle-bin item first and formats saved dates using the explicit browser, day-first, month-first, or ISO preference.
- Sorts each workspace's collections by Custom, Newest added, Oldest added, or A–Z order.
- Reorders workspaces and collections with drag and drop; dragging a sorted collection view
  preserves the visible sequence as the new Custom order.
- Keeps one renameable Home workspace first, remembers the active capture destination, and places
  newly created workspaces near the top of their folder.
- Expands and collapses folders persistently and supports pinned, starred, and starred-only
  workspace and collection views.
- Renames a collection directly from its heading and opens an individual saved tab from search or
  List layout.
- Moves collections between workspaces by dragging them onto the workspace sidebar or editing them.
- Drop a saved tab on another tab to place it immediately before that tab. Drop on the collection background to place it last.
- Moves individual saved tabs between collections with drag and drop.
- Removes one saved tab directly from its collection and persists inline tab edits when focus leaves
  the field or Enter is pressed.
- Saves any currently open browser window as a collection and saves an individual open tab into an
  existing collection without switching windows.
- Merges selected workspaces or collections while keeping the superseded containers recoverable in
  the recycle bin.
- Auto-scrolls the page when a collection is dragged near the top or bottom edge.
- Opens a search result's containing collection in a new browser window on request.
- Switches saved collections between card, compact, and editable tab-row layouts.
- Expands or collapses individual collections by clicking their headings, with persistent
  expand-all and collapse-all controls.
- Migrates existing version 1 libraries into a default top-level folder without losing workspaces or saved content.
- Renames recent collections directly from the toolbar popup.
- Optionally opens the dashboard when a new browser tab is created.
- Creates optional replacement-style recovery snapshots on a user-selected interval.
- Imports and exports a complete, versioned JSON backup or one independently restorable JSON file
  per folder. Protected folder files retain their encrypted vault.
- Optionally synchronizes through a user-provided HTTPS WebDAV file with three-way conflict
  detection and conditional writes that prevent stale browsers from silently overwriting newer
  remote data. Enabled sync runs after local changes as well as on its periodic check.
- Provides system, light, and dark themes, compact density, and a custom accent color.
- Adds toolbar actions, page context menus, and keyboard shortcuts.

## Three-minute start

1. Download the package for your browser from the latest GitHub release.
2. Follow [INSTALLATION.md](INSTALLATION.md) to load the package locally.
3. Select **Save window** from the toolbar popup.
4. Open the workspace dashboard to name, tag, restore, or reorganize the saved collection.
5. Export a JSON backup from **Settings** whenever you want a portable copy.

## Privacy

Tabitha Workspaces has no server, account, analytics, advertising, telemetry, or remote code.
Library data stays in browser extension storage until the user explicitly exports a backup.
Protected-folder contents are encrypted before storage, export, or WebDAV synchronization; folder
names and descriptions remain visible so a locked folder can be identified.
The extension requests only the following permissions:

| Permission         | Why it is needed                                                                  |
| ------------------ | --------------------------------------------------------------------------------- |
| `storage`          | Save the local workspace library and preferences.                                 |
| `tabs`             | Read tab titles and URLs when the user captures or monitors browser windows.      |
| `contextMenus`     | Provide Save page, Save window, and Open Tabitha actions.                         |
| `unlimitedStorage` | Prevent larger collection and note libraries from being evicted by normal quotas. |
| `alarms`           | Schedule optional local recovery snapshots.                                       |

When WebDAV sync is enabled, Tabitha asks separately for access to only the HTTPS server origin
selected by the user. WebDAV credentials stay in local extension storage and are not included in
library exports or remote backup files.

Koofr users must enter a full file URL under `https://app.koofr.net/dav/Koofr/` and use their Koofr
email address plus an application-specific password. Saving and enabling the connection performs
an immediate sync check so configuration or conflict errors are visible at once.

No host permissions are requested. Read [PRIVACY.md](PRIVACY.md) for the complete policy.

## Browser support

- Chrome and Chromium-derived desktop browsers using Manifest V3.
- Firefox desktop 142 or later using Manifest V3 background scripts and the current built-in
  no-data consent declaration.

Both packages are built from the same TypeScript source. Browser-specific manifests are generated
and verified independently. Mobile browsers and Safari have not been tested and are not claimed as
supported.

## Building from source

Requirements: Node.js 20.19 or later and npm.

```shell
npm ci
npm run validate
```

Development commands:

```shell
npm run dev
npm run dev:firefox
```

Production output:

- `.output/chrome-mv3/`
- `.output/firefox-mv3/`
- `.output/tabitha-workspaces-1.20.0-chrome.zip`
- `.output/tabitha-workspaces-1.20.0-firefox.zip`

## Architecture

The extension uses WXT, TypeScript, and Preact. Browser events live in a background entrypoint;
the dashboard and popup share a versioned library model. Pure domain functions handle capture,
restore planning, search, tags, note links, backups, ordering, and recycle-bin behavior. Details
and data boundaries are documented in [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## Limitations

- Cross-browser synchronization uses a user-provided WebDAV file. When both local and remote copies
  changed since their last common version, Tabitha stops with a conflict instead of combining them.
  Export folder backups before manually choosing which copy to keep.
- Safe replacement uploads require the WebDAV server to return an `ETag` or `Last-Modified`
  validator. Creating a new remote file uses `If-None-Match` to avoid overwriting a file that
  appeared during the request.
- Protected-folder passwords cannot be recovered. Unlocking is session-scoped, and importing an
  encrypted backup still requires the original password.
- Browser-internal pages such as `chrome://settings` and `about:config` cannot be restored by an
  extension and are omitted during capture.
- Extension-store publication is not the same as a GitHub release. Chrome Web Store and Mozilla
  Add-ons submissions require separate developer accounts and review.
- Recovery snapshots are disabled by default and replace the prior automatic snapshot rather than
  building an unbounded history.
- Before removing or replacing an unpacked installation, export a JSON backup. Loading the
  replacement from another directory can change its browser extension ID and isolate the old local
  storage.

## Contributing and support

Read [CONTRIBUTING.md](CONTRIBUTING.md) before proposing a change. Use GitHub Issues for verified
bugs and focused feature requests, [SUPPORT.md](SUPPORT.md) for usage help, and
[SECURITY.md](SECURITY.md) for vulnerability reporting.

## License

Tabitha Workspaces is licensed under the GNU General Public License version 3. See [LICENSE](LICENSE).

## More open-source projects

This project is part of the [Logan Pendragon Forge open-source collection](https://www.loganpendragonforge.com/open-source/). Browse the catalog for other released tools, source repositories, live demos, and downloads.

## Version 1.14.0: feedback refinements

- Made the **Workspaces** switch close the Open windows capture panel instead of leaving the third column open.
- Reworked Open windows into compact, individually collapsible browser-window groups with favicon-and-title rows; noisy referrer/query URLs are no longer rendered in the panel.
- Made Duplicate URL review collapsible so it no longer dominates Settings.
- Made complete-library JSON exports carry user settings explicitly at the backup envelope level while preserving backward-compatible imports.
- Made generated collection names and saved-date display follow the browser/system locale rather than a hard-coded date convention.
- Updated release links and build-output examples to the current release.
- Included the green `sharp` and `js-yaml` dependency updates already validated by CI; failing dependency update PRs remain excluded.

## Version 1.12.0: reviewed improvements

Add reviewed duplicate-URL merges, private diagnostic summaries and interrupted-sync safeguards.

Settings now reviews exact or normalized URLs across selected unprotected collections, previews duplicate groups and creates a merged copy while retaining originals. Query strings remain significant; fragment removal is explicit. Changed source collections require a fresh preview. Protected and trashed folders are excluded. Diagnostic exports contain status categories and elapsed time, without server URLs, usernames, credentials, raw errors or browsing content. Concurrent sync requests are rejected, and a downloaded restore is refused if local data changed during transfer. Protected-library imports reject plaintext content and ambiguous legacy protection. Tests cover interrupted upload, truncated download, stale restore, duplicate policies and diagnostic redaction. Component desktop and narrow-width QA passed; the full dashboard retains its existing desktop minimum width. Native extension installation and a real WebDAV server were not exercised in this release.

Validation: `npm run validate` and `npm audit --omit=dev`.

## Version 1.13.0: reviewed improvements

Add a right-hand live-tab capture panel, searchable multi-tab capture, browser favicon recovery and safer WebDAV fingerprint migration.

Open windows toggles a third column beside saved collections. Drag one tab or a selected set directly onto a collection; source tabs remain open. Search filters titles and URLs, Select visible batches matching tabs, and duplicate skipping is explicit. A keyboard capture destination offers an alternative to dragging. Capture rechecks current browser tabs and the destination before saving. Chromium uses its favicon API for imported URL-only entries; Firefox can recover matching icons from currently open tabs, with a letter fallback when no icon is available. Missing icons are not sent to a third-party favicon service. Close controls have a smaller neutral glyph. Sync fingerprints are independent of JSON object key order, accept the previous fingerprint format and recognize an unchanged strong remote ETag while retaining conditional upload and real conflict protection. Actual Koofr account testing was not available; no claim is made that every provider-specific conflict is resolved.

Validation: complete project validation, 75 automated tests, Chromium/Firefox builds and packaging, manifest checks, Firefox lint and dependency audit. Controlled browser fixtures exercise the full dashboard; native installed-extension and live Koofr acceptance remain unverified. The full dashboard retains a desktop minimum width; the panel stacks below content on narrower desktop windows.

## Version 1.15.0: reviewed improvements

Choose browser, day-first, month-first, or ISO date display. New generated collection names and saved-date labels follow the preference. Preview, select, apply, and undo recognized older generated names; custom names, automatic snapshots, trashed content, and locked folders are excluded. Collection tools filter saved titles and URLs, sort the display by title or domain, select matching tabs, restore a subset, duplicate a collection, or copy a selection into another unlocked workspace while preserving originals. Export selected or all HTTP(S) links as Markdown or bookmark HTML after reviewing the full-URL privacy notice.

In **Settings → Date display**, select **Day / month / year** to address month-first browser locale settings. Use **Preview old date names** to review saved names before applying changes; **Undo name changes** only restores names that have not been edited since. In a saved workspace, expand **Collection tools**, choose a collection, and select matching tabs. Display sorting does not reorder stored tabs. Copies keep originals. Link exports contain full URLs, including query strings, and are not recovery backups.

## Version 1.16.0: reviewed improvements

New and upgraded libraries now default to **day / month / year**, even when the browser language is US English. The old unconfigured Browser locale setting migrates to day-first. Existing explicit day-first, month-first and ISO choices remain intact; choosing Browser locale again is supported and persists. Browser language is not a reliable indication of the computer's regional date settings. All manual capture entry points use the stored format. Existing collection names remain saved text: use Settings → Date display → Preview old date names, review the changes and apply them with Undo available. Custom names are retained.

Collection tools now offers an exact **Filter by domain** selector alongside text search, **Copy selected URLs** to the clipboard, and **Remove selected saved tabs** with **Undo saved-tab removal**. Domain filtering changes only the visible rows. Clipboard copying includes full HTTP(S) URLs and query strings, after confirmation. Removal affects saved tabs only and keeps the collection and open browser tabs. Undo remains available in the current panel until you leave it or choose another collection; it refuses to overwrite subsequent saved-tab edits, additions, moves or removals. Locked, trashed and missing collections are refused. Keep a full-library JSON backup for durable recovery.

## Version 1.16.1: reviewed improvements

New libraries default to browser locale, so US-English browsers use month-first and British-English browsers use day-first. Browser language can differ from the operating system's region; select Day / month / year explicitly when needed. Every valid saved date preference remains intact, including preferences selected before 1.16 and formats assigned by 1.16's previous default. This patch never guesses which older choice was deliberate. Existing 1.16 users who want automatic browser dates can select Browser locale in Settings → Date display. JSON backup/import retains the saved format and library schema 3.

Older generated-name repair is now a collapsed contextual section under Settings → Date display. It appears only when eligible older names need changing, a review is pending, or Undo is still available. Expand Repair older generated date names to preview, review and apply changes. After repair, Undo stays available in the current Settings session; when no repair is needed and there is no pending review/Undo, the section disappears. Custom names, locked folders and trashed collections retain the existing safeguards. No old names are changed automatically.

Current download labels, URLs and build-output examples now agree on version 1.16.1. Historical version sections document their respective releases.

## Read-only sync comparison (1.17.0)

Settings → Cross-browser cloud sync → **Review both copies (read-only)** uses the saved WebDAV endpoint and existing permission to perform one download. It does not upload, restore, merge, store remote content or decrypt protected folders. The summary contains only counts of identical, different and one-sided folders/workspaces/collections/links/notes, plus settings/vault difference indicators. A concurrent local edit rejects the review. It is a point-in-time two-copy comparison: the common fingerprint is not a base snapshot, so one-sided items cannot be classified as additions or deletions. Export local backups before using the existing confirmed Download action. Upload still refuses real conflicts and requires remote validators. Real WebDAV-provider and installed-extension acceptance remain unverified until explicitly exercised.

## Build dependency fixes (1.17.1)

Update sharp to 0.35.5 and source-map-js to 1.2.2 for published security fixes in the development toolchain. Extension behavior, permissions and the library schema are unchanged. The full development audit still reports other advisories, including node-forge through the Firefox tooling; see [SECURITY.md](SECURITY.md). These updates do not establish that a released extension was compromised.

## Release 1.19.1

Update Preact to 11.3.0 and rebuild the Chrome and Firefox packages with TypeScript 6 and patched minimatch and semver dependencies.

## Recovery tools

On Overview, expand Restore windows, checkpoints and WebDAV conflicts. Preview one collection, choose a group size of 1–100 and reopen a group. Preview again to recover remaining tabs. Only HTTP(S) destinations are eligible. Pinned status is shown in the preview.
