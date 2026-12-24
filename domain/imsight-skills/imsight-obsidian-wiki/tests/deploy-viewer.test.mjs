import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import {
  existsSync,
  lstatSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  realpathSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import test from "node:test";
import { pathToFileURL } from "node:url";
import { resolveInputs, stageNotes } from "../subskills/deploy-viewer/scripts/deploy-viewer.mjs";

const launcher = resolve(
  import.meta.dirname,
  "../subskills/deploy-viewer/scripts/deploy-viewer.mjs",
);

function fixture(t) {
  const work = mkdtempSync(join(realpathSync(tmpdir()), "viewer test "));
  t.after(() => rmSync(work, { recursive: true, force: true }));
  const vault = join(work, "my vault");
  const viewer = join(work, "my viewer");
  function put(name, text = "example") {
    const path = join(vault, name);
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, text);
    return path;
  }
  put("wiki/index.md", "[[wiki/concepts/Example]]");
  return { vault, viewer, work, put };
}

test("requires a viewer directory and a real wiki before installation", (t) => {
  const { vault, viewer, work } = fixture(t);
  assert.throws(() => resolveInputs(vault, ""), /--viewer-dir/);
  assert.throws(() => resolveInputs(work, viewer), /wiki\/index.md/);
  assert.deepEqual(resolveInputs(vault, viewer), { vault, viewer });
  assert.equal(existsSync(viewer), false);
});

test("rejects nested destinations including paths through symlinks", (t) => {
  const { vault, viewer, work } = fixture(t);
  symlinkSync(vault, viewer, "dir");
  for (const dir of [
    vault,
    work,
    join(viewer, "new", "viewer"),
    join(import.meta.dirname, "viewer"),
  ]) {
    assert.throws(() => resolveInputs(vault, dir), /separate/);
  }
  assert.equal(existsSync(join(vault, "new")), false);
});

test("refuses an unrelated nonempty directory without touching it", (t) => {
  const { vault, viewer } = fixture(t);
  mkdirSync(viewer);
  writeFileSync(join(viewer, "keep"), "owned");
  const result = spawnSync(process.execPath, [launcher, "--vault", vault, "--viewer-dir", viewer], {
    encoding: "utf8",
    env: { ...process.env, PATH: "" },
  });
  assert.equal(result.status, 1);
  assert.match(result.stderr, /empty directory/);
  assert.deepEqual(readdirSync(viewer), ["keep"]);
  assert.equal(readFileSync(join(viewer, "keep"), "utf8"), "owned");
});

test("follows the upstream default branch on clone and reuse, preserving local edits", (t) => {
  const { work, vault, viewer } = fixture(t);
  const upstream = join(work, "upstream");
  const env = {
    ...process.env,
    GIT_CONFIG_NOSYSTEM: "1",
    GIT_CONFIG_GLOBAL: join(work, "gitconfig"),
    GIT_ALLOW_PROTOCOL: "file",
    npm_config_offline: "true",
    npm_config_cache: join(work, "npm-cache"),
  };
  const git = (cwd, ...args) => execFileSync("git", args, { cwd, env, encoding: "utf8" }).trim();
  const launch = () =>
    spawnSync(process.execPath, [launcher, "--vault", vault, "--viewer-dir", viewer], {
      cwd: work,
      env,
      encoding: "utf8",
      timeout: 30000,
    });

  git(work, "init", "-q", "-b", "rolling", upstream);
  git(
    work,
    "config",
    "--file",
    env.GIT_CONFIG_GLOBAL,
    "url." + pathToFileURL(upstream).href + ".insteadOf",
    "https://github.com/jackyzha0/quartz.git",
  );
  mkdirSync(join(upstream, "quartz"));
  writeFileSync(join(upstream, "quartz/bootstrap-cli.mjs"), "console.log('fixture built')");
  writeFileSync(join(upstream, "package-lock.json"), '{"lockfileVersion":3,"packages":{}}');
  for (const version of ["0.1.0", "0.2.0"]) {
    writeFileSync(join(upstream, "package.json"), JSON.stringify({ name: "fixture", version }));
    git(upstream, "add", ".");
    git(
      upstream,
      "-c",
      "user.name=Fixture",
      "-c",
      "user.email=test@example.invalid",
      "commit",
      "-qm",
      version,
    );
    const result = launch();
    assert.equal(result.status, 0, result.stderr);
    const revision = git(upstream, "rev-parse", "HEAD");
    assert.equal(git(viewer, "rev-parse", "HEAD"), revision);
    assert.ok(result.stdout.includes(`Quartz v${version} (${revision.slice(0, 12)})`));
    assert.match(result.stdout, /fixture built/);
  }
  const local = join(viewer, "package.json");
  writeFileSync(local, "my edit");
  assert.match(launch().stderr, /clean official Quartz checkout/);
  assert.equal(readFileSync(local, "utf8"), "my edit");
});

test("keeps the homepage and wiki links while excluding private data", (t) => {
  const { vault, viewer, put } = fixture(t);
  const note = put("wiki/concepts/Example.md", "# Example");
  const raw = put(".raw/source.md");
  symlinkSync(raw, join(vault, "wiki/leak.md"));
  put("wiki/.private/secret.md");
  put("wiki/Private/secret.md");
  put("wiki/meta/ledgers/secret.md");
  put("wiki/config.json");
  put("inbox/unreviewed.md");
  stageNotes(vault, viewer);
  assert.equal(realpathSync(join(viewer, "index.md")), join(vault, "wiki/index.md"));
  assert.equal(realpathSync(join(viewer, "wiki/concepts/Example.md")), note);
  assert.deepEqual(readdirSync(viewer).sort(), ["index.md", "wiki"]);
  assert.deepEqual(readdirSync(join(viewer, "wiki")).sort(), ["concepts", "index.md", "meta"]);
  assert.deepEqual(readdirSync(join(viewer, "wiki/meta")), []);
  rmSync(viewer, { recursive: true });
  assert.equal(readFileSync(note, "utf8"), "# Example");
});

test("only matching active inbox Markdown can back source links", (t) => {
  const { vault, viewer, put } = fixture(t);
  const hash = createHash("sha256").update("example").digest("hex");
  const active = { review_status: "active", content_sha256: hash };
  const path = put("inbox/nested/source.md");
  put("inbox/old.md");
  put("inbox/changed.md", "edited");
  put("inbox/unlisted.md");
  put(".raw/source.md");
  symlinkSync(path, join(vault, "inbox/alias.md"));
  put(
    "wiki/meta/ledgers/source-ledger.json",
    JSON.stringify({
      sources: {
        used: { ...active, inbox_path: "inbox/nested/source.md" },
        old: { ...active, review_status: "superseded", inbox_path: "inbox/old.md" },
        changed: { ...active, origin: { locator: "inbox/changed.md" } },
        hidden: { ...active, inbox_path: "inbox/../.raw/source.md" },
        alias: { ...active, inbox_path: "inbox/alias.md" },
      },
    }),
  );
  stageNotes(vault, viewer);
  assert.deepEqual(readdirSync(join(viewer, "inbox")), ["nested"]);
  assert.equal(existsSync(join(viewer, ".raw")), false);
  const copy = join(viewer, "inbox/nested/source.md");
  assert.ok(lstatSync(copy).isFile());
  assert.equal(readFileSync(copy, "utf8"), "example");
});
