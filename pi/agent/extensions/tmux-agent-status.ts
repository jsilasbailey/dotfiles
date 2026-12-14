import { execFileSync } from "node:child_process";
import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";

const pane = process.env.TMUX_PANE;

function setStatus(status?: "busy" | "waiting") {
  if (!pane) return;
  try {
    if (status) {
      execFileSync("tmux", ["set-option", "-p", "-t", pane, "@pi_status", status], { stdio: "ignore" });
    } else {
      execFileSync("tmux", ["set-option", "-p", "-u", "-t", pane, "@pi_status"], { stdio: "ignore" });
    }
  } catch {
    // Tmux may have exited or the pane may have been closed during Pi shutdown.
  }
}

export default function (pi: ExtensionAPI) {
  pi.on("session_start", () => setStatus("waiting"));
  pi.on("agent_start", () => setStatus("busy"));
  pi.on("agent_settled", () => setStatus("waiting"));
  pi.on("session_shutdown", () => setStatus());
}
