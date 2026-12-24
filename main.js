"use strict";

const { Plugin, Notice } = require("obsidian");

class OpenInSumiPlugin extends Plugin {
  async onload() {
    this.addCommand({
      id: "open-active-note-in-sumi",
      name: "Open active note in Sumi",
      checkCallback: (checking) => {
        const file = this.app.workspace.getActiveFile();
        if (!file || file.extension !== "md") return false;
        if (!checking) this.openFileInSumi(file);
        return true;
      },
    });

    this.addCommand({
      id: "open-todays-journal-in-sumi",
      name: "Open today's journal in Sumi",
      callback: () => {
        // Name the vault, otherwise Sumi opens the journal of the graph it has open.
        window.open(`sumi://journal?graph=${encodeURIComponent(this.app.vault.getName())}`);
      },
    });

    this.registerEvent(
      this.app.workspace.on("file-menu", (menu, file) => {
        if (!file || file.extension !== "md") return;
        menu.addItem((item) => {
          item
            .setTitle("Open in Sumi")
            .setIcon("external-link")
            .onClick(() => this.openFileInSumi(file));
        });
      })
    );
  }

  openFileInSumi(file) {
    const vaultName = this.app.vault.getName();
    // Two notes can share a name: then send the path in the vault, which Sumi resolves like an Obsidian link.
    const twins = this.app.vault.getMarkdownFiles().filter((f) => f.basename === file.basename);
    const pageName = twins.length > 1 ? file.path.replace(/\.md$/i, "") : file.basename;
    if (!pageName) {
      new Notice("No active Markdown note to open in Sumi.");
      return;
    }
    const url = `sumi://graph/${encodeURIComponent(vaultName)}?page=${encodeURIComponent(pageName)}`;
    window.open(url);
  }
}

module.exports = OpenInSumiPlugin;
