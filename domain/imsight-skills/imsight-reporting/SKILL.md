---
name: imsight-reporting
description: Use when explicitly invoking imsight-reporting, routing from another Imsight skill, or using Imsight context to produce a daily or weekly work report from Git history, uncommitted changes, nested repositories, research-topic artifacts, build records, specifications, or a project's own reporting instructions.
metadata:
  skill_invocation_notation: "Top-level skill entrypoints use SKILL.md. Parent-scoped subskill entrypoints use SKILL-MAIN.md and are loaded explicitly through their parent; nested SKILL.md is accepted only as legacy input when SKILL-MAIN.md is absent. Skill and subskill entrypoints use bare object paths: `X` invokes skill X and `X->Y->Z` invokes subskill Z. Subcommands use parenthesized components: `X->cmd()` invokes a direct subcommand, `X->Y->cmd()` invokes a subcommand of subskill Y, and `X->parent()->child()` invokes child subcommand child exposed by parent subcommand parent. Intermediate subcommands act as object generators. Forms such as `X()` and `X->Y()` are invalid for skill or subskill entrypoints."
---

# Imsight Reporting

## Overview

Turn repository activity and project evidence into a clear, readable daily or weekly work report for stakeholders who did not follow the implementation and will not open the repository. By default, work interactively: inspect evidence first, present a concise goal-ranked list of important changes for the user to pick and discuss, then draft and revise on demand. Automate selection and draft directly only when the user asks you to decide on your own or runs an unattended workflow. Instead of checking off a rigid writing recipe, internalize the reporting mentality in [references/reporting-principles.md](references/reporting-principles.md) and apply those principles directly while selecting focus, weighing evidence, drafting, and revising.

## When to Use

- Use for a daily report, day log, stand-up summary, or end-of-day progress update grounded in repository and project evidence.
- Use for a weekly report, sprint summary, or multi-day period recap that synthesizes outcomes across days and repositories.
- Use when the report must follow a project's own reporting guide, section layout, language, or terminology while keeping claims honest and readable for external stakeholders.
- Do not use for release notes, raw changelogs, commit-by-commit digests, time sheets, or engineering audit dumps unless the user explicitly asks for an audit view.

## Workflow

When this skill is invoked, execute the following steps in order.

1. **Resolve the reporting context and mode**. Identify the target date or period, timezone, repository scope, requested language, output destination, and execution mode (interactive by default; automated only when requested). See **Interactive Reporting Loop**.
2. **Select a subcommand** from **Subcommands**. Use `write-day-log()` for one day, `write-week-report()` for a multi-day period, or `help()` when no actionable reporting request is given.
3. **Load the project report contract**. Check for the project's own reporting instructions and honor its structure, section order, language, naming, and terminology. See **Project Report Contract**.
4. **Internalize the reporting mentality**. Read [references/reporting-principles.md](references/reporting-principles.md) (`r1`–`r9`), remember those principles, and apply them directly while gathering evidence, ranking candidates, drafting, and revising.
5. **Execute the selected subcommand** using **Interactive Reporting Loop** (pitch goal-ranked changes, discuss and align, draft, then update on demand—or run end-to-end when automated mode is requested) and deliver using **Output Contract**, noting the written path if saved.

If the user's request does not map cleanly to these steps, use the native planning tool to build a bounded reporting plan grounded in the project contract, the reporting principles, and the available evidence, then execute the plan.

## Invocation Contract

- Preferred daily form: `$imsight-reporting use write-day-log() to prepare the report for <date>`.
- Preferred weekly form: `$imsight-reporting use write-week-report() for <week>`.
- Automated form: add an explicit delegation instruction such as `make decisions on your own`, `pick the focus yourself`, or `draft directly`.
- Task-only form: `$imsight-reporting <reporting request>` routes to the matching subcommand with the supplied scope and constraints.
- Bare invocation with no actionable task runs `help()`, explaining the reporting mentality, interactive default, automated opt-in, subcommands, contract precedence, and output defaults.

## Subcommands

| Subcommand | Question it answers | Use For | Detail |
| --- | --- | --- | --- |
| `write-day-log` | What happened today, and what should the stakeholder report emphasize? | Gather one day's evidence, align on focus, and write or revise a stakeholder-ready daily report | [commands/write-day-log.md](commands/write-day-log.md) |
| `write-week-report` | Which outcomes and decisions matter in this week's report? | Synthesize a multi-day period by project-relevant outcomes, align on focus, and write or revise a weekly report | [commands/write-week-report.md](commands/write-week-report.md) |
| `help` | Which operation fits this task? | Explain this reporting skill, its mentality principles, interactive workflow, and defaults | This entrypoint |

## Interactive Reporting Loop

Reporting is **interactive by default**. Do not jump straight to a finished report on the first turn unless automated mode is requested.

1. **Inspect first and pitch goal-ranked changes (no draft yet)**. Gather all period evidence and present a concise, scannable candidate menu grouped by major workstream and ranked by relevance to this project's core goal (`r2`). Give each item a short selectable ID (for example `E1`, `H1`, `S1`), state its strongest proof tier (live-verified run or benchmark, implemented code, theoretical/survey note, draft, or stopped early), summarize the completed outcome or key measured result, and flag any period or revision boundaries (such as an external or orphan checkout lagging behind the reporting cutoff, or late work after the prior report's cutoff). Stop and invite the user to pick what to spotlight, compress, or omit, or to ask questions before drafting.
2. **Discuss and align, then draft**. When the user asks follow-up questions about a candidate item (for example, how an infrastructure change helps upcoming experiments), answer concisely from primary artifacts without prematurely writing the report. Once the user confirms the items, depth, and comparison framing, draft and deliver or save the report.
3. **Update on demand**. Treat the delivered report as a living draft during the session. Apply follow-up user edits surgically—dropping or merging sections or comparison arms, changing comparison axes, simplifying or expanding points, adding requested diagrams (prefer standalone SVG assets linked via Markdown image syntax over raw inline `<svg>` so GitHub and Markdown viewers render them reliably), links, English titles, or user-supplied next steps and citations—without rewriting untouched sections unnecessarily. Whenever an edit removes an item, drops an arm, or changes a comparison axis, **propagate the change consistently** across the summary, background, tables (totals, denominators, and highlighted leaders), section numbering, and Next Steps while keeping evidence honesty (`r4`, `r5`, `r7`) intact.

**Automated mode (on request).** Skip the Stage 1 pause and select focus autonomously only when the user explicitly asks you to decide on your own (for example, "make decisions on your own", "pick the focus yourself", "write it directly", or "auto"), supplies an already-complete item list and framing, or runs the skill in an unattended or scheduled context. Even in automated mode, still rank strictly by project goal (`r2`), omit routine developer hygiene (`r1`), and remain ready for on-demand revisions afterward.

## Project Report Contract

A project may declare its own report kinds, filenames, title format, body language, section set and order, table conventions, and terminology rules. Discover that contract before drafting so the report fits its series seamlessly. Precedence runs: user instruction for this report, then the project contract, then this skill's defaults.

A project contract owns shape, section order, and style; it never relaxes evidence honesty, scope precision, or secret exclusion. See [references/project-report-contract.md](references/project-report-contract.md).

## Project Scope

Start from repositories explicitly named by the user, or from the current project root plus project-owned submodules, nested repositories, or external checkouts directly relevant to the period's work. Do not scan unrelated repositories elsewhere on the host. When inspecting an external or orphan checkout whose latest commit predates the reporting cutoff, check whether it needs syncing or note the exact revision boundary covered.

## Output Contract

Follow the language, length, and layout requested by the user, then the project contract. When neither declares a structure, return a concise English report with a dated heading and compact outcome paragraphs (typically three dominant outcomes).

Return the report in chat unless the user asks to save it. When saving to disk, resolve the path in this order:

1. Exact file or directory supplied by the user.
2. Filename and directory pattern declared by the project contract.
3. `$IMSIGHT_SKILL_OUTPUT_DIR/daylog/<artifact-name>` when that variable is set.
4. `<project-dir>/tmp/daylog/<artifact-name>` by default.

Default filenames are `YYYY-MM-DD.md` for daily reports and `YYYY-Www.md` for weekly reports (ISO week of the period's start) unless the project contract specifies another pattern. Read an existing report before revising it so accurate manual content is preserved.

## Guardrails

- DO NOT draft a full report before presenting goal-ranked candidates and aligning with the user, unless the user explicitly asks you to decide on your own, supplies the exact scope, or invokes an automated run.
- DO NOT leave stale totals, denominators, table highlights, summary claims, or section numbering out of sync after an on-demand revision.
- DO NOT report routine developer hygiene—unit tests, test counts, lint, typecheck, docs builds, spec validation, or internal code-debt scores—as management progress unless the user explicitly asks for an engineering audit.
- DO NOT present a commit-by-commit inventory, file list, or concatenation of daily reports as the report.
- DO NOT claim completion, validation, or higher-level research goals from proposals, draft files, or low-level building blocks alone.
- DO NOT expose repository paths, function names, commit hashes, issue IDs, credentials, private endpoints, or personal data in external-facing report prose unless requested.
- DO NOT ignore a project report contract's declared section order, body language, or terminology, and do not let a contract weaken evidence honesty or secret exclusion.
