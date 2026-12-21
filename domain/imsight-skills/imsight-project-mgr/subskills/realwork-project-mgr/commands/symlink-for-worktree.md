---
metadata:
  skill_invocation_notation: "Top-level skill entrypoints use SKILL.md. Parent-scoped subskill entrypoints use SKILL-MAIN.md and are loaded explicitly through their parent; nested SKILL.md is accepted only as legacy input when SKILL-MAIN.md is absent. Skill and subskill entrypoints use bare object paths: `X` invokes skill X and `X->Y->Z` invokes subskill Z. Subcommands use parenthesized components: `X->cmd()` invokes a direct subcommand, `X->Y->cmd()` invokes a subcommand of subskill Y, and `X->parent()->child()` invokes child subcommand child exposed by parent subcommand parent. Intermediate subcommands act as object generators. Forms such as `X()` and `X->Y()` are invalid for skill or subskill entrypoints."
---

# Symlink for Worktree

Use `imsight-project-mgr->symlink-for-worktree()` or `imsight-project-mgr->realwork-project-mgr->symlink-for-worktree()` to restore useful relative paths in an **existing** linked Git worktree. Both routes use this workflow.

## Workflow

1. **Check whether you are in a linked Git worktree.** Run the **Linked worktree check** in the current directory unless the user specified a target. If the check fails, report why and stop.
2. **Identify the checkouts and inventory ignored directories.** Run the read-only [helper](../scripts/symlink_for_worktree.py) from **Inspection** on the same target. Report the primary source and linked destination.
3. **Review the ignored directories.** Compare the inventory with the selected task, project guidance, manifests, lockfiles and actual path consumers. Apply **Recommendations**.
4. **Present the choices in chat.** List the recommended paths, optional alternatives, skips and risks. Apply **Confirmation** and wait for the user's selection.
5. **Link only confirmed directories.** Recheck each selection and follow **Apply and verify**. Leave every other path alone.
6. **Report the outcome.** Separate verified links, existing links, declined paths, conflicts and failures. Mention any untracked links and unresolved prerequisites.

If the task does not map cleanly to these steps, use the native planning tool to plan and execute the necessary checks within the same checkout and confirmation boundaries.

## Linked worktree check

Run this before inspecting project files or listing candidates. Use `.` for the current directory.

```bash
git -C "<target>" rev-parse --is-inside-work-tree --path-format=absolute --git-dir --git-common-dir
```

Continue only if Git succeeds, the first line is `true`, and the Git directory and common Git directory resolve to **different** paths. Equal paths identify the primary checkout, even when the repository has other worktrees. If any condition fails, stop without scanning ignored directories, asking about links or changing anything. Never select a different worktree automatically.

## Inspection

Run from the selected checkout or supply its path explicitly. Resolve the script relative to this subskill. The helper requires Python 3.10+, Bash and Git.

```bash
python3 "<realwork-skill-dir>/scripts/symlink_for_worktree.py" --repo "<target>"
```

The helper uses the [topology detector](../references/project-topology-detection.md), Git worktree registration and the common Git directory. Accept an existing linked `standalone-realwork` inside or outside its primary checkout, including a detached worktree. Stop without changes for a primary checkout, a non-repository, or missing, bare, ambiguous or mismatched checkouts. For a metaproj or attached realwork, route shared resource setup to `imsight-project-mgr->meta-project-mgr->configure-workspace()`.

The first JSON line identifies the two roots. Each subsequent line gives a relative path, status and reason. Git can collapse an ignored tree to its parent. Inspect narrower directories or check an expected missing path by repeating `--candidate "<relative-path>"` in a separate read-only call. Use paths relative to the repository root without trailing slashes. Check nested package locations too.

## Recommendations

A `review` result only establishes filesystem eligibility. For each useful candidate show the source and destination using the same relative path under the two named roots. Give a recommendation, evidence of what needs the path, and the effects of sharing it. Group repetitive skips. Say explicitly when nothing is recommended.

| Directory | What to check |
| --- | --- |
| `node_modules` | Match the owning package, workspace, lockfile, runtime and native dependencies. Check local package links for references back to primary source. Skip unrelated examples and scratch installs. |
| Data, models, assets and reference checkouts | Prefer the narrowest input directory the task consumes. Preserve tracked README files and acquisition controls. Treat inspection-only references as optional. |
| Other ignored directories | Check project-specific relative paths. Skip secrets, credentials, agent state, caches, logs, build artifacts, mutable outputs and broad mixed roots. Avoid reading secret contents. |

Always exclude `.pixi`, its contents and any alias or parent that would share the environment. If Pixi is needed, recommend [an independent install](../references/worktree-local-state-policy.md#independent-pixi-environments) with `pixi install --frozen` inside the worktree. Flag legacy links for [read-only inspection](inspect-worktrees.md) before any Pixi use. Leave them untouched.

Skip incompatible or uncertain resources, existing independent directories, conflicting or broken symlinks, tracked paths and indirect sources. The [creation defaults](../references/worktree-local-state-policy.md) do not grant consent here.

## Confirmation

Explain that writes through a link affect the original directory, including package installs and updates. Highlight any directory-only ignore pattern such as `node_modules/` that could leave a symlink visible as untracked. Ask which exact paths to link, offering the recommended set, a subset or none. If only optional paths remain, offer leaving them unlinked. If there are no eligible paths, finish with the reasons.

Wait for an explicit selection tied to this inventory. An inspection request, silence or an ambiguous reply grants no permission. Honor a decline or a review-only request without creating anything. Clarify unclear selections and re-confirm any changed mapping or risk.

## Apply and verify

Re-run inspection for the selected paths and compare the roots and results to the approved list. For unchanged selections, pass one literal `--link` argument per confirmed directory. The helper rechecks each path, creates missing parent directories as needed, and verifies the destination symlink resolves to the source. A nonzero exit can follow partial success. Inspect the reported paths before retrying.

```bash
python3 "<realwork-skill-dir>/scripts/symlink_for_worktree.py" --repo "<target>" --link "<confirmed-relative-path>"
git -C "<target>" status --short --untracked-files=all -- ":(literal)<confirmed-relative-path>"
```

Check Git status for every selected path. Verify the expected resource through its worktree-relative path when possible. Distinguish link verification from environment or application readiness. Keep the result in chat.

## Guardrails

- DO NOT run a creation helper or apply automatic link defaults to an existing worktree.
- DO NOT link an unconfirmed directory or expand a selection to its parent, siblings or a wildcard.
- DO NOT overwrite, unlink or move existing worktree content.
- DO NOT edit ignore rules, stage links, install dependencies or mutate primary resources as part of linking.
