# Open in Sumi (Obsidian Plugin)

Open your active Obsidian note or today's journal directly in [Sumi](https://sumi.mikaili.io). Sumi is a native Markdown outliner for Mac, iPhone, and iPad. It edits your existing vault in place without rewriting untouched lines.

## You need the Sumi app
Payment is required for full access. The plugin is free, but it only opens links in Sumi, a separate paid app. Sumi has a 14-day free trial, then a one-time USD 29.99 launch price. Reading and searching in Sumi stay free. I make both.

## Before you start
Open the vault in Sumi once. Sumi finds a vault by its folder name. If it knows other folders but not this one, it says "There is no graph named ...". If it knows no folder yet, Sumi opens but your note does not.

The first time you use the plugin in a vault, a short guide in Obsidian shows these steps with your vault's name and an App Store link. After that, the plugin opens Sumi right away. Turn off "Don't show again for this vault" in the guide if you want to see it next time too.

## Commands
- **Open active note in Sumi**: opens `sumi://graph/<vaultName>?page=<noteName>`.
- **Open today's journal in Sumi**: opens `sumi://journal?graph=<vaultName>`.
- **Set-up help**: shows the first-use guide again.
- **File context menu**: right-click (or tap `...` on mobile) on any `.md` file and choose **Open in Sumi**.

The first time, Obsidian on the desktop asks whether to open a `sumi://` link. Choose to open it, and tick the checkbox if you don't want to be asked again.

## Privacy & Permissions
- Works on macOS, iOS, and iPadOS (`isDesktopOnly: false`).
- Makes no network calls and sends no telemetry. It has no external dependencies.
- The guide is a pop-up inside this plugin and links to Sumi in the App Store. The link carries the label `obsidian-plugin`, so Apple can show me the total number of downloads from it. It opens only when you click it.
- The only thing the plugin saves in your vault is whether the guide was shown, stored in its own `data.json`.

Tested on macOS with Sumi 1.1. The guide is also tested in Obsidian 1.16.2 on Linux. Not tested on iPhone or iPad yet.

## Manual Install
Copy `manifest.json` and `main.js` into `<YourVault>/.obsidian/plugins/open-in-sumi/`, then enable **Open in Sumi** in Obsidian Settings -> Community plugins.

## License
MIT
