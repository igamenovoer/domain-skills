# Provision a Standalone Pixi Checkout

## Workflow

1. **Resolve ownership first.** For an attached realwork, use its metaproj environment and route changes to meta configuration. Run this standalone procedure only when the user asks to provision a functional checkout without that environment.
2. **Inspect existing manifests and directories.** Preserve package/build metadata, Python constraints, locks, and any `pixi.toml` or `[tool.pixi]` configuration. Do not rerun Pixi initialization over compatible existing state.
3. **Create the functional scaffold.** Follow [structure-project.md](structure-project.md) for every default directory, skipping existing same-name directories and preserving their contents. Treat only `models/`, `datasets/` and `dockers/` as optional. Do not add meta development directories or initialize OpenSpec through this standalone procedure.
4. **Choose the smallest environment.** Use actual functional and selected verification requirements. Follow explicit Python/platform constraints; query the installed tool's help when syntax or support is uncertain. Do not install a fixed scientific/documentation bundle.
5. **Prepare the requested local manifest.** Prefer a separate local `pixi.toml` where it avoids replacing functional `pyproject.toml`. A metaproj template is a manual reference, not an automatically merged manifest. Decide whether standalone files are intentionally tracked or local according to the task.
6. **Install when requested and verify.** Run Pixi against the explicit supported manifest, then test imports and a representative safe entrypoint. Respect existing dependency pins and report installation failures without claiming readiness.
7. **Report scaffold and environment status separately.** Verify the complete default directory checklist and state which paths were created, already existed or were optionally omitted. An unused directory remains required; an empty suite is not a passing test run.

If project setup is incomplete, plan the minimal manual attachment of compatible resources and explain the remaining prerequisites.

If the request does not match this workflow, use the native planning tool to plan and execute it within these constraints.

## Contract

Pixi manifest filenames and supported options come from the installed CLI, not a renamed template. A file called `pyproject.standalone.toml` may be useful as a reference, but is not automatically an accepted Pixi manifest. Invocation selects one explicit manifest; it never searches for a random ancestor or silently reuses another checkout's editable source.

This command preserves direct functional use. Full engineering setup remains meta-owned; no automatic standalone manifest merger, symlink farm, or environment copier is introduced.
