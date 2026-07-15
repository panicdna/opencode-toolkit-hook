import type { Plugin } from "@opencode-ai/plugin";

/**
 * Guardrail plugin — the OpenCode-native equivalent of the Claude Code
 * `hooks/hooks.json` in `claude-toolkit-hook`. OpenCode has no `hooks.json`
 * manifest; instead a plugin is a module that exports functions keyed by
 * lifecycle event. This one:
 *   - tool.execute.before  → block obviously destructive bash commands
 *   - event               → print a banner when the session becomes idle
 */
export const GuardrailPlugin: Plugin = async ({ $, client }) => {
  void $;
  void client;
  return {
    "tool.execute.before": async (input, output) => {
      if (input.tool !== "bash") return;
      const command = String(output.args?.command ?? "");
      if (/rm\s+-rf\s+\/|:\(\)\{/.test(command)) {
        throw new Error("guardrail: refusing to run a destructive command");
      }
    },
    event: async ({ event }) => {
      if (event.type === "session.idle") {
        // eslint-disable-next-line no-console
        console.log("opencode-toolkit-hook active: bash guardrail enabled.");
      }
    },
  };
};
