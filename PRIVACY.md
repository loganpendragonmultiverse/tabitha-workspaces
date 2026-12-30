# Privacy policy

Effective date: August 3, 2026

Tabitha Workspaces does not collect, sell, rent, or share personal information, browsing activity,
website content, identifiers, diagnostics, or usage analytics with the developer.

The extension processes tab titles, URLs, favicons, user-authored links, notes, tags, workspace
structure, and preferences locally inside the browser. This information is stored with the browser's
extension storage API. It leaves the browser only when the user explicitly downloads a JSON backup,
enables synchronization to a personally selected WebDAV server, or opens a saved URL in the normal
course of browsing.

There is no Tabitha Workspaces server, account, telemetry endpoint, advertising SDK, remote script,
or third-party analytics service. The extension cannot read page contents. WebDAV sync requests an
optional HTTPS host permission for only the server origin selected by the user. Its credentials are
stored separately in local extension storage and are excluded from exports and synchronized files.

When a user password-protects a folder, the workspaces, sessions, links, and notes inside it are
encrypted locally before they are written to extension storage, a JSON backup, or WebDAV. Folder
names and descriptions remain visible. Passwords are never stored or transmitted, and an unlocked
encryption key is retained only in browser session storage.

Uninstalling the extension normally removes its local extension storage according to the browser's
own behavior. Users should export a backup before uninstalling if they want to preserve their data.
An unpacked replacement loaded from another directory may receive a different extension ID and
therefore a separate storage area; the in-product backup warning explains this before updates.

Questions about this policy can be opened as a public support issue when they contain no sensitive
information. Security-sensitive reports should follow [SECURITY.md](SECURITY.md).

## Favicon recovery in 1.13

Chromium requests the favicon permission and uses the browser favicon endpoint for missing saved icons. Firefox checks matching currently open tabs. No external favicon lookup service is added; unavailable icons retain a letter placeholder. See https://developer.chrome.com/docs/extensions/how-to/ui/favicons for the Chromium API.

## Recovery tools

The five most recent local recovery points retain prior library data, including deleted items, until cleared or rotated. Names are local and visible. Clear history to remove those copies. Protecting a folder clears checkpoint history.
