---
metadata:
  skill_invocation_notation: >
    Top-level skill entrypoints use SKILL.md. Parent-scoped subskill entrypoints use
    SKILL-MAIN.md and are loaded explicitly through their parent; nested SKILL.md is
    accepted only as legacy input when SKILL-MAIN.md is absent.
    Skill and subskill entrypoints use bare object paths: `X` invokes skill X and
    `X->Y->Z` invokes subskill Z. Subcommands use parenthesized components:
    `X->cmd()` invokes a direct subcommand, `X->Y->cmd()` invokes a subcommand of
    subskill Y, and `X->parent()->child()` invokes child subcommand child exposed
    by parent subcommand parent. Intermediate subcommands act as object generators.
    Forms such as `X()` and `X->Y()` are invalid for skill or subskill entrypoints.
---

# Structure a Functional Project

## Workflow

1. **Resolve the functional target.** Read the selected realwork's guidance, language/build metadata, public entrypoints, and existing tests. Identify a meta parent explicitly when present.
2. **Classify the content.** Apply the parent responsibility contract to individual files and consumers. Preserve current behavior and separate mixed development/functional content only when restructuring is authorized.
3. **Create the default functional scaffold.** Follow **Functional Layout** and the parent's [directory creation rules](../../../references/project-responsibilities.md#directory-creation-and-verification). Create missing default paths and skip existing same-name directories without replacing their contents. Keep any established source and suite implementations in place.
4. **Reconcile runnable contracts.** Keep build metadata, runtime/optional dependencies, package assets, functional acquisition controls, and test discovery with the feature. Route engineering tools and shared task/environment definitions to meta.
5. **Write usage guidance.** Explain entrypoints, prerequisites, suite selection, external bindings, and manual attachment of development resources. Preserve local `.env`; document variables in tracked `env.example`.
6. **Verify directories and changed boundaries.** Check every default directory and report created, existing, optional omitted or blocked paths. Then use the selected environment to check imports/build, relevant feature tests, required source pins and documentation links. Report empty suites and missing optional environments honestly.

Honor an explicitly requested alternative layout. Otherwise create the default directories below without moving existing files or inferring that an unused directory can be omitted.

If the request does not match this workflow, use the native planning tool to plan and execute it within these constraints.

## Functional Layout

```text
realwork/
|-- AGENTS.md, README.md, env.example
|-- package/build manifest, license, .gitignore
|-- src/                     product source; preserve existing language-specific code
|-- tests/                   functional verification
|   |-- unit/                focused component behavior
|   |-- integration/         behavior across components and public boundaries
|   |-- acceptance/          explicitly selected end-to-end and system checks
|   |-- manual/              operator-run verification tools
|   |-- instructional/       agent-driven cases and harnesses
|   `-- fixtures/            small versioned verification inputs
|-- scripts/                 functional operations
|   `-- explore/             usable experiments and their instructions
|-- docs/                    usage, APIs, formats, requirements
|-- configs/                 functional configuration
|-- extern/
|   `-- tracked/             declarations and working files for pinned dependencies
`-- web/                     product browser applications
```

Every directory in this tree is a default, including `web/` and `extern/tracked/` even before a browser application or dependency is added. Create new directory README files according to the parent contract; an existing same-name directory is satisfied as-is. Source packages, actual tests, experiments and dependency registrations are added only for their functional purpose.

Only `models/`, `datasets/` and `dockers/` are optional functional homes. Create them when explicitly requested or needed for model acquisition controls, dataset acquisition/preparation controls or product container deployment respectively. Preserve them when they already exist. Directory creation alone does not acquire payloads or run deployments.

Feature verification is functionality even when it tests an experimental script, uses a manual harness, defines agent-driven instructional cases under `tests/instructional/` (managed through `imsight-project-mgr->agent-driven-testing`), or builds an isolated wheel as a test fixture. Test runners may be optional verification dependencies. Production code must not depend on test-only implementations. Keep fast defaults separate from explicitly selected slow/system/manual tests. Preserve an established `tests/core` layout if useful, but do not create an auxiliary development-policy suite inside the realwork.

Create the default scaffold even when it initially contains only its directory documentation. Do not invent a dependency bundle, replacement package name or passing tests to fill it. `context/`, agent skills, CI/lint/type policy and shared development environments belong to meta. OpenSpec records also belong to meta, but a new OpenSpec root requires an explicit user request and CLI initialization under the [OpenSpec contract](../../../references/project-responsibilities.md#explicit-openspec-initialization).

## Completion

Report the directory checklist, functional files changed, preserved interfaces, selected environment, tests run and any missing data/services. Missing default directories prevent scaffold completion; existing directories and intentionally omitted optional homes do not. Ordinary structure work does not publish, install large payloads, start services or commit changes implicitly.
