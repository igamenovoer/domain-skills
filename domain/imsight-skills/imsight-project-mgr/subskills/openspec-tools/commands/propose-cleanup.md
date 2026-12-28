---
metadata:
  skill_invocation_notation: "Top-level skill entrypoints use SKILL.md. Parent-scoped subskill entrypoints use SKILL-MAIN.md and are loaded explicitly through their parent; nested SKILL.md is accepted only as legacy input when SKILL-MAIN.md is absent. Skill and subskill entrypoints use bare object paths: `X` invokes skill X and `X->Y->Z` invokes subskill Z. Subcommands use parenthesized components: `X->cmd()` invokes a direct subcommand, `X->Y->cmd()` invokes a subcommand of subskill Y, and `X->parent()->child()` invokes child subcommand child exposed by parent subcommand parent. Intermediate subcommands act as object generators. Forms such as `X()` and `X->Y()` are invalid for skill or subskill entrypoints."
---

# Propose Specification Cleanup

Invoke `imsight-project-mgr->openspec-tools->propose-cleanup()` with the target project and any prior cleanup discussion. This combines cleanup exploration with a native OpenSpec proposal.

## Workflow

1. **Start or reuse [explore-cleanup()](explore-cleanup.md).** Use the audit and operator decisions from this conversation for the same project and store. If missing or incomplete, use `openspec-explore` through that command to cover the gaps. Stop without a change if there are no actionable findings.
2. **Confirm the [agreed scope](../references/cleanup-audit.md#agreed-scope).** Recheck the findings. Show selected actions, exclusions, and planned change artifacts. Ask the operator to approve creating the proposal and wait, unless they already authorized that exact scope after reviewing the findings.
3. **Invoke `openspec-propose` once.** Pass the agreed scope and [cleanup acceptance criteria](../references/cleanup-audit.md#cleanup-acceptance-criteria). Let the native workflow create the change and author the artifacts required by the project's schema.
4. **Check and report.** Compare the proposed deltas and tasks with the approved actions. Run `openspec validate "<id>" --type change --strict --no-interactive` in the same project or store. Report the change ID, location, coverage, exclusions, and validation result. Stop after presenting the proposal.

If the request does not map cleanly to these steps, use the native planning tool to plan and execute the requested handoff while preserving the discussion, confirmed scope, and native stopping points.

On a subsequent implementation request, invoke `openspec-apply-change` for that change. Leave synchronization and archival to the native OpenSpec workflows.
