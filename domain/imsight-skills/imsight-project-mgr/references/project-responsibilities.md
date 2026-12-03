# Project Responsibility Contract

## Ownership

A **realwork** is the functional project at a selected revision. A **metaproj** is its non-publishable development workspace. In the standard arrangement the same remote repository provides a `metaproj` branch and functional `main`/feature branches. Each realwork is an independent clone registered as a submodule, not a linked Git worktree. Standalone realwork repositories without a `metaproj` workspace or enclosing meta superproject may still use temporary in-repo Git worktrees via `realwork-project-mgr` for bounded parallel tasks. Preserve an established alternative remote arrangement when the user requests it.

| Content | Owner |
| --- | --- |
| Product algorithms, services, plugins, frontend, schemas, build metadata, runtime dependencies, package resources | Realwork |
| Usable experiments, optional monkeypatch features, functional scripts and operational entrypoints | Realwork |
| Feature tests, verifiers, manual harnesses, fixtures, demos and executable documentation | Realwork |
| Usage, public APIs, formats, operating requirements and acquisition controls | Realwork |
| Design, planning, ADRs, development reports, agent workflows and all OpenSpec records | Metaproj |
| Shared development environments, CI orchestration, lint/type policy, build/release orchestration, repository governance | Metaproj |
| Tests of meta tools and policies | Metaproj |
| Shared payloads, local external references, historical material, disposable outputs | Metaproj resource locations with explicit bindings |

Classify by purpose, not directory name, maturity, language, or inclusion in a wheel. Split mixed files: keep public/functional contracts and verification beside the product while lifting internal design or repository-policy checks. Do not relocate all `scripts/`, `docs/`, or `tests/` wholesale. Functional dependency submodules remain pinned and independently obtainable from the realwork; meta reference clones do not satisfy product dependencies.

## Default Meta Layout

```text
project/                         branch: metaproj
|-- AGENTS.md                    development and routing guidance
|-- README.md                    workspace setup and manual standalone attachment
|-- .gitmodules                  branch mappings and exact gitlinks
|-- pixi.toml or pyproject.toml   shared development environment
|-- pixi.lock
|-- env.example                  shared resource-variable documentation
|-- meta_src/                    maintained development tools
|   `-- tests/                   tests of meta tools and policies
|-- meta_scripts/                experimental development tooling
|-- meta_configs/                tooling policy and task definitions
|   |-- environments/            environment definitions and manual setup templates
|   `-- ci/                      shared CI, lint and type-check configuration
|-- meta_web/                    browser-based development tools and explainers
|-- context/                     durable project working knowledge
|   |-- plans/                   roadmaps and implementation plans
|   |-- decisions/               architecture and project decisions
|   |-- campaigns/               organized investigations and experiments
|   `-- reports/                 cross-task findings and engineering reports
|-- docs/                        engineering documentation
|-- skillset/                    project-specific agent skills
|-- extern/
|   `-- orphan/                  inspection-only external checkouts and snapshots
|-- data/                        shared payloads; payload bytes normally ignored
|-- tmp/                         ignored run outputs; checkout key then purpose/run
`-- realworks/
    |-- main/                    functional main branch submodule
    `-- feature/example/         independent feature branch submodule
```

Every meta directory above is part of the default initialization scaffold. Create it even when its first implementation, report or payload has not been written. The realwork names illustrate a selection containing main and a feature branch: register exactly the requested branch set, defaulting to `main` only when the set is omitted. Git creates each independent checkout below `realworks/`; do not substitute an empty directory for a registered realwork. Apply the [functional directory scaffold](../subskills/realwork-project-mgr/commands/structure-project.md#functional-layout) inside each selected realwork.

Only `history/` and `.imsight-arts/` are optional meta scaffold homes. Create them when requested or needed for their owning operation; preserve them when already present. `history/` holds superseded material and `.imsight-arts/` holds skill-owned artifacts. Neither directory is a prerequisite for ordinary initialization. Installed environments such as `.pixi/` and local state such as `.env` are generated or configured separately, not fabricated as evidence of readiness.

Do not copy this repository's package names, dependency set, host aliases, credentials, model caches, or lifecycle inventories into another project. Metaproj has no root product `src/`, `scripts/`, `configs/`, `tests/` or `web/` and is not a package to publish. Product source and feature tests always belong to the selected realwork; `meta_src/tests/` tests development tooling.

## Directory Creation and Verification

Evaluate each required directory path independently. If a same-name directory already exists, record it as existing and skip its creation; preserve its files and layout and do not insert or overwrite a README inside it merely to scaffold it. Continue checking the other required paths, including missing listed child directories. A file occupying a required directory path is a conflict to report, not something to replace. Preserve existing symlinks, and do not follow one outside the selected owner to create directories or markers. This rule governs scaffold creation; separately authorized configuration or migration still follows its own scope.

Create each missing default directory and give it a short tracked `README.md` describing its intended use. No feature implementation or sample dependency is required merely to establish a directory. Keep payload bytes and run outputs ignored while allowing their scaffold README files to remain tracked, including `data/`, `tmp/` and `extern/orphan/`; do not replace broad existing ignore rules without checking their other consumers. Existing directories count as satisfied without marker changes. If their existence depends on untracked or ignored local state, report that limitation rather than claiming the directory will survive a clean clone.

Initialization reports a directory checklist for meta and every selected realwork: created, existing, optional omitted, or blocked. A missing default directory prevents scaffold completion. Check the directory list independently of imports and test execution; an empty test scaffold contains no passing test cases. Creation does not download data, install models, start services, initialize external dependencies that were not requested, or publish commits.

## Explicit OpenSpec Initialization

`openspec/` is excluded from the default scaffold. Create a new OpenSpec root only when the user explicitly requests OpenSpec setup, and use the installed OpenSpec CLI from the meta root. Check the CLI's supported initialization options and invoke `openspec init`; do not substitute `mkdir`, copied templates or a first artifact write for CLI initialization. The CLI also owns scaffolding new changes when those are requested. Authoring later artifact content follows the selected OpenSpec workflow.

An existing OpenSpec root is preserved and remains meta-owned. An authorized migration can relocate that existing root without initializing another one. Ordinary Pixi setup, directory creation, a sample resource binding, or a reference to specifications is not authorization to initialize OpenSpec. If the CLI is unavailable, report the requested OpenSpec step as incomplete and retain the rest of the setup; do not hand-create its directories or initialization files. Verify OpenSpec setup only when requested, and omit its default resource binding when it has not been selected.

## Agent and Environment Boundaries

Meta `AGENTS.md` establishes routing, coordination, engineering policy, and explicit checkout selection. Realwork `AGENTS.md` explains functionality, directories, tests, resource prerequisites and how to attach full development support. It does not pretend a functional clone includes the complete development environment.

Share compatible meta environments. Add a separate named meta environment when dependencies conflict. Keep source selection per process; never repoint a shared editable product install or mutate a shared environment beneath running work. An inherited `PYTHONPATH`, old checkout cwd, or linked dependency source must not select another realwork accidentally. Check initialized functional dependency sources as well as the product package.

Use a project-specific `<PREFIX>_DEV_<PURPOSE>` environment contract. Realworks track `env.example` and ignore `.env`. Explicit process values override realwork `.env`, then meta `.env`, then defaults. Resolve relative resource values against the selected realwork root, regardless of cwd or the file that supplied them; do not evaluate shell expressions. Prefer portable relative defaults: `../../` from `realworks/main/`, `../../../` from `realworks/feature/example/`.

`<PREFIX>_DEV_TMP_ROOT` defaults to `<meta>/tmp/<complete-checkout-key>/`. Each invocation uses distinct purpose/run subdirectories. Shared inputs may be read-only; caches or outputs requiring mutation need explicit isolation. Preserve standalone local defaults where already supported. Missing required external inputs produce an actionable error; they do not trigger automatic downloads or silent test exclusion. Keep manual standalone setup instructions and optional environment templates in metaproj.

## Coordination

Each task records its checkout, branch/base revision, scope, spec/change, environment, resource requirements, and verification. Parallel agents work in separate selected realworks. Meta files are shared: coordinate edits to `.gitmodules`, shared environment/lock, common specs, and tooling before concurrent mutation. One owner integrates overlapping changes. A directory name alone is neither a lock nor proof of branch identity.

Distinguish three operations: restoring a recorded gitlink; integrating committed feature code into a functional branch; and recording a new gitlink. Branch mappings do not update pins. When publication is authorized, publish runtime commits and required dependency commits first, then the matching meta records/pins. No automatic commit, push, release, or removal follows ordinary implementation.
