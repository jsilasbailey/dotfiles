# Scripting

AVOID PYTHON IF POSSIBLE

When building one-off or persistent scripts to do work or pull context, please follow these priorities

- If it can be a one line bash script combining unix-like tools, do that
- If it is a one off to get context, prefer `codemode` next
- If you can't use `codemode` for some reason, prefer to write one-off context gathering scripts in ruby
- Prefer to write persistent CLI tools in ruby
- If performance is important, ask me what language to use

# Subagents

To spawn a subagent use `pi -p` in a new process and capture the output
somewhere that the main pi session can read.

The user may specify they wish to interact with the subagent. In that case the
subagent will need to be a normal pi tui session in tmux (see below).

Choose the same model as the parent session unless other instructions say to
spawn agents with a certain model/thinking level.

> [!NOTE] 
> When in tmux, be sure to use a separate tmux window or session for the spawned subagent process (see below)

# tmux

Check for whether `pi` is running in an active tmux session and if so:

- When spawning long running tools that are long running (e.g. servers, log
tails, lsp/formatting servers, etc.), use a separate tmux window or session to
spawn that process
- Always launch preview servers, dev servers, and local apps in dedicated,
named tmux windows, even if `pi` isn't running inside tmux. 

Use the current tmux session when available; otherwise use a named tmux session. 
Run each app in the foreground with stdout and stderr visible in its window; don't use `nohup`, shell backgrounding, or file-only logging.
Name each window so it identifies the project or worktree and the app or service. 
After starting it, report the `session:window` target, the project or worktree it runs from, and its URL or port when applicable.

# Coding guidelines

See ./guidance/TESTING.md
