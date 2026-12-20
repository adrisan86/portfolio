"""Static checks for both language versions. No network or third-party packages."""
from collections import Counter
from html.parser import HTMLParser
from pathlib import Path
import re
import unittest
from xml.etree import ElementTree

ROOT = Path(__file__).resolve().parents[1]


class Site(HTMLParser):
    def __init__(self):
        super().__init__()
        self.tags = []
        self.feed((ROOT / "index.html").read_text(encoding="utf-8"))
        self.close()

    def handle_starttag(self, tag, attrs):
        self.tags.append((tag, dict(attrs)))


class Portfolio(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.tags = Site().tags
        cls.ids = [attrs["id"] for _, attrs in cls.tags if "id" in attrs]

    def test_internal_links_and_controls(self):
        self.assertEqual(len(self.ids), len(set(self.ids)))
        for _, attrs in self.tags:
            href = attrs.get("href", "")
            if href.startswith("#"):
                self.assertIn(href[1:], self.ids)
            for attr in ("aria-controls", "aria-labelledby", "for"):
                for target in attrs.get(attr, "").split():
                    self.assertIn(target, self.ids)

    def test_static_navigation(self):
        for name, target in [("contact-link", "contact"), ("ux-up", "top")]:
            links = [a for tag, a in self.tags if tag == "a" and name in a.get("class", "").split()]
            self.assertEqual([a["href"] for a in links], ["#es-" + target, "#en-" + target])
            self.assertTrue(all(a.get("aria-label") for a in links))

    def test_language_parity(self):
        suffixes = lambda lang: {i[3:] for i in self.ids if i.startswith(lang + "-")}
        self.assertEqual(suffixes("es"), suffixes("en"))
        self.assertTrue({"services", "vertical", "cases", "projects", "sabadell", "santander",
                         "experience", "contact", "homelab", "faq"}.issubset(suffixes("es")))
        self.assertTrue((ROOT / "404.html").is_file())
        self.assertEqual([a["data-lang"] for _, a in self.tags if "data-lang" in a], ["es", "en"])

    def test_projects_and_filters(self):
        groups = Counter(a["data-category"] for _, a in self.tags if "data-category" in a)
        filters = Counter(a["data-filter"] for _, a in self.tags if "data-filter" in a)
        self.assertEqual(set(filters), set(groups))
        self.assertTrue(all(n == 2 for n in filters.values()))
        links = [a.get("href") for tag, a in self.tags if tag == "a"]
        for repo in ("integration-desk", "image-to-cad-community", "smart-grocery-basket",
                     "jobnavigator-community", "ritmo-player", "absolute-ear-community"):
            self.assertGreaterEqual(links.count("https://github.com/adrisan86/" + repo), 2)

    def test_contact_and_downloads(self):
        links = [a for tag, a in self.tags if tag == "a"]
        emails = [a["href"] for a in links if a.get("href", "").startswith("mailto:")]
        self.assertEqual(len(emails), 2)
        for link in emails:
            self.assertRegex(link, r"^mailto:[^@?]+@[^?]+[?]subject=.+&body=.+")
        for lang in ("es", "en"):
            pdf = f"cv/adrian-sanchis-{lang}.pdf"
            self.assertGreaterEqual(sum(a.get("href") == pdf and "download" in a for a in links), 2)
            self.assertTrue((ROOT / pdf).read_bytes().startswith(b"%PDF-"))

    def test_assets_and_images(self):
        for tag, attrs in self.tags:
            if tag == "img":
                self.assertIn("alt", attrs)
            for attr in ("src", "href"):
                path = attrs.get(attr, "")
                if path and not path.startswith(("#", "https://", "mailto:")):
                    self.assertTrue((ROOT / path).is_file(), path)
        for name in ("api.svg", "icon.svg"):
            self.assertTrue(ElementTree.parse(ROOT / name).getroot().tag.endswith("svg"))
        css = (ROOT / "style.css").read_text(encoding="utf-8")
        for url in re.findall(r'url\("([^"]+)"\)', css):
            self.assertTrue((ROOT / url).is_file(), url)
        self.assertEqual((ROOT / "fonts/dm-sans.woff2").read_bytes()[:4], b"wOF2")


if __name__ == "__main__":
    unittest.main()
