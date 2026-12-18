"""Validate the guides included with the downloadable build."""
import json
from pathlib import Path
import re
import unittest
from test_yaml import parse, dump

ROOT = Path(__file__).parent
BASE = ROOT / "custom_components/pikoultimateha"
DOCS = ROOT / "docs/v08"

class Guides(unittest.TestCase):
    def test_examples(self):
        full = parse((DOCS / "maison.yaml").read_text(), "full", False)
        self.assertEqual(full, parse(dump(full, "full", 0), "full", False))
        blocks = re.findall(r"```yaml\n(.*?)```", (DOCS / "README.md").read_text(), re.S)
        self.assertEqual(parse(blocks.pop(),"dashboard",False)["slots"],4)
        self.assertEqual([parse(b,"rule","[info]" in b)["action"] for b in blocks],
                         ["pizza","coffee","wash","info"])

    def test_catalogue(self):
        items = json.loads((DOCS / "animations.json").read_text())
        self.assertEqual(len(items),61)
        for k, item in items.items():
            rule = parse(f'animations: [{k}]\ngroups: [[{{entity: light.test, target: "on"}}]]',"rule",k=="info")
            self.assertEqual(rule["need"],item["need"] or "")
            if k != "info":
                self.assertTrue((BASE / "frontend/thumbs" / (k+".webp")).is_file())

    def test_links(self):
        version = json.loads((BASE / "manifest.json").read_text())["version"]
        for path in [ROOT/"README.md",*DOCS.glob("*.md"),*(ROOT/"docs/v09").glob("*.md")]:
            text = path.read_text()
            for target in re.findall(r'\]\(([^ )]+)\)|src="([^"]+)"',text):
                url = "".join(target)
                if not url.startswith(("http","#")):
                    self.assertTrue((path.parent / url.split("#")[0]).exists(),url)
            for tag in re.findall(r"pikoultimateha.js\?v=(\d+)",text):
                self.assertEqual(tag,version.replace(".",""))
