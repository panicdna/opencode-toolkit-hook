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

## Registering in the Agent Factory marketplace

The marketplace detects native OpenCode plugins as the **`opencode_plugin`**
component kind: any `.opencode/plugin/*.ts` (or bare `plugin/*.ts`) module is
registered, one component per file, with the name derived from the filename. It
is the OpenCode sibling of Claude's `hook` kind — both are gated by the same
`PLUGIN_COMPONENT_HOOK_ENABLED` toggle, since OpenCode implements hooks *inside*
a plugin. Install uses the OpenCode marketplace CLI, e.g.:

```bash
bunx opencode-marketplace@latest install panicdna/opencode-toolkit-hook
```

The Claude-format counterpart is
[`claude-toolkit-hook`](https://github.com/panicdna/claude-toolkit-hook), which
registers as the `hook` kind (`hooks/hooks.json`).

## License

MIT © 2026 panicdna
