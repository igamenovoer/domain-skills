---
metadata:
  skill_invocation_notation: "Top-level skill entrypoints use SKILL.md. Parent-scoped subskill entrypoints use SKILL-MAIN.md and are loaded explicitly through their parent; nested SKILL.md is accepted only as legacy input when SKILL-MAIN.md is absent. Skill and subskill entrypoints use bare object paths: `X` invokes skill X and `X->Y->Z` invokes subskill Z. Subcommands use parenthesized components: `X->cmd()` invokes a direct subcommand, `X->Y->cmd()` invokes a subcommand of subskill Y, and `X->parent()->child()` invokes child subcommand child exposed by parent subcommand parent. Intermediate subcommands act as object generators. Forms such as `X()` and `X->Y()` are invalid for skill or subskill entrypoints."
---

# Explore Specification Cleanup

Invoke `imsight-project-mgr->openspec-tools->explore-cleanup()` with the target project or use the project selected by the parent. The result is an audit and a discussion in chat.

## Workflow

1. **Invoke `openspec-explore`.** Give it the operator's concerns and the read-only [cleanup audit](../references/cleanup-audit.md). Use its project and store resolution. In an attached checkout, locate the metaproject's OpenSpec records. Stop on an unresolved root or store without initializing anything.
2. **Read the complete inventory.** Inspect every current capability, requirement, and scenario under `openspec/specs/`. Use the [classification criteria](../references/spec-classification.md) to assign each requirement KEEP, MOVE, REMOVE, or REVIEW.
3. **Check dependencies.** Inspect all active changes using the audit's [dependency checks](../references/cleanup-audit.md#active-changes). Explain which actions would affect work in progress.
4. **Discuss the report.** Present the [audit report](../references/cleanup-audit.md#report-in-chat) in chat. Start with the decision most likely to affect the cleanup. Revise the recommendations and their rationale as the operator clarifies intent.
5. **Summarize the decisions.** Separate accepted, declined, and unresolved actions. End the audit without writing files. See **After discussion**.

If the task does not map cleanly to these steps, use the native planning tool to plan and conduct the discussion read-only. Identify any remaining audit coverage before presenting project-wide conclusions.

## After discussion

When called by [propose-cleanup()](propose-cleanup.md), return the findings and decisions to its confirmation step. For a standalone discussion, wait for the operator to confirm the selected actions and request a change. Then leave exploration and pass the [agreed scope](../references/cleanup-audit.md#agreed-scope) to the requested native workflow.

- For a full proposal, follow the confirmation and `openspec-propose` steps in [propose-cleanup()](propose-cleanup.md) using this discussion.
- For a step-by-step start, invoke `openspec-new-change` and stop at its first artifact instructions. Carry the decisions and [cleanup acceptance criteria](../references/cleanup-audit.md#cleanup-acceptance-criteria) into subsequent `openspec-continue-change` requests.

Once the change is ready and the operator requests implementation, invoke `openspec-apply-change` with the selected change and its project or store.
