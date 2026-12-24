---
name: obsidian-bases
description: "Use when the user asks about Obsidian Bases, .base files, filters, formulas, summaries, or database views over notes."
metadata:
  skill_invocation_notation: "Top-level skill entrypoints use SKILL.md. Parent-scoped subskill entrypoints use SKILL-MAIN.md and are loaded explicitly through their parent; nested SKILL.md is accepted only as legacy input when SKILL-MAIN.md is absent. Skill and subskill entrypoints use bare object paths: `X` invokes skill X and `X->Y->Z` invokes subskill Z. Subcommands use parenthesized components: `X->cmd()` invokes a direct subcommand, `X->Y->cmd()` invokes a subcommand of subskill Y, and `X->parent()->child()` invokes child subcommand child exposed by parent subcommand parent. Intermediate subcommands act as object generators. Forms such as `X()` and `X->Y()` are invalid for skill or subskill entrypoints."
---

# Obsidian Bases

## Overview

Use the bundled schema and examples to draft and check Obsidian Bases. For version-sensitive fields, consult the [official Bases syntax](https://help.obsidian.md/bases/syntax) when needed.

## When to Use

Use for property-driven views. Spatial boards belong to `imsight-obsidian-wiki->canvas`.

## Workflow

1. Check **Version boundary** and follow **Design and validation** for the requested view.
2. Return the draft or the reviewed edit result, distinguishing static checks from native rendering.

For a freeform task, use the native planning tool to plan and execute steps within this workflow's scope and constraints.

## Runtime and scope

Answer design and syntax questions read-only. For a requested `.base` edit,
resolve the user vault and use one inspected transaction; never write the file
directly.

Use `PRODUCT_ROOT` from the [parent skill](../../SKILL.md#bundled-runtime).

```bash
CORE="$PRODUCT_ROOT/scripts/claude-obsidian.py"
test -f "$CORE"
```

## Design and validation

1. Inspect representative note properties and any existing `.base` file.
2. Define the smallest filter that selects the intended notes.
3. Add formulas only for values that must be computed.
4. Choose views and display order. Do not assume a view type or option is
   supported by the user's Obsidian version or installed plugins.
5. Validate YAML, expression quoting, property names, formula references, and
   null handling.
6. Preview the complete file and expected result set before a mutation.
7. If an edit was requested, read
   [operation-transactions.md](../wiki/references/operation-transactions.md),
   keep the `.base` file under `wiki/`, and build one
   `claude-obsidian.transaction.v1` bundle with `operation_type: base`. Inspect
   it, then set `APPROVAL_SHA256` to the returned `approval_sha256` only after
   review and apply once:

   ```bash
   python3 "$CORE" transaction inspect "$BUNDLE" --vault "$VAULT"
   python3 "$CORE" transaction apply "$BUNDLE" --vault "$VAULT" \
     --approved-plan-sha256 "$APPROVAL_SHA256"
   ```
8. Record static validation separately from native Obsidian rendering. Follow
   `$PRODUCT_ROOT/docs/native-conformance.md` when application behavior cannot
   be verified locally. Never label unobserved output as tested.

## Version boundary

Checked 2026-10-17 against [official view documentation](https://obsidian.md/help/bases/views).
Table and cards require 1.9+, list requires 1.10+, and native kanban requires
1.14+. Map requires the Maps plugin. These are documented minimum versions,
not versions exercised by this package's offline tests. On an older app, keep
an ordinary table fallback. Preserve unknown existing view fields.

## Compact schema

`.base` files are YAML. Common top-level keys are `filters`, `formulas`,
`properties`, `summaries`, and `views`.

```yaml
filters:
  and:
    - file.inFolder("wiki")
    - 'status != "archived"'

formulas:
  status_label: 'if(status == "mature", "Ready", "Review")'

properties:
  status:
    displayName: "Status"

views:
  - type: table
    name: "Wiki pages"
    order:
      - file.name
      - type
      - status
      - updated
      - formula.status_label
```

Global filters apply to every view. A view may also define its own `filters`.
Recursive filter objects use one of `and`, `or`, or `not` at each level.

```yaml
filters:
  or:
    - file.hasTag("concept")
    - and:
        - file.hasTag("source")
        - 'status == "active"'
```

Use note properties by name, file metadata as `file.name`, `file.path`,
`file.folder`, `file.ext`, `file.ctime`, `file.mtime`, or `file.tags`, and
computed properties as `formula.<name>`.

## Formula and YAML rules

- Quote expressions that contain operators, colons, or nested string quotes.
- Guard nullable properties with `if()`.
- Date subtraction has conflicting current source descriptions. Treat the
  candidate formulas in `$PRODUCT_ROOT/docs/upstream-references.md` as
  unverified compatibility candidates, and test the user's supported app
  versions before relying on the output.
- Define every `formula.<name>` before referencing it in a view or property
  display configuration.
- Do not transplant Dataview-only keys such as `from` or `where` into a Base.
- Do not invent properties absent from the selected notes without explaining
  that the resulting column will be empty.

## Date arithmetic needs native evidence

Date subtraction has conflicting official descriptions (milliseconds vs
Duration) and no native app observation in this package resolves them, so treat
date-difference formulas as unverified until tested in the target Obsidian
version. See `$PRODUCT_ROOT/docs/upstream-references.md` for candidate formulas
and `$PRODUCT_ROOT/docs/native-conformance.md` for the conformance procedure.

## Additional views

Cards and list examples:

```yaml
views:
  - type: cards
    name: "Reading list"
    order:
      - file.name
      - author
      - status
  - type: list
    name: "Quick list"
    order:
      - file.name
      - status
```

For Obsidian 1.14+, group a kanban by an existing writable note property:

```yaml
filters:
  and:
    - file.inFolder("wiki")
    - 'file.ext == "md"'
views:
  - type: kanban
    name: "Page status"
    groupBy:
      property: note.status
      direction: ASC
    groupOrder:
      - seed
      - developing
      - mature
      - evergreen
      - null
    order:
      - file.name
      - status
```

`groupOrder` lists visible groups in display order. An absent `groupOrder`
shows all groups using the `groupBy` sort; an empty list hides every group.
`null` includes pages without the grouped value. Adding an empty group does not
create a note. Native card moves can change a note property, and grouping by
`file.folder` can move files; agents must still use reviewed transactions for
vault mutations. A formula or other read-only file property is unsuitable for
an editable status board. See [Kanban view](https://obsidian.md/help/bases/views/kanban).

Embed a Base or one named view in a Markdown note:

```markdown
![[Dashboard.base]]
![[Dashboard.base#Wiki pages]]
```

After an applied edit, report the operation ID, exact changed path, validation
performed, and anything that still requires rendering in Obsidian. Do not
commit Git.

## Guardrails

- DO NOT present unobserved native rendering as verified.
