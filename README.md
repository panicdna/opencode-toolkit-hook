# opencode-toolkit-hook

An [OpenCode](https://opencode.ai) **plugin** that adds guardrails to a session,
written in native OpenCode format.

This is the hook counterpart to
[`opencode-toolkit`](https://github.com/panicdna/opencode-toolkit) (subagents),
and the OpenCode sibling of
[`claude-toolkit-hook`](https://github.com/panicdna/claude-toolkit-hook).

## Claude hooks vs OpenCode plugins — they are not the same format

Claude Code hooks are declared **data-first**: a `hooks/hooks.json` manifest maps
events (`PreToolUse`, `SessionStart`, …) to shell commands. OpenCode has no such
manifest. An OpenCode plugin is **code-first**: a module under
`.opencode/plugin/` that exports functions keyed by lifecycle event
(`tool.execute.before`, `event`, …). This repo uses that native format:

```
opencode.json                     # registers the plugin
.opencode/plugin/guardrail.ts     # exports GuardrailPlugin
```

`guardrail.ts` blocks obviously destructive `bash` commands
(`tool.execute.before`) and prints a banner when the session goes idle
(`event`).

## Installation

OpenCode auto-loads plugins from `.opencode/plugin/` in the project, and reads
`opencode.json`. For a global install, copy the plugin into your OpenCode config:

```bash
mkdir -p ~/.config/opencode/plugin
cp .opencode/plugin/guardrail.ts ~/.config/opencode/plugin/
```

## Note for the Agent Factory marketplace

The Agent Factory marketplace's `hook` component kind is **Claude-specific** — it
detects `hooks/hooks.json` and installs into the Claude runtime only. There is no
OpenCode-hook component kind, and OpenCode plugins (`.opencode/plugin/*.ts`) are
not a detected kind. So registering **this** repo is expected to be rejected as
`not_a_skill_repo`: it is a **parity / negative test vector** proving that native
OpenCode plugins are not mis-detected as Claude hooks. The Claude-format hook
vector that *does* register is
[`claude-toolkit-hook`](https://github.com/panicdna/claude-toolkit-hook).

## License

MIT © 2026 panicdna
