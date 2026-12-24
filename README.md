# Open in Sumi (Obsidian Plugin)

Open your active Obsidian note or today's journal directly in [Sumi](https://sumi.mikaili.io), the native Mac, iPhone, and iPad Markdown outliner that edits your existing vault in place without rewriting untouched lines.

## You need the Sumi app
Payment is required for full access. The plugin is free, but it only opens links in Sumi, a separate paid app: 14-day free trial, then USD 29.99 launch price, one-time. Reading and searching in Sumi stay free. I make both.

## Before you start
Open the vault in Sumi once. Sumi finds it by its folder name, so a vault it has never opened gives the message "There is no graph named ...".

## Commands
- **Open active note in Sumi**: opens `sumi://graph/<vaultName>?page=<noteName>`.
- **Open today's journal in Sumi**: opens `sumi://journal?graph=<vaultName>`.
- **File context menu**: right-click (or tap `...` on mobile) on any `.md` file and choose **Open in Sumi**.

The first time, Obsidian on the desktop asks whether to open a `sumi://` link. Choose to open it, and tick the checkbox if you don't want to be asked again.

## Privacy & Permissions
- Works on macOS, iOS, and iPadOS (`isDesktopOnly: false`).
- Zero network calls, zero telemetry, zero external dependencies.

Tested in Obsidian 1.15.1 on macOS with Sumi 1.1. Not tested on iPhone or iPad yet.

## Manual Install
Copy `manifest.json` and `main.js` into `<YourVault>/.obsidian/plugins/open-in-sumi/`, then enable **Open in Sumi** in Obsidian Settings -> Community plugins.

## License
MIT
