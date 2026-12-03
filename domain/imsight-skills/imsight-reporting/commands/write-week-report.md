# Write Weekly Report

## Workflow

When this subcommand is invoked, execute the following steps in order.

1. **Resolve the reporting period and mode**. Fix the inclusive date range, timezone, and execution mode (interactive by default; automated only when requested). See **Period Boundary** and parent **Interactive Reporting Loop**.
2. **Load the project report contract**. Re-read the project's reporting instructions for filename, title, language, section order, and terminology. See [Project Report Contract](../references/project-report-contract.md).
3. **Gather period evidence**. Read all daily reports in the period, check Git and authoritative run/validation records for gaps or newer commits (including relevant external or orphan checkouts), and check the previous weekly report to avoid restating settled background and spot carryover after its cutoff. See **Period Evidence**.
4. **Pitch goal-ranked candidates and align (interactive default)**. Rank what was built, verified live, or studied by relevance to this project's core goal and present a concise ID-labeled selection menu for the user to pick, compress, omit, or discuss before drafting. Skip this pause only when the user explicitly asks you to decide on your own, already fixed the exact scope, or invokes an automated run. See **Goal-Ranked Focus Selection**.
5. **Apply the reporting mentality and draft**. Remember the nine principles in [Reporting Principles](../references/reporting-principles.md) (`r1`–`r9`), follow the user's chosen focus and framing, reconcile superseded daily conclusions to their latest supported state, and synthesize directly by outcome rather than by day.
6. **Deliver or save**. Follow the parent skill's **Output Contract** and state the written path when saved.
7. **Update on demand**. Apply follow-up user revisions surgically and propagate any scope or framing changes consistently across the summary, background, tables, numbering, and Next Steps. See **On-Demand Revision**.

If the period spans unusual milestones, cross-repo workstreams, or stakeholder constraints, use the native planning tool to plan evidence reconciliation and focus selection within these principles, then execute the plan.

## Period Boundary

Default to an ISO week (Monday through Sunday) and state the exact covered dates (and cutoff date if the week is still in progress). When an existing weekly series establishes a convention, advance cleanly from the previous period without gaps or overlaps, and use the project's own week numbering when declared.

## Period Evidence

Treat daily reports as a starting map, not final proof:

1. Read every daily report inside the period.
2. Inspect Git history, uncommitted/untracked changes, and relevant external or nested checkouts for work after the last daily report (confirming whether external checkouts are synced through the cutoff and flagging any revision gap).
3. Verify major claims against stronger records—live qualification reports, benchmark measurements, release tags, and archived decisions—when available.
4. Skim the previous weekly report so already-settled context is not presented as new progress and late work after the prior cutoff is surfaced explicitly as an optional pickup.

## Goal-Ranked Focus Selection

Interactive scoping is the **default first response** before writing a weekly report:

- Group candidates by major workstream and rank them by how directly they advance **this project's stated goal**, not by commit count or chronological recency.
- Assign short selectable IDs (for example `E1`, `E2`, `H1`, `S1`) and separate **what was verified live** from **what was implemented**, **theoretical/survey outputs**, **unrun drafts**, and **stopped-early runs**.
- Call out any scope or checkout boundaries up front (target report path, lagging orphan checkouts, or post-cutoff carryover from the prior week).
- Pause without writing the full report. Answer follow-up questions about candidate items from primary evidence until the user chooses which items to spotlight, compress (for example, folding an upstream repo into a concise bugfix summary), or omit.
- Proceed automatically without pausing only when the user explicitly requests automated decisions (such as "make decisions on your own" or "draft directly"), already supplied the exact items and framing, or runs in a scheduled/unattended mode.

## On-Demand Revision

After delivering or saving the draft, expect iterative refinement rather than treating the report as final:

- Keep edits surgical and leave untouched sections stable.
- Propagate structural or analytical changes across the entire report: when the user drops an experimental arm, restricts comparison axes (for example, within-group only instead of cross-model), removes a metric angle, or merges sections, recompute totals, denominators, table leader highlights, summary bullets, section numbering, and Next Steps so no stale claims remain.
- Honor explicit user additions or format overrides—such as standalone SVG diagrams, external GitHub links, English headings, or user-supplied next steps and citations—without weakening evidence honesty or secret exclusion.

## Guardrails

- DO NOT draft a full weekly report before presenting goal-ranked candidates and aligning with the user, unless automated selection was requested or the user already fixed the scope.
- DO NOT leave stale totals, denominators, table highlights, or summary claims after dropping an arm, section, or framing angle during on-demand revision.
- DO NOT build a weekly report by concatenating or lightly paraphrasing the period's daily reports.
- DO NOT carry forward an earlier daily conclusion that was fixed, replaced, or overturned later in the week without reconciling it to the latest supported state.
- DO NOT give routine upstream maintenance the same prominence as work directly advancing the project's goal.
