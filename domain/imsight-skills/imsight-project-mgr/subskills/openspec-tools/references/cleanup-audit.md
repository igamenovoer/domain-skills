# Cleanup Audit

## Coverage

Use the root and store resolved by the native OpenSpec workflow throughout the discussion and handoff. Include the selected store on all applicable CLI calls. The inventory covers every current specification under `openspec/specs/`, including nested capability paths. Archived changes are historical evidence only.

Compare `openspec list --specs --json` with the actual specification files. Read each full specification, including its purpose and scenarios, using `openspec show "<capability-path>" --type spec` or the resolved source file. Reconcile counts with the report. Flag unreadable, malformed, or unlisted content and state the limits of any partial review. An empty inventory warrants a short explanation and no change.

## Active changes

Use `openspec list --json` to identify every active change, including incomplete work. For each one, use `openspec status --change "<id>" --json` to locate existing artifacts. Read the available proposals, designs, tasks, and spec deltas. Inspect both explicit references and dependencies on the same behavior under different names.

For every proposed removal, relocation, or partial edit, identify changes that modify, rename, remove, or rely on the affected requirement or scenarios. Cite the change ID, artifact, impact, and suggested resolution. Distinguish an unrelated edit in the same capability from a conflict. Flag unverified dependencies when evidence is missing. Defer conflicting actions until the operator resolves the dependency or agrees on sequencing.

## Report in chat

Lead with the project or store, coverage, counts by classification, and active changes checked. Provide one row per requirement, including KEEP, in groups by capability if needed. Keep IDs stable for this discussion and preserve the exact capability path and requirement heading.

| ID | Capability | Requirement | Classification | Justification and evidence | Active dependencies | Recommended action |
| --- | --- | --- | --- | --- | --- | --- |
| R01 | Full capability path | Exact heading | KEEP, MOVE, REMOVE, or REVIEW | Obligation or evidence with source location | Change ID and impact, none found, or unverified | Specific edit, destination, surviving requirement, or decision needed |

Call out any capability that would lose its last requirement, unresolved dependencies, and questions for the operator. Keep the report and revised decisions in the conversation.

## Agreed scope

Before handing off, recheck the selected requirements, destinations, and active changes against the discussion. Revisit only decisions affected by new evidence. Tie each approved action to its exact text, scope, and rationale. Honor partial approvals and exceptions. A request to review specifications alone grants no write authority.

Pass the project or store, approved actions, preserved guarantees, exact destinations, dependency resolutions, exclusions, and acceptance criteria to the native workflow. Exclude unresolved REVIEW items and unapproved actions. Require explicit agreement to retire an entire capability. If no approved action remains, finish without creating a change.

## Cleanup acceptance criteria

- Each proposed delta traces to an approved action. The change preserves product behavior and every distinct retained guarantee and scenario.
- For a partial edit, the updated requirement includes the complete retained text and scenarios. For a removal, the rationale and migration identify any replacement or explain why none is needed.
- Each MOVE has a task to preserve the material at the agreed destination and verify references before the source passage disappears.
- Verification covers active dependencies, surviving requirements, and affected documentation links. Existing archived records, unrelated changes, scripts, tests, and product code remain untouched by the cleanup.
