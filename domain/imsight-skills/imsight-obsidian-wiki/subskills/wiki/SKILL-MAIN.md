---
name: wiki
description: "Use when the user wants to create, adopt, scaffold, or select an Obsidian wiki, configure a workspace, or choose a vault workflow."
metadata:
  skill_invocation_notation: "Top-level skill entrypoints use SKILL.md. Parent-scoped subskill entrypoints use SKILL-MAIN.md and are loaded explicitly through their parent; nested SKILL.md is accepted only as legacy input when SKILL-MAIN.md is absent. Skill and subskill entrypoints use bare object paths: `X` invokes skill X and `X->Y->Z` invokes subskill Z. Subcommands use parenthesized components: `X->cmd()` invokes a direct subcommand, `X->Y->cmd()` invokes a subcommand of subskill Y, and `X->parent()->child()` invokes child subcommand child exposed by parent subcommand parent. Intermediate subcommands act as object generators. Forms such as `X()` and `X->Y()` are invalid for skill or subskill entrypoints."
---

# Wiki orchestration

## Overview

Treat the installed product as code and the selected user vault as data. Never use the plugin/product root as a vault, even when the current directory happens to be the product checkout.

## When to Use

Use for setup and routing. Send work on an existing vault to the specific sibling that owns it.

## Workflow

1. Distinguish setup from a request to use existing knowledge. See **Route operations**.
2. For setup, follow **Set up a vault** and the **Mutation contract**. Otherwise pass the selected vault and scope to the sibling.

For a freeform task, use the native planning tool to plan and execute steps within this workflow's scope and constraints.

## Runtime and scope

Use `PRODUCT_ROOT` from the [parent skill](../../SKILL.md#bundled-runtime).

```bash
CORE="$PRODUCT_ROOT/scripts/claude-obsidian.py"
python3 "$CORE" --help
```

Resolve a vault in this order: explicit `--vault`,
`CLAUDE_OBSIDIAN_VAULT`, the nearest `.claude-obsidian.json`, then an
unambiguous initialized vault at or above the current directory. Fail closed when
selection is missing or ambiguous.

Baseline setup requires no network egress. Do not fetch templates, plugins, or
remote content unless the user separately approves the destinations and budget.

## Set up a vault

Use `init` for a separate new vault or `adopt` for an existing vault. Set `VAULT` to its absolute path and `ACTION` to the chosen command. Both preview by default.

```bash
python3 "$CORE" "$ACTION" "$VAULT"
```

Show the destination and changed paths. If the result is `noop`, report it and stop. For a reviewed change, reuse the preview's exact `generated_at`, `operation_id` and `approved_plan_sha256` as `GENERATED_AT`, `OPERATION_ID` and `APPROVAL_SHA256` for the same operation.

```bash
python3 "$CORE" "$ACTION" "$VAULT" \
  --generated-at "$GENERATED_AT" --operation-id "$OPERATION_ID" \
  --approved-plan-sha256 "$APPROVAL_SHA256" --apply
```

Do not use `--force` unless the user has reviewed the conflicts and explicitly approved
replacement. Setup is non-destructive by default and creates no upstream Git
remote.

If the user asks for a domain-specific scaffold, establish the baseline first,
then read [modes.md](references/modes.md). Draft the additional pages and
configuration as one operation-level transaction. Never mutate vault files with
host Write/Edit tools or an Obsidian transport.

## Route operations

Choose the requested operation from the [parent routing table](../../SKILL.md#subskills) and load that sibling's linked `SKILL-MAIN.md`. For a cited glossary or consolidation from sources, use `imsight-obsidian-wiki->wiki-ingest` with an explicitly reviewed scope.

Query is read-only. Persistence from a query must be an explicit, separately
scoped `imsight-obsidian-wiki->save` operation. Never capture a transcript or update the hot cache merely
because a session ended.

## Mutation contract

Read [operation-transactions.md](references/operation-transactions.md) before
any custom scaffold or mutation. One logical operation must produce one inspected
and recoverable `claude-obsidian.transaction.v1` bundle. Parallel agents may
return drafts and evidence only; the orchestrator merges them and applies once.
Every canonical page create or removal includes an active index or MOC update
in that bundle; update the overview only when the stable high-level picture
changed. Raw source payloads are create-only. There are no automatic commits.

Use [provenance.md](references/provenance.md) when initializing or changing
source and claim ledgers. Unsupported evidence stays unsupported; never invent a
source, quote, date, locator, or confidence.

After a successful apply, report the operation ID and exact changed paths. If the
user explicitly wants a Git checkpoint, run it separately:

```bash
python3 "$CORE" checkpoint "$OPERATION_ID" --vault "$VAULT"
```

On a conflict, re-read and rebuild. On interruption, use `transaction recover`.
Reuse an operation ID only with the identical bundle.

## Installation context

Read [install-modes.md](references/install-modes.md) when installation or host
behavior matters. The bundled core and subskills work independently of host hooks.

## Conditional references

Read only the reference needed for the current request:

- [frontmatter.md](references/frontmatter.md) when defining or adopting a
  property schema;
- [css-snippets.md](references/css-snippets.md) for requested Obsidian visual
  customization;
- [git-setup.md](references/git-setup.md) for explicit local Git or checkpoint
  setup;
- [plugins.md](references/plugins.md) when evaluating optional Obsidian
  integrations;
- [mcp-setup.md](references/mcp-setup.md) when the user asks to evaluate an
  external read transport;
- [rest-api.md](references/rest-api.md) only when the user explicitly has or
  requests the Local REST API adapter;
- [dataview.md](references/dataview.md) for an existing optional Dataview setup;
- [knowledge-recipes.md](references/knowledge-recipes.md) for cited glossary or
  consolidation work;
- [coordination.md](references/coordination.md) for external editors or multiple
  machines;
- `$PRODUCT_ROOT/docs/native-conformance.md` for versioned native acceptance
  evidence;
- `$PRODUCT_ROOT/docs/capacity-and-recovery.md` for size limits or recoverable
  legacy compaction;
- `$PRODUCT_ROOT/docs/upstream-references.md` when reconciling pinned external
  syntax or design references;
- [model-guidance.md](references/model-guidance.md) when evaluating a model,
  changing a generation adapter, or validating host-specific prompting.

## Think, verify, grow

Before applying, pause once: observe existing state, verify the vault selection
and evidence, then choose the smallest reversible operation that satisfies the
request. Afterward, report uncertainty and the next useful improvement without
performing it automatically.

## Guardrails

- DO NOT use the skill installation as a vault.
