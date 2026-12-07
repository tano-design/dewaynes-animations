"""Builds index.html from src/index.template.html, inlining the ornament SVGs."""
from pathlib import Path
root = Path(__file__).resolve().parent.parent
t = (root / "src/index.template.html").read_text()
for i in (1, 2, 3):
    t = t.replace(f"__ART{i}__", (root / f"assets/ornaments/ornament-{i}.svg").read_text().strip())
(root / "index.html").write_text(t)
print("wrote index.html", len(t))
