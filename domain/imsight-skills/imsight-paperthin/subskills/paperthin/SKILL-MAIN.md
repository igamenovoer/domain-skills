---
name: paperthin
disable-model-invocation: true
description: "Use when the user explicitly invokes the Paperthin alias with a freeform goal."
metadata:
  skill_invocation_notation: "Top-level skill entrypoints use SKILL.md. Parent-scoped subskill entrypoints use SKILL-MAIN.md and are loaded explicitly through their parent; nested SKILL.md is accepted only as legacy input when SKILL-MAIN.md is absent. Skill and subskill entrypoints use bare object paths: `X` invokes skill X and `X->Y->Z` invokes subskill Z. Subcommands use parenthesized components: `X->cmd()` invokes a direct subcommand, `X->Y->cmd()` invokes a subcommand of subskill Y, and `X->parent()->child()` invokes child subcommand child exposed by parent subcommand parent. Intermediate subcommands act as object generators. Forms such as `X()` and `X->Y()` are invalid for skill or subskill entrypoints."
---

# paperthin

## Overview

Hand the person's request to `imsight-paperthin->re0-workflow`, unchanged, and add nothing of its own.

## Goal

Someone who has never read this suite's catalog invokes `imsight-paperthin->paperthin` with what they want, and that is enough. This skill is only a name for that door: every behavior (reading the intent, choosing and ordering the skills, showing the order, running it and stopping where a person must act) belongs to `re0-workflow`. It is user-invoked because it exists for a person to type; the model reaches `re0-workflow` directly, so a second model-facing entry with the same triggers would only split them.

## Workflow

1. Invoke sibling subskill `imsight-paperthin->re0-workflow` (load `../re0-workflow/SKILL-MAIN.md`), passing the person's request word for word as the stated intent, and pass along whatever they attached (files, pasted text). If they invoked `imsight-paperthin->paperthin` with nothing after it, say so in the handoff ("no request given"); asking for the intent is the router's job.

If the request does not map cleanly to these steps, use the native planning tool to plan within this workflow's stated scope, invocation lane and approval gates. Report a blocker when those constraints leave no supported path.

## Rules

- Forward only: plan, select, order or run nothing here, and call no other skill. Everything after the hand-off is `re0-workflow`'s.
- Never shorten, rephrase, translate or complete the request; the router reads the person's own words.
- Whether `imsight-paperthin->re0-workflow` is present is checked at `../re0-workflow/SKILL-MAIN.md` before forwarding, never tried as a second call; when it is missing, stop and say so. Never stand in for it with a plan of your own.
- When the forward call fails, report that failure as it came back and run nothing else.
- `re0-workflow` never routes back here, so the hand-off cannot loop.

## Verification

Before finishing:

1. Exactly one sibling handoff ran, to `imsight-paperthin->re0-workflow` (`../re0-workflow/SKILL-MAIN.md`), carrying the request as typed; or, when `../re0-workflow/SKILL-MAIN.md` was missing, none ran and the person was told so.
2. Nothing else ran from this skill; the report the person sees is the router's.

## Guardrails

- DO NOT rewrite the user's request before handing it to the workflow router.
