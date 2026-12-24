import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import {
  appendFileSync,
  copyFileSync,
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
import { Server } from "node:http";
import { createServer } from "node:net";
import { basename, dirname, join, relative, resolve, sep } from "node:path";
import { pathToFileURL } from "node:url";
import { parseArgs } from "node:util";

const repository = "https://github.com/jackyzha0/quartz.git";
const httpOptions = ["-c", "http.lowSpeedLimit=1", "-c", "http.lowSpeedTime=60"];
const host = "127.0.0.1";
const skill = realpathSync(resolve(import.meta.dirname, "../../.."));
const config = resolve(import.meta.dirname, "../assets/quartz.config.yaml");
const usage =
  "node deploy-viewer.mjs --vault PATH --viewer-dir PATH [--port 8080] [--ws-port 3001]";

function stat(path) {
  return lstatSync(path, { throwIfNoEntry: false });
}

// Resolve existing ancestors before creating anything, including when a parent is a link.
function destination(path) {
  if (stat(path)) return realpathSync(path);
  return join(destination(dirname(path)), basename(path));
}

function contains(parent, path) {
  const rel = relative(parent, path);
  return rel !== ".." && !rel.startsWith(".." + sep);
}

export function resolveInputs(vaultPath, viewerPath) {
  if (!vaultPath?.trim() || !viewerPath?.trim()) throw new Error(usage);
  const vault = realpathSync(vaultPath);
  const viewer = destination(resolve(viewerPath));
  if (
    contains(skill, vault) ||
    !stat(join(vault, "wiki"))?.isDirectory() ||
    !stat(join(vault, "wiki/index.md"))?.isFile()
  ) {
    throw new Error("Select a user vault containing a regular wiki/index.md");
  }
  for (const root of [vault, skill]) {
    if (contains(root, viewer) || contains(viewer, root)) {
      throw new Error("The viewer directory must be separate from both the vault and the skill");
    }
  }
  return { vault, viewer };
}

function checkout(viewer) {
  const git = (...args) => execFileSync("git", args, { cwd: viewer, encoding: "utf8" }).trim();
  const fresh = !stat(viewer) || readdirSync(viewer).length === 0;
  if (fresh) {
    execFileSync("git", [...httpOptions, "clone", "--depth", "1", "--", repository, viewer], {
      stdio: "inherit",
    });
  }
  if (
    !stat(join(viewer, ".git"))?.isDirectory() ||
    git("config", "--get", "remote.origin.url") !== repository ||
    git("status", "--porcelain", "--untracked-files=normal")
  ) {
    throw new Error("Use an empty directory or a clean official Quartz checkout");
  }
  if (readdirSync(viewer).some((name) => name.startsWith(".wiki-preview-"))) {
    throw new Error("A preview directory already exists. Check for a running viewer before reuse.");
  }
  const modules = join(viewer, "node_modules");
  const installed = stat(modules);
  if (
    installed &&
    (!installed.isDirectory() || !stat(join(modules, ".package-lock.json"))?.isFile())
  ) {
    throw new Error("Unrecognized node_modules. Use a fresh viewer directory.");
  }

  // Follow the remote default branch even for a detached checkout from a previous deployment.
  const before = git("rev-parse", "HEAD");
  if (!fresh) git(...httpOptions, "fetch", "--no-tags", "origin", "HEAD");
  const revision = fresh ? before : git("rev-parse", "FETCH_HEAD");
  if (before !== revision) {
    git("merge", "--ff-only", "--no-overwrite-ignore", revision);
    if (git("rev-parse", "HEAD") !== revision) {
      throw new Error("Local commits are ahead of upstream. Use a fresh viewer directory.");
    }
  }

  // Exclude the rendered notes locally. A .gitignore would also hide the input from Quartz.
  const info = join(viewer, ".git/info");
  const exclude = join(info, "exclude");
  if (!stat(info)) mkdirSync(info);
  if (!stat(info).isDirectory() || (stat(exclude) && !stat(exclude).isFile())) {
    throw new Error("Expected regular Git exclude settings in the viewer checkout");
  }
  const rule = "/.wiki-preview-*/";
  if (!stat(exclude) || !readFileSync(exclude, "utf8").split(/\r?\n/).includes(rule)) {
    appendFileSync(exclude, "\n" + rule + "\n");
  }

  if (!installed || revision !== before) {
    execFileSync("npm", ["ci", "--include=dev", "--ignore-scripts", "--no-audit", "--no-fund"], {
      cwd: viewer,
      stdio: "inherit",
    });
  }
  const { version } = JSON.parse(readFileSync(join(viewer, "package.json"), "utf8"));
  return `Quartz v${version} (${revision.slice(0, 12)})`;
}

function excluded(name) {
  return (
    !name ||
    name.startsWith(".") ||
    ["private", "templates", "ledgers"].includes(name.toLowerCase())
  );
}

function linkNotes(source, target) {
  mkdirSync(target, { recursive: true });
  for (const entry of readdirSync(source, { withFileTypes: true })) {
    if (excluded(entry.name)) continue;
    const path = join(source, entry.name);
    const link = join(target, entry.name);
    if (entry.isDirectory()) linkNotes(path, link);
    if (entry.isFile() && /\.(md|canvas|base|png|jpe?g|gif|webp|avif|pdf)$/i.test(entry.name)) {
      symlinkSync(path, link);
    }
  }
}

function addSources(vault, input) {
  // Only copy visible Markdown with an active record and matching bytes. Never mount the inbox.
  const ledger = join(vault, "wiki/meta/ledgers/source-ledger.json");
  if (!stat(ledger)?.isFile() || realpathSync(ledger) !== ledger) return;
  const { sources } = JSON.parse(readFileSync(ledger, "utf8"));
  for (const source of Object.values(sources)) {
    if (source.review_status !== "active") continue;
    const name = source.inbox_path ?? source.origin?.locator;
    if (
      typeof name !== "string" ||
      !name.startsWith("inbox/") ||
      !name.endsWith(".md") ||
      name.includes("\\") ||
      name.includes("\0") ||
      name.split("/").some(excluded)
    ) {
      continue;
    }
    const path = join(vault, name);
    if (!stat(path)?.isFile() || realpathSync(path) !== path) continue;
    const data = readFileSync(path);
    if (createHash("sha256").update(data).digest("hex") !== source.content_sha256) {
      console.warn("Skipping changed inbox source:", JSON.stringify(name));
      continue;
    }
    mkdirSync(dirname(join(input, name)), { recursive: true });
    writeFileSync(join(input, name), data);
  }
}

export function stageNotes(vault, input) {
  linkNotes(join(vault, "wiki"), join(input, "wiki"));
  symlinkSync(join(vault, "wiki/index.md"), join(input, "index.md"));
  addSources(vault, input);
}

async function choosePort(requested, fallback) {
  const port = Number(requested ?? fallback);
  if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error("Invalid port: " + port);
  const probe = createServer();
  const bind = (number) =>
    new Promise((ok, fail) => {
      probe.once("error", fail);
      probe.listen(number, host, ok);
    });
  try {
    await bind(port);
  } catch (error) {
    if (requested !== undefined || error.code !== "EADDRINUSE") throw error;
    await bind(0);
  }
  const available = probe.address().port;
  await new Promise((done) => probe.close(done));
  return available;
}

// Keep the Quartz HTTP and live-reload listeners on loopback.
function bindLocally(port, wsPort) {
  const listen = Server.prototype.listen;
  Server.prototype.listen = function (number, address, ...args) {
    if (number === port || number === wsPort) address = host;
    return listen.call(this, number, address, ...args);
  };
}

async function main() {
  const { values } = parseArgs({
    options: {
      vault: { type: "string" },
      "viewer-dir": { type: "string" },
      port: { type: "string" },
      "ws-port": { type: "string" },
      help: { type: "boolean" },
    },
  });
  if (values.help) return console.log(usage);
  const { vault, viewer } = resolveInputs(values.vault, values["viewer-dir"]);
  const port = await choosePort(values.port, 8080);
  const wsPort = await choosePort(values["ws-port"], 3001);
  if (port === wsPort) throw new Error("Use different HTTP and WebSocket ports");
  const quartz = checkout(viewer);

  // A real directory inside the checkout avoids the vault's ancestor .gitignore rules.
  // Quartz empties its output on every build. Give it only this run's private directory.
  const run = mkdtempSync(join(viewer, ".wiki-preview-"));
  process.on("exit", () => rmSync(run, { recursive: true, force: true }));
  process.once("SIGINT", () => process.exit(130));
  process.once("SIGTERM", () => process.exit(143));
  stageNotes(vault, join(run, "input"));
  copyFileSync(config, join(run, "quartz.config.yaml"));
  process.chdir(viewer);
  bindLocally(port, wsPort);
  const cli = join(viewer, "quartz/bootstrap-cli.mjs");
  process.argv = [
    process.execPath,
    cli,
    "build",
    "--serve",
    "--directory",
    relative(viewer, join(run, "input")),
    "--output",
    relative(viewer, join(run, "public")),
    "--config",
    join(run, "quartz.config.yaml"),
    "--port",
    String(port),
    "--wsPort",
    String(wsPort),
    "--remoteDevHost",
    host,
  ];
  console.log(`${quartz} | vault ${vault} | checkout ${viewer}`);
  console.log(`Preview http://${host}:${port}/ | reload ${host}:${wsPort} | PID ${process.pid}`);
  await import(pathToFileURL(cli).href);
}

if (process.argv[1] && realpathSync(process.argv[1]) === import.meta.filename) {
  main().catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
}
