# Write Day Log

## Workflow

When this subcommand is invoked, execute the following steps in order.

1. **Resolve the day boundary, scope, and mode**. Fix the requested date, timezone, repositories, and execution mode (interactive by default; automated only when requested). See **Scope and Evidence** and parent **Interactive Reporting Loop**.
2. **Load the project report contract**. Re-read the project's reporting instructions so filename, title, language, section layout, and terminology match the series. See [Project Report Contract](../references/project-report-contract.md).
3. **Identify the manager's questions**. Use the project goal and the last known state of progress to decide what a manager would want to learn today. See **Manager Questions and Today's Work**.
4. **Inspect the day's evidence**. Read commits across branches, uncommitted and untracked work, and authoritative non-Git run or validation records. See **Scope and Evidence**.
5. **Present the questions alongside today's work**. Show the ranked, ID-labeled proposals described below. By default, pause for the user to pick, compress, omit, or discuss them before drafting. Skip the pause when the user has supplied the exact focus, delegated selection, or requested an automated run.
6. **Draft around the selected answers**. Apply the nine [Reporting Principles](../references/reporting-principles.md) (`r1`–`r9`) and the project's report structure. See **Drafting Posture**.
7. **Deliver or save**. Follow the parent skill's **Output Contract** and report the written path when saved.
8. **Update on demand**. Apply follow-up user revisions surgically and keep summary, tables, numbering, and Next Steps consistent across the report.

If the day's work spans unusual repositories, evidence systems, or audience constraints, use the native planning tool to plan evidence gathering and focus selection within these principles, then execute the plan.

## Manager Questions and Today's Work

The reader is a manager who understands the project's goal and never reads the repository. Before each day log, ask yourself, **“Given the project's goal, what would this manager want to know about our progress?”** Use the conversation, project overview, or previous report to identify the goal, current milestone, and open decisions. Derive specific questions and refine them against today's evidence. A useful question makes sense to someone who has never seen the task list.

Show the user a short list before drafting. Rank questions by how much the answer affects the manager's assessment of progress. Under each question, list the proposed **What we did today** items that help answer it. Give each item a selectable ID, its strongest evidence level, and what the result changes or leaves open.

For example, on a project aiming to automate GPU optimization, a proposal could look like this.

| Manager's question | What we did today | Evidence and significance |
| --- | --- | --- |
| Can the search generate the leading algorithm? | R1 · Found its core algorithm in the automatically generated candidates. | Structural comparison · A researcher identified the match. Automatic selection remains untested. |
| Can the agent turn that algorithm into a competitive implementation on its own? | R2 · Designed a trial that gives the agent the chosen graph without the reference code or hints. | Experiment design · The trial isolates implementation ability. Performance remains unmeasured. |

Use the project's own questions each day. When no pause is needed, show the pairs and continue directly. If the requested output must contain only the report, use the pairs to plan it without adding a selection menu to the deliverable.

## Scope and Evidence

Keep scope bounded to repositories named by the user, the current project root, and directly connected submodules, nested repositories, or external checkouts. Do not double-count commits across worktrees.

When collecting evidence for the day:

- Check all branches within the date window (`git log --all` with explicit `--since`/`--until` timestamps) plus `git status --short`, staged/unstaged diffs, and relevant untracked files.
- Check whether relevant external or orphan checkouts are up to date through the reporting cutoff; sync them if authorized or note the actual revision boundary inspected.
- Inspect authoritative non-Git records—live qualification reports, benchmark outputs, experiment logs, design decisions, and release notes—rather than inferring completion from filenames or timestamps.
- Separate real-world verification (live runs, end-to-end tests, external service checks, profiling, benchmarks) from routine CI checks (unit tests, lint, typecheck) so only decision-relevant proof enters the stakeholder report.

## Drafting Posture

Let the project contract determine whether the day log uses a structured section layout or compact outcome paragraphs, and keep the contract's exact section order and numbering. With [Reporting Principles](../references/reporting-principles.md) active in mind:

- Lead with the answer to each selected question, then give the work and evidence behind it (`r3`, `r4`). A manager skimming just the summary should learn what changed toward the goal. Keep the selection IDs and evidence labels out of the report.
- Keep the explanation self-contained for a stakeholder who will never open the repo (`r1`).
- Hold every claim to its real scope—an enabling runtime mechanism is not the finished research goal (`r5`), and every material number needs its baseline and conditions (`r7`).
- Write directly in clear, natural prose in the target language instead of translating English commit or spec phrasing word-for-word (`r8`).
- During on-demand revisions, propagate scope, metric, or framing changes consistently across the summary, body, tables, and Next Steps while preserving untouched sections.

## Guardrails

- DO NOT draft a full day log before presenting goal-ranked changes and aligning with the user, unless the user explicitly asks you to decide on your own, supplies the exact scope, or invokes an automated run.
- DO NOT leave stale totals, table highlights, or summary claims out of sync after an on-demand revision.
- DO NOT turn a day log into a commit digest, file list, or catalog of missing work.
- DO NOT cite unit-test counts, lint, typecheck, or internal spec checks as report outcomes unless the user explicitly requested an engineering audit.
- DO NOT describe an untracked draft or proposal as verified or completed work.
