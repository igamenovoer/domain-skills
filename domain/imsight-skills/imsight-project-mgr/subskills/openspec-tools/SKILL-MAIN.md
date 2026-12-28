---
name: openspec-tools
description: Use when the operator wants to discuss or propose cleanup of existing OpenSpec specifications containing accidental, misplaced, redundant, or obsolete requirements.
metadata:
  skill_invocation_notation: "Top-level skill entrypoints use SKILL.md. Parent-scoped subskill entrypoints use SKILL-MAIN.md and are loaded explicitly through their parent; nested SKILL.md is accepted only as legacy input when SKILL-MAIN.md is absent. Skill and subskill entrypoints use bare object paths: `X` invokes skill X and `X->Y->Z` invokes subskill Z. Subcommands use parenthesized components: `X->cmd()` invokes a direct subcommand, `X->Y->cmd()` invokes a subcommand of subskill Y, and `X->parent()->child()` invokes child subcommand child exposed by parent subcommand parent. Intermediate subcommands act as object generators. Forms such as `X()` and `X->Y()` are invalid for skill or subskill entrypoints."
---

# OpenSpec Tools

## Overview

Bring cleanup criteria and the operator's decisions to the native OpenSpec workflows. OpenSpec owns exploration, change creation, implementation, and archival.

## When to Use

- Use for a read-only discussion of what belongs in existing specifications or a proposal based on that discussion.
- Use the native OpenSpec skills directly for general feature work or an existing change ready for implementation. Project initialization follows the [project responsibility contract](../../references/project-responsibilities.md#explicit-openspec-initialization).

## Workflow

1. **Confirm routing.** Continue on explicit invocation of `imsight-project-mgr->openspec-tools` or a route from the parent.
2. **Select a command** from **Subcommands**. Use `help()` without a task. For a general cleanup request, start with `explore-cleanup()`. For a requested proposal, use `propose-cleanup()`.
3. **Follow the selected page.** Pass the target project, any selected OpenSpec store, and relevant discussion from this chat. Load and invoke the named native skills at the indicated steps.
4. **Return the result.** Distinguish recommendations, operator decisions, and any change artifacts actually created. If a required native skill or CLI is unavailable, identify the blocked step and preserve the discussion for resumption.

If the task does not map cleanly to these steps, use the native planning tool to plan and execute the relevant operations within the operator's scope and the native workflows' approval boundaries.

## Subcommands

| Subcommand | Question it answers | Use for | Detail |
| --- | --- | --- | --- |
| `explore-cleanup` | Which requirements belong in the specifications, and why? | Discuss a read-only audit with the operator through `openspec-explore`. | [explore-cleanup.md](commands/explore-cleanup.md) |
| `propose-cleanup` | How should the agreed cleanup be represented in a change? | Start or reuse the exploration and pass confirmed actions to `openspec-propose`. | [propose-cleanup.md](commands/propose-cleanup.md) |
| `help` | Which cleanup workflow fits this request? | Explain the two commands and when writes begin without inspecting the project. | This entrypoint |

## Guardrails

- DO NOT save reports, create change artifacts, or edit files during cleanup exploration.
- DO NOT treat agreement with a classification as permission to create a change.
- DO NOT edit `openspec/specs/` or destination documents while preparing a proposal.
- DO NOT infer permission to remove product behavior, code, tools, or tests from approval to clean up specifications.
- DO NOT bypass a native OpenSpec workflow's approval or stopping point.
