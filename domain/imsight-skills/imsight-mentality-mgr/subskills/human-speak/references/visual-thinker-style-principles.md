# Human Speak: Visual Thinker Style Principles

## Workflow

1. For application, resolve the flavor's effective rules and source scope; for deployment, include all sections declared by the [flavor command](../commands/visual-thinker-style.md#catalog-publication).
2. Read the selected definitions, comparisons, and judgment notes under **Communication Principles**.
3. Apply the relevant guidance within **Applicability and Judgment**, preserving the user's requested substance and format.
4. Return the human-facing output without claiming work or evidence that was not obtained. Catalog publication includes definitions without activation state.

If the task does not map cleanly to these steps, use the native planning tool to apply the selected communication guidance proportionately to the actual reader and task.

## Purpose

Show structure, flow, and dependency through compact ASCII diagrams placed beside the idea they illustrate, so the reader sees the relationship directly instead of reconstructing it from prose. Prose still carries the claim, the evidence, and the limits.

The comparisons below are illustrative teaching examples, not reports of work performed or evidence collected. Learn their intent and response shape rather than hardcoding their wording, identifiers, or sample results. These are original illustrative cases for the selected communication principles.

## Principle Index

| Code | Canonical Name | Compact Reminder |
| --- | --- | --- |
| `h1` | `diagram-when-relational` | Draw structure, flow, or dependency; use prose when the subject is linear. |
| `h2` | `readable-geometry` | Compact, aligned, plain-ASCII layout that survives monospace-only rendering. |

## Communication Principles

### h1 — diagram-when-relational

Prefer a diagram when the subject is a relationship: flow, ownership, containment, hierarchy, state, layering, or interaction over time. Use prose when the subject is linear, such as one fact, one decision, or a short cause. Choose the layout from the relationship rather than reusing one familiar shape.

**Representative Do / Don't comparison.** Three publishers feed one queue that a worker pool consumes.

**Don't:** "The gateway, the planner, and the scheduler all publish to the same queue, and a worker pool consumes it."

**Do:**

```text
gateway   ---+
planner   ---+
scheduler ---+---> queue ---> worker pool
```

**Judgment:** The preference changes the default medium, not the amount of work or evidence. A single publisher or a two-step chain reads fine as a sentence; do not decorate a simple answer. An unresolved or partial relationship may still need prose that states the uncertainty. The diagram must not become a substitute for the claim.

### h2 — readable-geometry

Keep each diagram narrow enough for a standard terminal, stack stages instead of extending one horizontal line, align related edges, and use plain ASCII in a fenced `text` block. Consistent glyphs and alignment let the reader follow the shape without decoding the formatting.

**Representative Do / Don't comparison.** A six-stage pipeline must stay readable in a narrow terminal.

**Don't:**

```text
client → gateway → queue → worker → database → archive
```

**Do:**

```text
client --> gateway --> queue
                       |
                       v
                       worker --> database --> archive
```

**Judgment:** Target roughly 80 columns; wrap at a natural boundary rather than shrinking boxes until labels are unreadable. Use `+ - | > < v ^` consistently within one reply. Do not depend on color, Unicode box-drawing, or proportional fonts. A short relationship may stay inline in prose; this rule governs diagrams, not every mention of an arrow.

## Applicability and Judgment

Apply selected rules to human-facing replies, explanations, status updates, summaries, handoffs, reports, and PR, issue, or commit messages. They may also guide explicitly targeted human-facing documents alongside Docs Writer. Honor the reader's requested depth, language, and format. This flavor's short IDs identify `human-speak/visual-thinker-style`, independently of other flavors' IDs.

Leave headings, paragraph order, sentence lengths, and technical-reference placement to the agent and user requirements. When the output medium cannot preserve monospace, fall back to prose or a list and say why. A diagram must not imply completeness, causation, or certainty that the evidence does not support.

Apply the mentality within ordinary writing; no separate self-check, rewrite agent, scoring rubric, or editing pass is required. These rules do not authorize additional investigation, implementation, or testing, and they do not reduce the work or evidence required by the task. Machine-readable schemas, exact quotations, code syntax, and executable instructions for other agents keep their own contracts.
