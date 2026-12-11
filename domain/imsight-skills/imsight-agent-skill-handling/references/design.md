---
metadata:
  skill_invocation_notation: "Top-level skill entrypoints use SKILL.md. Parent-scoped subskill entrypoints use SKILL-MAIN.md and are loaded explicitly through their parent; nested SKILL.md is accepted only as legacy input when SKILL-MAIN.md is absent. Skill and subskill entrypoints use bare object paths: `X` invokes skill X and `X->Y->Z` invokes subskill Z. Subcommands use parenthesized components: `X->cmd()` invokes a direct subcommand, `X->Y->cmd()` invokes a subcommand of subskill Y, and `X->parent()->child()` invokes child subcommand child exposed by parent subcommand parent. Intermediate subcommands act as object generators. Forms such as `X()` and `X->Y()` are invalid for skill or subskill entrypoints."
---

# Design Skill

## Workflow

Use this reference to present a self-contained skill design for review in the current chat. Save the design to a file only when the user explicitly asks for one.

1. **Confirm the task and capture intent**. See **Intent Capture**.
2. **Classify the skill type** based on what it must do. See **Skill Type**.
3. **Design the public interface** using the [object-oriented design defaults](skill-layout.md#object-oriented-design-defaults) for choices the user leaves open. Then choose the **Subcommand Structure** that fits the callers and workflow.
4. **Propose a name, description, and role-aware entrypoint layout** that conform to the Imsight skill format. See **Authoring the Proposed Skill**.
5. **Identify the requested output**. Resolve a file location only for a requested saved design. See **Output Contract**.
6. **Draft the overview** in the conversation using **Design Document Template**.
7. **Validate the design** using **Validation**.
8. **Deliver the overview** in chat by default. For a requested file, write the overview once and return its path and a brief summary.

If the user's task does not map cleanly to these steps, use your native planning tool to build a step-by-step plan from the available design guidance and the user's request, then execute the plan.

## Intent Capture

Start by understanding what the user wants the proposed skill to do. If the current conversation already contains a workflow the user wants to capture, extract answers from the conversation history first: the tools used, the sequence of steps, corrections the user made, and input/output formats observed.

Resolve these questions before drafting:

1. What should this skill enable the agent to do?
2. When should this skill be invoked? (user phrases or contexts)
3. What is the expected output format?

If the intent is unclear, make reasonable assumptions, document them in `## Open Questions`, and flag them for the designer.

## Skill Type

Choose the type that best matches the skill's purpose. The type influences how the design is tested and hardened later.

| Type | Description | Example |
| --- | --- | --- |
| Technique | Concrete method with steps to follow | condition-based-waiting |
| Pattern | Way of thinking about problems | flatten-with-flags |
| Reference | API docs, syntax guides, tool documentation | office docs |
| Discipline-enforcing | Rules that agents might rationalize away | TDD, verify-before-completion |

## Subcommand Structure

Default to a **multi-subcommand** skill that includes a `help` subcommand. This shape is general enough to handle procedural workflows, collections of routines, and mixed skills.

Every proposed subskill, subcommand, and callable-operation table must include `Question it answers` immediately after the name or route column. Write one concise question about the user or caller's need for every entry, including helpers, nested parent commands, and `help`, following [Routing-table questions (required)](imsight-skill-style-guide.md#routing-table-questions-required).

Use the **collection-of-routines** flavor when subcommands are peer routines, tools, or functions and their calling order is absent, flexible, or task-specific. Under `## Subcommands Design`, write one plain table.

Use the **complex-procedure** flavor when the skill describes a multi-step procedure, each step may have its own sub-workflow or reference page, and some steps depend on artifacts produced by earlier steps. Under `## Subcommands Design`, split subcommands into:

- `### Helper Subcommands` for lower-level implementation commands called by procedural subcommands.
- `### Procedural Subcommands` for user-facing workflow steps.
- `### Misc Subcommands` for `help` and skill-local shortcuts such as `fast-forward` or `step-by-step`.

For complex-procedure skills, put procedural subcommands in user-facing workflow order within their table, keep helper subcommands out of help output unless promoted, and say `No helper subcommands are currently exposed.` when the helper group is empty.

For reusable sequences across skills, follow [Cross-skill shortcuts](imsight-skill-style-guide.md#cross-skill-shortcuts).

Allow a subcommand to own child subcommands when it represents a command object with scoped operations. Record the immediate parent, full invocation chain, child detail page, inherited context, containing resource owner, and the parent's terminal behavior. In `X->parent()->child()`, treat `parent()` as an object generator and `child()` as the invoked leaf; do not imply that the parent's standalone terminal action also runs. Nested children may generate deeper command objects, but they remain inside the containing skill or subskill's resource boundary.

Override the multi-subcommand default only when the task clearly maps to a single technique or pattern with no meaningful subcommands. Document the override reason in the design overview.

Decide whether any capability should be a bundled subskill under `subskills/<subskill-name>/` rather than a subcommand detail page. Make it a subskill when it needs its own private scripts, references, commands, assets, templates, runtime metadata, or other bundled resources; keep it as a direct or nested subcommand when it can use resources owned by the containing skill or subskill. Private means scoped ownership, not secrecy. List proposed subskills under `## Subcommands Design`, assign each child `SKILL-MAIN.md`, give each one a `When to Route Here` sentence that captures the decisive child trigger without repeating parent context, and designate their entrypoints with bare paths such as `X->Y`. Require the parent to load only the selected child's `SKILL-MAIN.md`. Keep the routing sentence separate from private-resource justification and do not copy a proposed child description verbatim. Write every subcommand component with `()`, including intermediate generators in `X->parent()->child()`. A direct subskill and direct subcommand may share a name when the design consistently uses their distinct component forms. Require the created skill and every subskill entrypoint to declare `metadata.skill_invocation_notation`; require the same on any other page that uses object-style invocation designators. Keep the generic notation text out of Markdown bodies.

### Subcommand Design Guide

Start with one call a user needs to make. Identify its arguments, result and any state it reads or changes. Pass working state through the conversation by default. Tie each proposed artifact to a requested deliverable or an explicit request for persistence. Use that contract to decide which behavior belongs in the parent, which can vary behind a subskill, and which steps can stay private.

Group CRUD operations that target the same domain object into one subcommand with action arguments. Prefer `manage-toolbox` over separate `list-toolboxes`, `show-toolbox`, `enable-toolbox`, `disable-toolbox`, and `uninstall-toolbox` subcommands unless the actions have different audiences, safety gates, or workflow dependencies.

Use separate subcommands for different user goals, not for every verb. A smaller subcommand surface is easier to route, document, test, and explain.

Example:

- Do: `manage-toolbox` with actions such as `list`, `show`, `enable`, `disable`, `update-source`, and `uninstall`.
- Do not: separate public subcommands named `list-toolboxes`, `show-toolbox`, `enable-toolbox`, `disable-toolbox`, `update-toolbox-source`, and `uninstall-toolbox`.

## Authoring the Proposed Skill

Define the proposed top-level `SKILL.md` frontmatter and core sections plus each proposed subskill's `SKILL-MAIN.md` role. Do not embed a full entrypoint draft inside the design document; instead, capture the skill shape concisely and list subcommands in `## Subcommands Design`. For detailed skill-format rules, see `references/create.md`.

### Required Frontmatter

```yaml
---
name: <skill-name>
description: Use when <specific triggering conditions and symptoms>
---
```

Rules for the frontmatter:

- `name` must use letters, numbers, and hyphens only.
- `description` must start with "Use when..." and describe triggering conditions only. Do not summarize the workflow.
- Keep the description under 500 characters if possible, 1024 maximum.
- Write in third person.
- Include keywords agents would search for: error messages, symptoms, tools, library names.

### Design Content to Capture

1. **Purpose** — why the skill exists and who owns routing, blockers, and final output.
2. **Concepts** — small user-facing vocabulary needed to read the workflow and examples.
3. **Core Workflow** — concise numbered steps plus a freeform fallback.
4. **Subcommands Design** — subskills with parent-oriented routing sentences, direct and nested subcommands, parent command contracts, full invocation chains, and resource owners derived from **Subcommand Structure**.
5. **External Calls** — services or skills the proposed skill depends on instead of reimplementing.

When the proposed skill has subcommands, apply **Subcommand Structure** before writing `## Subcommands Design`.

For discipline-enforcing skills, also include:

- A foundational principle such as "Violating the letter of the rules is violating the spirit of the rules."
- A rationalization table.
- A red flags list.

## Output Contract

By default, return the design in chat and keep drafts and decisions in the active conversation. Only when the user explicitly requests a design file, resolve its destination in this order:

1. Use the file path explicitly provided by the user. If the user provides a directory, write `<provided-dir>/design-overview.md`.
2. Otherwise, use `IMSIGHT_SKILL_OUTPUT_DIR` when set, writing `<output-dir>/<slug>/design-overview.md` where `<slug>` is derived from the proposed skill name and contains no more than six words.
3. Otherwise, write `<project-dir>/.imsight-arts/agent-skill-handling/design/<slug>/design-overview.md`.

Derive `<slug>` from the proposed skill `name` by taking up to the first six meaningful words, lowercasing, and joining with hyphens. If the skill name is shorter than six words, use the full name.

Do not write any other skill files. Do not create `SKILL.md`, `SKILL-MAIN.md`, `agents/openai.yaml`, `references/`, `commands/`, `subskills/`, `scripts/`, or `assets/` directories for the proposed skill.

## Design Document Template

Use `references/design-output-template.md` as the outline for the chat response or requested file. Replace placeholders with concrete content, omit inapplicable sections, and keep the overview self-contained.

Keep the overview concise. Prefer the sections in the template over older heavy sections such as `Proposed File Inventory`, `Formal Skill Process`, `Skill Process Explanation`, or `Evidence Handoffs`.

When adapting the template:

- Keep `## Concepts` to the small user-facing vocabulary needed to read the workflow and examples.
- Use `## Subcommands Design` for exposed workflows and lower-level primitives.
- Use `## Core Workflow Diagram` for the normal request-to-result sequence.
- Follow `references/mermaid-style.md` for Mermaid syntax and styling.
- Use `## Calls To External Skills` only for dependencies outside the proposed skill, not internal helper subcommands or files read for context.
- Include at least one example prompt and expected visible AI response shape when the proposed skill is agent-facing.

## Validation

Validate the overview before delivery:

1. Confirm the proposed skill frontmatter has valid YAML with `name` and `description`.
2. Confirm `name` uses letters, numbers, and hyphens only.
3. Confirm the description starts with "Use when...", is in third person, and does not summarize the workflow.
4. Confirm the design document includes `Purpose`, `Concepts`, `Core Workflow`, `Subcommands Design`, `Core Workflow Diagram`, `Calls To External Skills`, examples, and open questions.
5. Confirm the core workflow is a concise numbered list with a freeform fallback.
6. Confirm long procedural detail has been moved out of the workflow into dedicated sections or future reference pages.
7. If subcommands exist, confirm the selected subcommand structure flavor matches the proposed skill functionality and the subcommands are listed in the correct table(s). Confirm all subskill, subcommand, and callable-operation tables contain `Question it answers` immediately after the name or route, and every row has a specific, scope-accurate question ending in `?`.
8. If the design includes nested subcommands, confirm every child has an immediate parent, full parenthesized invocation chain, detail-page owner, inherited-context contract, containing resource owner, and parent terminal behavior.
9. Confirm every capability that needs a private bundled-resource tree is designed as a subskill, and every direct or nested subcommand uses resources owned by its containing skill or subskill.
10. If the design includes subskills, confirm every direct child uses `SKILL-MAIN.md`, has one `When to Route Here` sentence that distinguishes it from sibling routes, omits parent-established context, remains separate from private-resource justification, and is explicitly loaded only after parent selection.
11. If the design includes subskills or object designators, confirm skill and subskill entrypoints use bare paths, every subcommand component uses `()`, and no command chain returns to a bare component, including when a direct subskill and direct subcommand share a name.
12. Confirm `Calls To External Skills` lists only external dependencies, not internal helper subcommands or context files.
13. Confirm the design is delivered in chat by default and that any file write corresponds to an explicit request under **Output Contract**.
14. Confirm skill implementation files are created only in response to a creation request.
15. If the design includes user/AI chat examples, confirm they include the example-content warning.
16. Trace a representative call from its declared inputs to its result. Check that interchangeable implementations honor the shared contract and that the next call can use state from the chat. For explicitly requested persistence, check that it writes only the requested state.

Resolve validation failures before delivering the overview.

## Chat Response

Return a brief response with:

- the design itself, or its path and summary when the user requested a file,
- proposed skill name,
- subcommand structure flavor chosen,
- validation notes or unresolved assumptions,
- next recommended step (usually run `create` or refine the design).
