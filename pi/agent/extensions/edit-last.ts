import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import type { ExtensionAPI, ExtensionContext } from "@earendil-works/pi-coding-agent";

export default function (pi: ExtensionAPI) {
  async function editLast(ctx: ExtensionContext) {
    const pane = process.env.TMUX_PANE;
    if (!process.env.TMUX || !pane) {
      ctx.ui.notify("/edit-last requires Pi to be running inside tmux.", "warning");
      return;
    }

    // Follow only the active branch, not alternative histories from /tree.
    const entry = ctx.sessionManager.getBranch().slice().reverse().find(
      (entry) => entry.type === "message" && entry.message.role === "assistant"
        && !(entry.message.stopReason === "aborted" && entry.message.content.length === 0),
    );
    const text = entry?.type === "message" && entry.message.role === "assistant"
      ? entry.message.content.filter((block) => block.type === "text").map((block) => block.text).join("")
      : "";
    if (!text.trim()) {
      ctx.ui.notify("No assistant text to edit yet.", "warning");
      return;
    }

    let dir: string | undefined;
    try {
      dir = await mkdtemp(join(tmpdir(), "pi-edit-"));
      const file = join(dir, "response.md");
      await writeFile(file, text, { mode: 0o600 });
      // Multiple command arguments make tmux exec sh directly. File paths are
      // positional arguments, never interpolated into shell source.
      // Keep the file on editor failure; otherwise remove it when nvim exits.
      const result = await pi.exec("tmux", [
        "split-window", "-h", "-t", pane, "-c", ctx.cwd,
        "sh", "-c", 'nvim -- "$1"; status=$?; if [ "$status" -eq 0 ]; then rm -f -- "$1"; rmdir -- "$2"; fi; exit "$status"',
        "pi-edit-last", file, dir,
      ]);
      if (result.code !== 0) throw new Error(result.stderr.trim() || "tmux split-window failed");
    } catch (error) {
      if (dir) await rm(dir, { recursive: true, force: true });
      ctx.ui.notify(`Could not open Neovim: ${error instanceof Error ? error.message : String(error)}`, "error");
    }
  }

  pi.registerCommand("edit-last", {
    description: "Edit the last assistant message in a new tmux Neovim pane (:saveas to keep)",
    handler: async (_args, ctx) => editLast(ctx),
  });
  pi.registerShortcut("f6", {
    description: "Edit the last assistant message in a new tmux Neovim pane",
    handler: editLast,
  });
}
