"""Check the Imsight routes and local runtime in an isolated skill installation."""

from __future__ import annotations

import json
import re
import shutil
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


class SkillBundleTests(unittest.TestCase):
    """Verify discovery and the resources needed outside the source checkout."""

    def test_parent_routes(self) -> None:
        """Check that each registered operation resolves through the only public entrypoint."""
        self.assertEqual(list(ROOT.rglob("SKILL.md")), [ROOT / "SKILL.md"])
        parent = (ROOT / "SKILL.md").read_text(encoding="utf-8")
        contract = json.loads((ROOT / "config/capabilities.json").read_text(encoding="utf-8"))
        children = {p.parent.name for p in ROOT.glob("subskills/*/SKILL-MAIN.md")}
        self.assertEqual(children, {item["id"] for item in contract["capabilities"]})
        self.assertEqual(len(children), 16)
        self.assertIn("deploy-viewer", children)
        for name in children:
            path = f"subskills/{name}/SKILL-MAIN.md"
            self.assertIn(f"| `imsight-obsidian-wiki->{name}` |", parent)
            self.assertIn(f"]({path})", parent)
            child = (ROOT / path).read_text(encoding="utf-8")
            self.assertIn(f"\nname: {name}\n", child)
            self.assertIn("\n  skill_invocation_notation:", child)
            for sibling in re.findall(r"imsight-obsidian-wiki->([a-z-]+)", child):
                self.assertIn(sibling, children)

    def test_standalone_copy(self) -> None:
        """Run the installed tools from another directory without site packages."""
        with tempfile.TemporaryDirectory() as temporary:
            work = Path(temporary).resolve()
            root = shutil.copytree(ROOT, work / "installed skills" / ROOT.name)
            vault = work / "user vault"

            def run(script: str, *args: str) -> str:
                return subprocess.check_output(
                    [sys.executable, "-I", "-B", "-S", root / "scripts" / script, *args],
                    cwd=work,
                    text=True,
                )

            core = "claude-obsidian.py"
            self.assertTrue(json.loads(run(core, "contracts", "--check-only"))["valid"])
            plan = json.loads(run(core, "init", str(vault)))
            self.assertFalse(vault.exists())
            self.assertTrue(
                {".raw/.manifest.json", ".obsidian/app.json", "wiki/index.md"}
                <= set(plan["changed_paths"])
            )
            vault.mkdir()
            (vault / "wiki").mkdir()
            (vault / ".raw").mkdir()
            templates = run("wiki-mode.py", "--vault", str(vault), "templates").splitlines()
            self.assertEqual(len(templates), 6)
            for template in templates:
                self.assertTrue(template.startswith("subskills/wiki-mode/templates/"))
                self.assertTrue((root / template).is_file())


if __name__ == "__main__":
    unittest.main()
