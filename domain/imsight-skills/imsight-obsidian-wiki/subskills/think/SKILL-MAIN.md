---
name: think
description: "Use when the user requests a reasoning review of a consequential or ambiguous Obsidian wiki decision, its assumptions, or tradeoffs."
metadata:
  skill_invocation_notation: "Top-level skill entrypoints use SKILL.md. Parent-scoped subskill entrypoints use SKILL-MAIN.md and are loaded explicitly through their parent; nested SKILL.md is accepted only as legacy input when SKILL-MAIN.md is absent. Skill and subskill entrypoints use bare object paths: `X` invokes skill X and `X->Y->Z` invokes subskill Z. Subcommands use parenthesized components: `X->cmd()` invokes a direct subcommand, `X->Y->cmd()` invokes a subcommand of subskill Y, and `X->parent()->child()` invokes child subcommand child exposed by parent subcommand parent. Intermediate subcommands act as object generators. Forms such as `X()` and `X->Y()` are invalid for skill or subskill entrypoints."
---

# Think

## Overview

Scale the ten stages to the novelty, stakes, uncertainty, and reversibility of the decision. Return a concise recommendation with supporting evidence.

## When to Use

Use for vault decisions. A deterministic health check belongs to `imsight-obsidian-wiki->wiki-lint`.

## Workflow

1. Establish an evidence frame and use **The ten stages** at the depth warranted by the decision.
2. Follow **Verification discipline** and return the concise **Output shape**.

For a freeform task, use the native planning tool to plan and execute steps within this workflow's scope and constraints.

## Review scope

This skill is read-only. It may inspect available evidence, but it does not
edit files, execute a vault mutation, commit Git, or publish anything. If the
CREATE stage recommends a change, compose with the appropriate mutation skill
after the user authorizes that operation.

## Establish an evidence frame

Before the loop, separate:

- **Observed:** directly supported by an input, source, test, or measurement.
- **Inferred:** a conclusion drawn from observations; state the bridge.
- **Unknown:** missing evidence that could change the decision.
- **Preference:** a user or designer choice, not a factual claim.

Attach citations or concrete locators when sources exist. Never fabricate a
quotation, locator, test result, consensus, or confidence level.

## The ten stages

### 1. OBSERVE: external

Read the actual inputs, current state, constraints, failures, and prior work.
Distinguish what was inspected in full from what was sampled or assumed.

### 2. OBSERVE: internal

Name the biases most likely to distort this decision: anchoring, ownership,
novelty, familiarity, urgency, sunk cost, confirmation, or a desired verdict.
Recalibrate confidence to the evidence available.

### 3. LISTEN

Recover the user's intent, success condition, constraints, and unstated stakes.
Attend to error messages, dissent, edge cases, and affected voices. Ask only
questions whose answers could materially change the outcome.

### 4. THINK

Reduce the problem to invariants, alternatives, tradeoffs, and failure modes.
Prefer the smallest reversible test that could disprove the leading hypothesis.
Treat failure behavior as part of the specification.

### 5. CONNECT: lateral

Look for the same structure in adjacent components or another domain. Use an
analogy only when its mapped similarities and limits are explicit.

### 6. CONNECT: system

Trace upstream inputs, downstream consumers, ownership, state boundaries,
interfaces, and recovery paths. Check whether a locally sound decision creates
an integration failure elsewhere.

### 7. FEEL

Consider the user's cognitive load, emotional state, accessibility, trust, and
error-recovery experience. Treat intuition as a signal to investigate, never as
a substitute for evidence.

### 8. ACCEPT

State constraints, uncertainty, contradictory evidence, and unfavorable
findings plainly. Do not inflate a score, soften a material risk to please the
user, or mistake agreement for correctness. Present the strongest reasonable
counterargument to the preferred conclusion.

### 9. CREATE

Produce the smallest useful artifact: a recommendation, decision record,
experiment, draft, review, or handoff. Mark assumptions and unresolved risks.
Do not mutate state under this skill.

### 10. GROW

Define what feedback or measurement should update the decision, when to revisit
it, and what lesson is reusable. Saving the lesson is a separate explicit
operation composed with `imsight-obsidian-wiki->save`.

## Verification discipline

Before calling the work complete:

1. Test the highest-risk claim or clearly state why it remains untested.
2. Seek disconfirming evidence, not only supporting examples.
3. Match verification effort to blast radius and reversibility.
4. Report actual commands, sources, artifacts, or observations used.
5. Separate a passing check from broader correctness it does not establish.
6. Give confidence as a calibrated qualitative judgment with reasons, not as a
   decorative percentage.

## Output shape

Adapt the headings to the task, but preserve these outcomes:

```markdown
## Decision
<recommendation or artifact>

## Evidence
<observed facts and important inferences>

## Counterargument and risks
<strongest alternative, contradictions, unknowns>

## Verification
<checks performed and checks still needed>

## Growth loop
<feedback signal, revisit condition, reusable lesson>
```

For a trivial, reversible lookup or typo, skip the formal loop. For a
consequential decision, loop back whenever a later stage exposes a missing
observation or misunderstood requirement.

## Guardrails

- DO NOT implement the recommendation during the review.
