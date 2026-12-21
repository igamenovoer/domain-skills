# Worktree Local-State Policy

## Existing Linked Worktrees

For an existing standalone worktree, including one created outside the primary checkout, follow [symlink-for-worktree](../commands/symlink-for-worktree.md). Inspect ignored directories and ask for a selection before making any changes. The automatic agent-directory defaults apply only when creating temporary in-repo worktrees.

## Independent Pixi environments

Keep `.pixi/` local to each standalone worktree. Editable installs can record absolute paths to the primary checkout's source, and console scripts can point to its interpreter. Sharing a prefix also shares mutable `site-packages`, so reinstalling from one checkout can redirect imports or replace installed assets for the other.

The creation helpers report `PIXI_MODE=none` because they neither link nor install an environment. When a task needs Pixi, use the manifest and `pixi.lock` inside the worktree. Check for a legacy symlink first, including a dangling one. If present, [inspect it](../commands/inspect-worktrees.md) and stop before running Pixi. Leave cleanup to a separately authorized operation.

From the worktree's Pixi workspace, run only the applicable commands. For each required named environment, set `environment` to its manifest name and use the second form.

```bash
pixi install --frozen
pixi install --frozen -e "$environment"
```

The first command installs the default environment. [`--frozen`](https://pixi.prefix.dev/latest/reference/cli/pixi/install/) uses the lockfile as written without checking it against the manifest or updating it. Report a missing lockfile or failed install instead of silently regenerating the lock. Verify the selected interpreter and editable imports resolve to the intended worktree before reporting readiness.

[Pixi and rattler reuse cached packages](https://pixi.prefix.dev/latest/workspace/environment/) regardless of `--frozen`. Eligible files can be hardlinked when the cache and environment share a filesystem. Across filesystems hardlinks are unavailable, so expect copies unless reflinks are supported. A frozen install may still download missing packages.

## Default Link Candidates at Creation

- `.claude`
- `.codex`
- `.gemini`
- `.github`
- `.aider`
- `.cursor`
- `.continue`
- `.windsurf`
- `.kiro`

Callers may add repository-relative candidates with repeated `--link-dir` arguments. Both creation helpers and the existing-worktree helper reject paths containing a `.pixi` component. Avoid linking a broader directory or alias that would expose a Pixi environment.

## Eligibility Rules

For each candidate:

1. Link it only when the source path exists in the original project root.
2. Skip it when Git tracks files under that path in the target worktree.
3. Never replace tracked worktree content or a conflicting existing path with a symlink.
4. Treat the link as local setup rather than a product change; do not commit it unless the repository intentionally tracks that path.
5. Prefer the narrowest resource link that satisfies the worktree rather than linking broad resource roots.
6. Report linked, tracked-skipped, missing, and conflicting candidates separately.

## Missing Resources and Boundary Rules

For other missing ignored or untracked resources, consider the narrowest safe local symlink before treating the issue as a product defect. Follow repository acquisition controls for managed datasets and models.

Do not expose temporary in-repo worktrees through `extern/trees/`, and do not create persistent sibling worktrees or `.proj-local/goal.md` metadata. Multi-branch parallel workspaces belong in a `metaproj` managed by the meta manager.
