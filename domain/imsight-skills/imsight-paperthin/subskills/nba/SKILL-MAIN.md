---
name: nba
description: "Use when live project state needs one grounded next action after a stall, transition or accumulation of open threads."
metadata:
  skill_invocation_notation: "Top-level skill entrypoints use SKILL.md. Parent-scoped subskill entrypoints use SKILL-MAIN.md and are loaded explicitly through their parent; nested SKILL.md is accepted only as legacy input when SKILL-MAIN.md is absent. Skill and subskill entrypoints use bare object paths: `X` invokes skill X and `X->Y->Z` invokes subskill Z. Subcommands use parenthesized components: `X->cmd()` invokes a direct subcommand, `X->Y->cmd()` invokes a subcommand of subskill Y, and `X->parent()->child()` invokes child subcommand child exposed by parent subcommand parent. Intermediate subcommands act as object generators. Forms such as `X()` and `X->Y()` are invalid for skill or subskill entrypoints."
---

# nba

## Overview

Find the next best action from live cycle state.

## Goal

`nba` provides manual re-entry into a stalled cycle. Read the current state and recommend one action: the cheapest move that clears the binding constraint. Do not execute it or offer a menu that leaves the choice unresolved.

## Workflow

1. Read the live cycle state: plan gates, re0-memo anti-patterns, priority notes, recent version-control and file changes, QA evidence, and the current workflow phase.
2. Locate the project in the cycle: FRAME, BUILD, DRIVE, RE0-MEMO, HATE, RE0-WORK, BUILD AGAIN, or SHIP.
3. Diagnose the stall: too many open threads, a lost thread, an unnamed blocker, closed-loop fatigue, avoidance of the hard step, or a phase that is already done.
4. Return one action: the cheapest move that clears the most. It may name the skill for the human to invoke, the external input needed, the first test to run, or the phase transition already due.
5. Frame it as: where you are, next best action, why now, and done when.

If the request does not map cleanly to these steps, use the native planning tool to plan within this workflow's stated scope, invocation lane and approval gates. Report a blocker when those constraints leave no supported path.

## Rules

- One action, not a checklist.
- State-grounded, never generic. Cite the gate, doc, evidence, or file state that drives the pick.
- Return the avoided move, not the easy busywork.
- If no outside truth is entering, the next action is external input, not another internal lap.
- If the gate is already met, the action is to move phase or ship, not add another surface.
- Read-only on the project. `nba` recommends; it does not execute.
- Do not auto-invoke user-only skills. Tell the human when one is the next move.

## Verification

Before finishing:

1. The recommendation cites the state it read.
2. There is exactly one next action.
3. The action has a clear "done when" observable.
4. A reader can tell why this action beats the other visible options.

## Guardrails

- DO NOT execute the recommended action during this advisory pass.
