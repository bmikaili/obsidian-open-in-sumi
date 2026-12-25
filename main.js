"use strict";

const { Modal, Notice, Platform, Plugin, Setting } = require("obsidian");

const APP_STORE_URL = "https://apps.apple.com/app/apple-store/id6820425374?pt=128378819&ct=obsidian-plugin&mt=8";

// Sumi finds a vault by its folder name, so it has to have opened that folder once.
class SetupModal extends Modal {
  constructor(plugin, openInSumi) {
    super(plugin.app);
    this.plugin = plugin;
    this.openInSumi = openInSumi;
  }

  onOpen() {
    const vaultName = this.app.vault.getName();
    const { contentEl } = this;
    this.titleEl.setText("Before your first click");

    contentEl.createEl("p", {
      text: `Sumi can only open notes from "${vaultName}" after you open this vault in Sumi once.`,
    });

    const steps = contentEl.createEl("ol");
    const getSumi = steps.createEl("li");
    getSumi.createEl("a", { text: "Get Sumi from the App Store", href: APP_STORE_URL });
    getSumi.appendText(". It is a separate paid app for Mac, iPhone and iPad, with a free trial.");
    const menuItem = Platform.isMobile ? "Open Graph Folder…" : "File → Open Graph…";
    steps.createEl("li", { text: `In Sumi, choose ${menuItem} and pick the folder "${vaultName}".` });
    steps.createEl("li", { text: "Come back here and click again." });

    new Setting(contentEl)
      .setName("Don't show again for this vault")
      .setDesc('The "Set-up help" command always shows this.')
      .addToggle((toggle) =>
        toggle.setValue(this.plugin.guideSeen).onChange((value) => this.plugin.setGuideSeen(value))
      );

    new Setting(contentEl).addButton((button) =>
      button
        .setButtonText("Open in Sumi now")
        .setCta()
        .onClick(() => {
          this.close();
          this.openInSumi();
        })
    );
  }

  onClose() {
    this.contentEl.empty();
  }
}

class OpenInSumiPlugin extends Plugin {
  async onload() {
    const data = await this.loadData();
    this.guideSeen = data?.guideSeen === true;

    this.addCommand({
      id: "open-active-note-in-sumi",
      name: "Open active note in Sumi",
      checkCallback: (checking) => {
        const file = this.app.workspace.getActiveFile();
        if (!file || file.extension !== "md") return false;
        if (!checking) this.guideOnce(() => this.openFileInSumi(file));
        return true;
      },
    });

    this.addCommand({
      id: "open-todays-journal-in-sumi",
      name: "Open today's journal in Sumi",
      callback: () => this.guideOnce(() => this.openJournalInSumi()),
    });

    this.addCommand({
      id: "set-up-help",
      name: "Set-up help",
      callback: () => {
        const file = this.app.workspace.getActiveFile();
        const isNote = file && file.extension === "md";
        this.showGuide(() => (isNote ? this.openFileInSumi(file) : this.openJournalInSumi()));
      },
    });

    this.registerEvent(
      this.app.workspace.on("file-menu", (menu, file) => {
        if (!file || file.extension !== "md") return;
        menu.addItem((item) => {
          item
            .setTitle("Open in Sumi")
            .setIcon("external-link")
            .onClick(() => this.guideOnce(() => this.openFileInSumi(file)));
        });
      })
    );
  }

  guideOnce(openInSumi) {
    if (this.guideSeen) openInSumi();
    else this.showGuide(openInSumi);
  }

  showGuide(openInSumi) {
    // Saved when it is shown: a phone can close Obsidian while the person is in the App Store.
    this.setGuideSeen(true);
    new SetupModal(this, openInSumi).open();
  }

  async setGuideSeen(value) {
    if (this.guideSeen === value) return;
    this.guideSeen = value;
    try {
      await this.saveData({ guideSeen: value });
    } catch (error) {
      console.error("Open in Sumi: could not save the setting", error);
    }
  }

  openJournalInSumi() {
    // Name the vault, otherwise Sumi opens the journal of the graph it has open.
    window.open(`sumi://journal?graph=${encodeURIComponent(this.app.vault.getName())}`);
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
