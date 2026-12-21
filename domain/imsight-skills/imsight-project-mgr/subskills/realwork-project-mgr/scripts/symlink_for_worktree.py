"""Inspect ignored directories or link an explicit selection into a Git worktree."""

from __future__ import annotations

import argparse
import json
import os
import subprocess
import sys
from pathlib import Path

_DETECTOR = Path(__file__).with_name("detect_project_kind.sh")
_PRIVATE = {
    ".git",
    ".ssh",
    ".gnupg",
    ".aws",
    ".kube",
    ".config",
    ".env",
    ".kimi-code",
    ".codex",
    ".claude",
    ".gemini",
    ".cursor",
    ".aider",
    ".continue",
    ".windsurf",
    ".kiro",
    "secrets",
    "credentials",
    ".secrets",
}
_DISPOSABLE = {
    "tmp",
    ".tmp",
    ".cache",
    "__pycache__",
    ".ruff_cache",
    ".mypy_cache",
    ".pytest_cache",
    "build",
    "dist",
    "logs",
    "coverage",
    ".imsight-arts",
}


def _git(root: Path, *args: str) -> bytes:
    return subprocess.check_output(["git", "--no-optional-locks", "-C", root, *args])


def _checkouts(repo: Path) -> tuple[Path, Path, set[Path]]:
    info = json.loads(subprocess.check_output(["bash", _DETECTOR, "--repo", repo, "--json"]))
    if info["project_kind"] != "standalone-realwork" or not info["is_linked_worktree"]:
        raise ValueError(
            f"Expected a linked standalone worktree, found {info['project_kind']} "
            f"(linked={info['is_linked_worktree']})."
        )

    target = Path(info["repo_root"])
    source = Path(info["primary_repo_root"])
    records = _git(target, "worktree", "list", "--porcelain", "-z").split(b"\0\0")
    roots = [
        Path(os.fsdecode(record.split(b"\0", 1)[0].removeprefix(b"worktree ")))
        for record in records
        if record
    ]
    if (
        not roots
        or b"bare" in records[0].split(b"\0")
        or source != roots[0]
        or target not in roots[1:]
        or not source.is_dir()
        or os.fsdecode(_git(source, "rev-parse", "--show-toplevel")).rstrip("\n") != str(source)
        or _git(target, "rev-parse", "--path-format=absolute", "--git-common-dir")
        != _git(source, "rev-parse", "--path-format=absolute", "--git-common-dir")
    ):
        raise ValueError("Cannot verify the primary checkout and linked worktree.")
    return source, target, set(roots)


def _ignored(root: Path, *paths: str) -> list[str]:
    # Use a single Git process even for trees with thousands of ignored cache directories.
    # Prefix with ./ so a leading colon in a filename is treated literally.
    result = subprocess.run(
        ["git", "-C", root, "check-ignore", "--no-index", "--stdin", "-z"],
        input=b"".join(b"./" + os.fsencode(path) + b"\0" for path in paths),
        stdout=subprocess.PIPE,
        check=False,
    )
    if result.returncode not in (0, 1):
        raise ValueError(f"Cannot check ignore rules in {root}")
    return [os.fsdecode(item.removeprefix(b"./")) for item in result.stdout.split(b"\0") if item]


def _discover(source: Path) -> list[str]:
    paths = _git(
        source, "ls-files", "-z", "--others", "--ignored", "--exclude-standard", "--directory"
    )
    # Git also lists non-ignored parents of ignored children. Only keep actual ignored dirs.
    dirs = [os.fsdecode(item) for item in paths.split(b"\0") if item.endswith(b"/")]
    return [name.removesuffix("/") for name in _ignored(source, *dirs)]


def _inspect(source: Path, target: Path, roots: set[Path], name: str) -> tuple[str, str]:
    rel = Path(name)
    if rel.is_absolute() or not rel.parts or ".." in rel.parts or str(rel) != name:
        return "blocked", "expected a literal repository-relative directory without trailing slash"
    if ".pixi" in rel.parts:
        if name == ".pixi" and (target / rel).is_symlink():
            return "skip", "legacy .pixi symlink, inspect before running Pixi"
        return "skip", "keep .pixi independent, use pixi install --frozen in the worktree if needed"
    if _PRIVATE.intersection(part.lower() for part in rel.parts):
        return "skip", "private or administrative state"
    if _DISPOSABLE.intersection(rel.parts) or rel.is_relative_to("extern/trees"):
        return "skip", "local scratch, cache, output or worktree state"

    src, dst = source / rel, target / rel
    for path in (src, dst):
        if any(root == path or path in root.parents for root in roots):
            return "blocked", "contains a registered worktree"
    for parent in (source, target):
        for part in rel.parts[:-1]:
            parent = parent / part
            if parent.is_symlink() or (parent.exists() and not parent.is_dir()):
                return "blocked", "symlink or non-directory ancestor"
            if parent in roots or os.path.lexists(parent / ".git"):
                return "blocked", "crosses a repository boundary"

    if src.is_symlink() or not src.is_dir():
        return "skip", "source missing, indirect or not a directory"
    for root in (source, target):
        if _git(root, "ls-files", "-z", "--", ":(literal)" + name):
            return "blocked", "tracked path or contents"
    if not _ignored(source, name + "/"):
        return "blocked", "source directory is not ignored"
    if dst.is_symlink() and dst.exists() and dst.samefile(src):
        return "already-linked", "resolves to the primary directory"
    if os.path.lexists(dst):
        return "blocked", "destination already occupied"
    ignored = _ignored(target, name + "/", name)
    if name + "/" not in ignored:
        return "blocked", "worktree has no matching ignore rule"
    with os.scandir(src) as entries:
        if next(entries, None) is None:
            return "skip", "empty directory"
    if name not in ignored:
        return "review", "directory-only ignore rule, link may appear untracked"
    return "review", "ignored in both checkouts"


def _main() -> int:
    parser = argparse.ArgumentParser(description=__doc__, allow_abbrev=False)
    parser.add_argument("--repo", type=Path, default=Path.cwd(), help="existing linked worktree")
    mode = parser.add_mutually_exclusive_group()
    mode.add_argument("--candidate", action="append", help="inspect only this path (repeatable)")
    mode.add_argument(
        "--link", action="append", help="link a confirmed path except .pixi (repeatable)"
    )
    args = parser.parse_args()
    source, target, roots = _checkouts(args.repo)
    print(json.dumps({"primary": str(source), "worktree": str(target)}))
    failed = False
    for name in dict.fromkeys(args.link or args.candidate or _discover(source)):
        status, reason = _inspect(source, target, roots, name)
        if args.link and status == "review":
            src, dst = source / name, target / name
            dst.parent.mkdir(parents=True, exist_ok=True)
            dst.symlink_to(src, target_is_directory=True)
            if not dst.is_symlink() or not dst.samefile(src):
                raise OSError(f"Cannot verify link at {dst}")
            status = "linked"
            reason = "ignored" if _ignored(target, name) else "untracked"
        if args.link and status not in {"linked", "already-linked"}:
            failed = True
        print(json.dumps({"path": name, "status": status, "reason": reason}))
    return int(failed)


if __name__ == "__main__":
    try:
        sys.exit(_main())
    except (OSError, RuntimeError, ValueError, subprocess.CalledProcessError) as exc:
        sys.exit(f"error: {exc}")
