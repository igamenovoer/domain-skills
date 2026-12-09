---
name: aim
description: "Use when supplied files, pastes or transcripts leave the user's intended task unclear."
metadata:
  skill_invocation_notation: "Top-level skill entrypoints use SKILL.md. Parent-scoped subskill entrypoints use SKILL-MAIN.md and are loaded explicitly through their parent; nested SKILL.md is accepted only as legacy input when SKILL-MAIN.md is absent. Skill and subskill entrypoints use bare object paths: `X` invokes skill X and `X->Y->Z` invokes subskill Z. Subcommands use parenthesized components: `X->cmd()` invokes a direct subcommand, `X->Y->cmd()` invokes a subcommand of subskill Y, and `X->parent()->child()` invokes child subcommand child exposed by parent subcommand parent. Intermediate subcommands act as object generators. Forms such as `X()` and `X->Y()` are invalid for skill or subskill entrypoints."
---

# aim

## Overview

Read the data and propose the intent behind it, for the user to confirm.

## Goal

Give the user a proposal to confirm, revise, or reject. Never make them compose an answer from scratch: proposing lets them answer yes to an intent they had not yet put into words. If they still have to write that intent themselves, the skill missed.

## Workflow

1. Read every piece of the handed-over data end to end before proposing anything.
2. State the intent you read in one line grounded in what the data shows.
3. Briefly state what you would do next on that intent.
4. Ask only for confirmation: right, wrong, or adjust.

If the request does not map cleanly to these steps, use the native planning tool to plan within this workflow's stated scope, invocation lane and approval gates. Report a blocker when those constraints leave no supported path.

## Rules

- Read before proposing. A proposal without reading is a guess.
- Ground it in the data. Point at what you read, not what you assumed.
- One intent per turn. If two are plausible, propose the likelier and name the other in a clause.
- Confirm, don't compose. If the turn ends with the user assembling a sentence, redo the proposal.
- If the data is too thin to propose from, say so and stop. Do not fall back to asking.

## Verification

The user's next reply is short: a yes, a correction, or a small adjustment. If they had to explain what they wanted from scratch, the proposal was wrong or was a question in disguise.

## Guardrails

- DO NOT propose an intent before reading the supplied material.
