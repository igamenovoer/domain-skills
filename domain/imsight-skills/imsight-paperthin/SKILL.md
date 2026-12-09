---
name: imsight-paperthin
description: Use when the user explicitly invokes imsight-paperthin to run Paperthin's recursive self-improvement and restraint-first skills across depth, breadth, coil, and mesh workflows, intent-to-skill planning, artifact cleanup, auditing, or git and release helpers. Do not invoke implicitly without an explicit imsight-paperthin request.
metadata:
  skill_invocation_notation: "Top-level skill entrypoints use SKILL.md. Parent-scoped subskill entrypoints use SKILL-MAIN.md and are loaded explicitly through their parent; nested SKILL.md is accepted only as legacy input when SKILL-MAIN.md is absent. Skill and subskill entrypoints use bare object paths: `X` invokes skill X and `X->Y->Z` invokes subskill Z. Subcommands use parenthesized components: `X->cmd()` invokes a direct subcommand, `X->Y->cmd()` invokes a subcommand of subskill Y, and `X->parent()->child()` invokes child subcommand child exposed by parent subcommand parent. Intermediate subcommands act as object generators. Forms such as `X()` and `X->Y()` are invalid for skill or subskill entrypoints."
---

# Imsight Paperthin

## Overview

Use this manual entrypoint to access all 44 upstream Paperthin skills bundled as parent-scoped subskills under `subskills/`. Each subskill preserves Paperthin's teachings, verification contracts, references, and scripts, with Imsight discovery metadata, workflow formatting, and path and sibling-routing adaptations.

## When to Use

Use this skill only when the user explicitly invokes `$imsight-paperthin`, asks for `imsight-paperthin` by name, or specifies a subskill path such as `imsight-paperthin->re0` or `imsight-paperthin->re0-workflow`.

Do not trigger it automatically for generic coding, documentation, review, or git requests when the user has not explicitly invoked `imsight-paperthin`.

## Workflow

When this skill is invoked, execute the following steps in order.

1. **Confirm explicit invocation and capture the request**. Read the user's stated goal, named subskill, or attached context.
2. **Choose the route** from **Subcommands** or **Subskills**.
   - If no subskill and no actionable task are provided, or `help()` is requested, handle `help` from this entrypoint.
   - If the user names a specific subskill (for example `imsight-paperthin->sip` or `imsight-paperthin->debloat`), select that subskill directly.
   - If the user provides an open-ended goal without naming a subskill (or invokes `imsight-paperthin->paperthin`), route to `imsight-paperthin->re0-workflow` so it decomposes requirements, checks the plan, and enforces approval and lane boundaries.
3. **Check the subskill invocation lane**. Subskills marked `user` in **Subskills** carry `disable-model-invocation: true` and `policy.allow_implicit_invocation: false`; treat them as human-invoked only when another subskill would otherwise chain into them.
4. **Load only the selected subskill**. Open the chosen `subskills/<subskill>/SKILL-MAIN.md` and only the local `references/` or `scripts/` files it requires, then follow its workflow, rules, and verification contract directly.
5. **Resolve sibling routes and script paths within this skill root**. Load sibling subskills from `subskills/<sibling>/SKILL-MAIN.md`, hand off user-only siblings as `imsight-paperthin-><sibling>`, and invoke bundled Node scripts from `<imsight-paperthin-dir>/subskills/<subskill>/scripts/`.
6. **Return the subskill's contract output** along with its verification checks and any human handoffs.

If the user's task does not map cleanly to these steps, use your native planning tool to build a step-by-step plan from the bundled subskills, invocation lanes, and constraints in this skill, then execute the plan.

## Invocation Contract

- Direct subskill invocation: `imsight-paperthin-><subskill>` (for example `imsight-paperthin->re0`, `imsight-paperthin->re0-workflow`, `imsight-paperthin->sip`).
- Goal-first invocation: `$imsight-paperthin <goal>` routes to `imsight-paperthin->re0-workflow` to select, verify, and run the applicable subskills.
- Help invocation: `imsight-paperthin->help()` or bare `$imsight-paperthin` with no task summarizes this skill and lists the subskills below.

## Subcommands

| Subcommand | Question it answers | Use For | Load |
| --- | --- | --- | --- |
| `help` | Which operation fits this task? | Explain this skill and list bundled Paperthin subskills by perspective and lane | This entrypoint |

## Subskills

Paperthin organizes its 44 subskills along two axes: cardinality (one artifact vs. many) and time (now vs. across iterations). `Lane` indicates whether sibling workflows may run the subskill (`model`) or must hand it to the human (`user`).

### Depth (One Artifact, Now)

| Subskill | Question it answers | Lane | When to Route Here | Load |
| --- | --- | --- | --- | --- |
| `aim` | What is the user trying to accomplish with the supplied material? | `model` | Route here when raw files, pastes, or transcripts arrive with an underspecified request and you need to infer and confirm the user's likely objective first. | [subskills/aim/SKILL-MAIN.md](subskills/aim/SKILL-MAIN.md) |
| `autobahn` | How can the permitted remainder of this task proceed within an agreed scope? | `model` | Route here when a task mixes safe work with guardrail-adjacent elements that should be carved out into a visible descope ledger before running the clean remainder in isolation. | [subskills/autobahn/SKILL-MAIN.md](subskills/autobahn/SKILL-MAIN.md) |
| `crossthink` | Which mechanisms from other fields reveal additional approaches? | `model` | Route here when all candidate approaches collapse into variations of the same bottleneck and you need structural mechanisms borrowed from distant domains. | [subskills/crossthink/SKILL-MAIN.md](subskills/crossthink/SKILL-MAIN.md) |
| `debloat` | Which excess can be removed while preserving meaning and behavior? | `model` | Route here when accurate, up-to-date prose or code carries filler, repetition, or excess verbosity that should be trimmed without changing semantics or behavior. | [subskills/debloat/SKILL-MAIN.md](subskills/debloat/SKILL-MAIN.md) |
| `dedash` | Which prose dashes should be replaced while preserving legitimate uses? | `user` | Route here when the user wants a script-assisted pass to remove em and en dashes used inside running prose while preserving hyphens, ranges, and label separators. | [subskills/dedash/SKILL-MAIN.md](subskills/dedash/SKILL-MAIN.md) |
| `dedot` | Which middle dots in this Korean text need revision? | `user` | Route here when the user wants a per-occurrence review of Korean middle dots (`U+00B7`) to propose fixes for improper list or qualifier joins while keeping protected contexts. | [subskills/dedot/SKILL-MAIN.md](subskills/dedot/SKILL-MAIN.md) |
| `deid` | Which personal or organizational identifiers need replacement in this artifact? | `model` | Route here when sensitive identifiers belonging to a specific person or organization must be located in a shared artifact or git history and replaced with role placeholders. | [subskills/deid/SKILL-MAIN.md](subskills/deid/SKILL-MAIN.md) |
| `demock` | Which production paths report success without doing the real work? | `model` | Route here when production code paths may contain stubs, test doubles, silent fallbacks, or placeholders that fabricate success instead of calling real dependencies. | [subskills/demock/SKILL-MAIN.md](subskills/demock/SKILL-MAIN.md) |
| `detool` | Which incidental tool names make this durable artifact unnecessarily specific? | `model` | Route here when durable documentation embeds transient brand, model, vendor, or CLI names where the underlying mechanism should be stated instead. | [subskills/detool/SKILL-MAIN.md](subskills/detool/SKILL-MAIN.md) |
| `elon` | Which requirements or commitments should be questioned before optimizing them? | `model` | Route here when a spec, backlog, process, or set of commitments should be audited in Musk's fixed five-step order before deleting, simplifying, accelerating, or automating parts. | [subskills/elon/SKILL-MAIN.md](subskills/elon/SKILL-MAIN.md) |
| `factchk` | Which factual claims are supported by independent sources? | `model` | Route here when factual assertions about the world need bidirectional verification against external sources before shipping. | [subskills/factchk/SKILL-MAIN.md](subskills/factchk/SKILL-MAIN.md) |
| `hate` | What is this plan's strongest objection and cheapest falsifying experiment? | `user` | Route here when the user wants an adversarial strike against a plan or design to surface its single load-bearing flaw and the cheapest falsifying experiment. | [subskills/hate/SKILL-MAIN.md](subskills/hate/SKILL-MAIN.md) |
| `macrothink` | What do independent fresh reads reveal about this direction? | `user` | Route here when the user wants a read-only sanity check against tunnel vision using multiple unprimed fresh reads that report divergence first. | [subskills/macrothink/SKILL-MAIN.md](subskills/macrothink/SKILL-MAIN.md) |
| `mandela` | Does this evaluation rely on independent ground truth? | `model` | Route here when a benchmark, metric, A/B check, or validation harness must be audited for ground-truth leakage or self-confirming bias. | [subskills/mandela/SKILL-MAIN.md](subskills/mandela/SKILL-MAIN.md) |
| `modelchk` | Which model capability and reasoning effort are sufficient for this task? | `model` | Route here when choosing the lowest sufficient capability tier and reasoning effort for a task before committing compute or model budget. | [subskills/modelchk/SKILL-MAIN.md](subskills/modelchk/SKILL-MAIN.md) |
| `re0` | How should this artifact read in its current best form? | `model` | Route here when a repeatedly patched file or document has accumulated drift and needs to be redrafted cleanly as if written from scratch for its current state. | [subskills/re0/SKILL-MAIN.md](subskills/re0/SKILL-MAIN.md) |
| `re0-git` | How do I revise the requested commit history for handoff? | `user` | Route here when the user wants to rewrite finished commit messages for handoff, insert a late commit by timestamp, or drop unwanted commits on a linear branch via `rebuild.mjs`. | [subskills/re0-git/SKILL-MAIN.md](subskills/re0-git/SKILL-MAIN.md) |
| `re0-merge` | Should this external contribution be completed and landed? | `user` | Route here when the user wants to review, complete, credit, and fast-forward-land an external pull request according to suite standards. | [subskills/re0-merge/SKILL-MAIN.md](subskills/re0-merge/SKILL-MAIN.md) |
| `re0-order` | What ordering rule should this list consistently follow? | `model` | Route here when items in a list, table, catalog, or section sequence have fallen out of order and must be rearranged under one explicit ordering rule without editing item wording. | [subskills/re0-order/SKILL-MAIN.md](subskills/re0-order/SKILL-MAIN.md) |
| `re0-release` | Is this repository ready for the requested release? | `user` | Route here when the user is ready to run the end-to-end release checklist, verify release notes with `notes.mjs`, tag, and ship a repository release. | [subskills/re0-release/SKILL-MAIN.md](subskills/re0-release/SKILL-MAIN.md) |
| `re0-squash` | How do I perform the explicitly requested full history replacement? | `user` | Route here when the user explicitly intends to collapse a repository's entire history into one signed commit and recreate its GitHub remote after full loss audit. | [subskills/re0-squash/SKILL-MAIN.md](subskills/re0-squash/SKILL-MAIN.md) |
| `re0-style` | Which changes bring this code into the repository's existing style? | `model` | Route here when code changes need formatting, lint fixes, and convention alignment strictly matching the host repository's existing style without altering behavior. | [subskills/re0-style/SKILL-MAIN.md](subskills/re0-style/SKILL-MAIN.md) |
| `readback` | What does the user's instruction actually require? | `model` | Route here when an instruction is ambiguous, bundled, or high-stakes and must be restated and verified against context before starting substantive work. | [subskills/readback/SKILL-MAIN.md](subskills/readback/SKILL-MAIN.md) |
| `scopechk` | Does this proposed item belong in the target's existing scope? | `model` | Route here when checking whether a proposed skill, module, rule, or doc addition belongs inside a target repository's or document's already-written scope. | [subskills/scopechk/SKILL-MAIN.md](subskills/scopechk/SKILL-MAIN.md) |
| `shower` | What does a fresh reader find unclear in this artifact? | `model` | Route here when an artifact needs a zero-context cold read in a fresh sub-session to expose blind spots accumulated during the authoring conversation. | [subskills/shower/SKILL-MAIN.md](subskills/shower/SKILL-MAIN.md) |
| `sip` | Does the completed artifact pass the applicable closing checks? | `model` | Route here immediately after creating or editing an artifact to run the suite's closing clarity, truth, consistency, portability, and cleanup taste-test pipeline. | [subskills/sip/SKILL-MAIN.md](subskills/sip/SKILL-MAIN.md) |
| `whychk` | Which assumption in this decision still needs the decider's explanation? | `user` | Route here right after choosing an option when the user wants an outsider to challenge the weakest gap in the choice until the decider defends it in their own words. | [subskills/whychk/SKILL-MAIN.md](subskills/whychk/SKILL-MAIN.md) |

### Breadth (Many Artifacts, Now)

| Subskill | Question it answers | Lane | When to Route Here | Load |
| --- | --- | --- | --- | --- |
| `re0-import` | Where does this supplied material belong in the existing knowledge base? | `user` | Route here when the user hands over notes, links, dumps, or corrections to file into an existing knowledge base according to that base's own routing rules and grammars. | [subskills/re0-import/SKILL-MAIN.md](subskills/re0-import/SKILL-MAIN.md) |
| `re0-readme` | Do the README, agent instructions and manifests describe the repository accurately? | `model` | Route here when auditing or rewriting a repository's `README.md`, `AGENTS.md`, and package or plugin manifests so each surface matches its reader and repository identity. | [subskills/re0-readme/SKILL-MAIN.md](subskills/re0-readme/SKILL-MAIN.md) |
| `re0-upgrade` | How do I update the selected standalone Paperthin installation? | `user` | Route here when the user wants to inspect, migrate, or refresh a standalone upstream `LilMGenius/paperthin` `skills.sh` or plugin installation. | [subskills/re0-upgrade/SKILL-MAIN.md](subskills/re0-upgrade/SKILL-MAIN.md) |
| `ssotize` | Where should this duplicated fact have its canonical home? | `model` | Route here when the same fact, rule, or specification is duplicated or drifting across multiple files or platforms and should be consolidated into one canonical source with references. | [subskills/ssotize/SKILL-MAIN.md](subskills/ssotize/SKILL-MAIN.md) |
| `ssotize-local` | How can these identical filesystem copies share one verified identity? | `model` | Route here when consumers require identical bytes at multiple local filesystem paths and duplicate files or trees should be unified via verified hardlinks, symlinks, junctions, or bind mounts. | [subskills/ssotize-local/SKILL-MAIN.md](subskills/ssotize-local/SKILL-MAIN.md) |

### Coil (One Project, Across Iterations)

| Subskill | Question it answers | Lane | When to Route Here | Load |
| --- | --- | --- | --- | --- |
| `backprop` | Which source instructions should change after this lesson? | `model` | Route here after a correction or failed run when the lesson must be fed back through the docs, rules, or skills that produced the mistake and then cleaned up in fixed order. | [subskills/backprop/SKILL-MAIN.md](subskills/backprop/SKILL-MAIN.md) |
| `nba` | What is the single most useful next action in the current project state? | `model` | Route here when live project state has multiple open threads or sits between phases and you need a single highest-leverage next action rather than a list of options. | [subskills/nba/SKILL-MAIN.md](subskills/nba/SKILL-MAIN.md) |
| `paperthin` | How do I route this freeform goal into the Paperthin workflow? | `user` | Route here when the user invokes the short alias `imsight-paperthin->paperthin` with a freeform goal to forward verbatim to `imsight-paperthin->re0-workflow`. | [subskills/paperthin/SKILL-MAIN.md](subskills/paperthin/SKILL-MAIN.md) |
| `re0-loop` | How do I run the next verified build-and-learning cycle? | `model` | Route here to drive a multi-lap build, real-surface verification, memo, and restart cycle where lessons accumulate and weak code is freely discarded. | [subskills/re0-loop/SKILL-MAIN.md](subskills/re0-loop/SKILL-MAIN.md) |
| `re0-memo` | Which portable lessons should carry into the next cycle? | `model` | Route here after a completed or failed cycle to extract generalized lessons, anti-patterns, quality gates, and owner placements for the next iteration. | [subskills/re0-memo/SKILL-MAIN.md](subskills/re0-memo/SKILL-MAIN.md) |
| `re0-plan` | How do I prepare the next iteration's plan? | `user` | Route here before starting a new `re0-loop` cycle when the user wants to open and immediately seed an iteration folder under `.re0/iteration/`. | [subskills/re0-plan/SKILL-MAIN.md](subskills/re0-plan/SKILL-MAIN.md) |
| `re0-tutorial` | How can I practice this skill through a graded exercise? | `user` | Route here when the user wants a graded three-level hands-on exercise for practicing a Paperthin skill with private local attempt records. | [subskills/re0-tutorial/SKILL-MAIN.md](subskills/re0-tutorial/SKILL-MAIN.md) |
| `re0-watch` | Is this running job healthy, stalled or ready for human attention? | `user` | Route here when monitoring a long-running background or agent job across wakes to distinguish healthy silence from stalls and alert before proposing recovery. | [subskills/re0-watch/SKILL-MAIN.md](subskills/re0-watch/SKILL-MAIN.md) |
| `re0-work` | Which parts of this work should restart from a clean foundation? | `model` | Route here mid-project when accumulated implementation has gone stale and the work should restart cleanly from v0 while archiving the old line and keeping only proven lessons. | [subskills/re0-work/SKILL-MAIN.md](subskills/re0-work/SKILL-MAIN.md) |
| `re0-workflow` | Which approved sequence of skills serves this goal? | `model` | Route here when a stated goal spans multiple capabilities or the user does not name a specific subskill and needs an audited, approval-gated execution graph. | [subskills/re0-workflow/SKILL-MAIN.md](subskills/re0-workflow/SKILL-MAIN.md) |
| `recap0` | What changed while I was away, and what needs my decision? | `model` | Route here when a user returns after time away and needs a live-state briefing on what changed, what requires their decision, and what new terms mean. | [subskills/recap0/SKILL-MAIN.md](subskills/recap0/SKILL-MAIN.md) |

### Mesh (Many Minds, Across Rounds)

| Subskill | Question it answers | Lane | When to Route Here | Load |
| --- | --- | --- | --- | --- |
| `multithink` | Which findings are supported across these independent reviews? | `user` | Route here when multiple independent reviews of the same artifact or question have already been collected and must be adjudicated strictly by cited evidence with byte-preserved originals. | [subskills/multithink/SKILL-MAIN.md](subskills/multithink/SKILL-MAIN.md) |

## Guardrails

- DO NOT invoke this skill unless the user explicitly names `imsight-paperthin`.
- DO NOT load all 44 subskills at once; load only the selected subskill's `SKILL-MAIN.md` and the local resources it needs.
- DO NOT auto-invoke a `user`-lane subskill from another subskill's workflow when the user did not explicitly request it.
- DO NOT resolve Paperthin sibling calls through external host slash commands or top-level Skill tool names; route them to `subskills/<sibling>/SKILL-MAIN.md`.
- DO NOT execute bundled subskill scripts against the wrong working directory without qualifying their `subskills/<subskill>/scripts/` path.
