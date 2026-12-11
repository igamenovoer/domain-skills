---
metadata:
  skill_invocation_notation: "Top-level skill entrypoints use SKILL.md. Parent-scoped subskill entrypoints use SKILL-MAIN.md and are loaded explicitly through their parent; nested SKILL.md is accepted only as legacy input when SKILL-MAIN.md is absent. Skill and subskill entrypoints use bare object paths: `X` invokes skill X and `X->Y->Z` invokes subskill Z. Subcommands use parenthesized components: `X->cmd()` invokes a direct subcommand, `X->Y->cmd()` invokes a subcommand of subskill Y, and `X->parent()->child()` invokes child subcommand child exposed by parent subcommand parent. Intermediate subcommands act as object generators. Forms such as `X()` and `X->Y()` are invalid for skill or subskill entrypoints."
---

# Easy Talker

## Workflow

1. Resolve `on`, `off`, or status (no argument) from **State**.
2. Load [imsight-mentality-mgr](../../imsight-mentality-mgr/SKILL.md) and resolve both flavors through the [Human Speak bindings](../../imsight-mentality-mgr/subskills/human-speak/references/state.md#flavor-bindings).
3. Apply **State Changes** for `on` or `off`, or report the current state without mutation.
4. Report each flavor's state and actual memory effects; keep the preference in this agent's context.

For requests outside this toggle, use the native planning tool with the manager's contracts; do not substitute another activation mechanism.

## State

Easy Talker is a session toggle for two Human Speak flavors:

| Flavor | Current rules |
| --- | --- |
| `mark-life-style` | h1–h8 |
| `visual-thinker-style` | h1–h2 |

`on` means both flavors' current rules are memory-enabled for this agent. `off` means both are memory-disabled, which also masks project-enabled rules for them. The toggle stores no separate flag and writes no files; the flavor memory record in `imsight-mentality-mgr` is the single source of truth. That memory lives in this agent's chat context and is not guaranteed across agent restarts.

## State Changes

- `on`: for each flavor that is not already memory-enabled for all its current rules, invoke [`imsight-mentality-mgr->human-speak->mark-life-style()`](../../imsight-mentality-mgr/subskills/human-speak/commands/mark-life-style.md) or [`imsight-mentality-mgr->human-speak->visual-thinker-style()`](../../imsight-mentality-mgr/subskills/human-speak/commands/visual-thinker-style.md) with `enable-memory all`. A flavor already in the target state is left unchanged, so a repeated `on` allocates no new priority.
- `off`: for each flavor that is not already memory-disabled for all its current rules, invoke the same flavor command with `disable-memory all`. Explicit suppression masks project-enabled rules; the negative memory record remains.
- No argument: resolve and report both flavors without mutation. Report `on`, `off`, or the exact mixed or absent memory state; do not infer the toggle from project rules alone.

Follow the manager's [Memory Confirmation](../../imsight-mentality-mgr/references/runtime-injection.md#memory-confirmation) contract when reporting.

## Status

Report one line per flavor with its state, memory-enabled IDs, and the `agent-memory` scope. Report unavailable memory as unknown rather than reconstructing it from project files. After a successful toggle, ordinary replies need no announcement.

## Guardrails

- DO NOT write project instruction files, catalogs, or any persistent state for this preference.
- DO NOT enable or disable any other flavor or mentality.
- DO NOT treat `on` as deployment or as authority to change task substance.
- DO NOT claim the preference survives an agent restart or context loss beyond the manager's retention contract.
