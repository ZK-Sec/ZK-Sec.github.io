from argparse import ArgumentParser
from gzip import compress
from html.parser import HTMLParser
from json import loads
from pathlib import Path
from urllib.parse import unquote, urlsplit
from xml.etree import ElementTree

parser = ArgumentParser()
parser.add_argument("--directory", default="dist", type=Path)
parser.add_argument("--require-contact-form", action="store_true")
args = parser.parse_args()
ROOT = args.directory
DOMAIN = "www.zeroknowledges.com"
ORIGIN = f"https://{DOMAIN}"


class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.headings = 0
        self.title = ""
        self.in_title = False
        self.description = ""
        self.canonical = None
        self.links = []
        self.navigation = []
        self.entry_assets = set()
        self.ids = []
        self.contact_configured = False
        self.in_schema = False
        self.schemas = []

    def handle_starttag(self, tag, attrs):
        attributes = dict(attrs)
        if attributes.get("id"):
            self.ids.append(attributes["id"])
        if attributes.get("data-configured") == "yes":
            self.contact_configured = True
        if tag == "script" and attributes.get("type") == "application/ld+json":
            self.in_schema = True
            self.schemas.append("")
        if tag == "h1":
            self.headings += 1
        if tag == "title":
            self.in_title = True
        if tag == "meta" and attributes.get("name") == "description":
            self.description = attributes.get("content", "")
        if tag == "meta" and attributes.get("property") == "og:image" and attributes.get("content"):
            self.links.append(attributes["content"])
        if tag == "link" and attributes.get("rel") == "canonical":
            self.canonical = attributes.get("href")
        if tag in {"a", "link", "script", "img"}:
            target = attributes.get("href") or attributes.get("src")
            if target:
                self.links.append(target)
                if tag == "script" or (tag == "link" and attributes.get("rel") in {"stylesheet", "modulepreload"}):
                    self.entry_assets.add(target)
                if tag == "a":
                    self.navigation.append(target)

    def handle_endtag(self, tag):
        if tag == "title":
            self.in_title = False
        if tag == "script":
            self.in_schema = False

    def handle_data(self, data):
        if self.in_title:
            self.title += data
        if self.in_schema:
            self.schemas[-1] += data


assert (ROOT / "CNAME").read_text().strip() == DOMAIN
assert (ROOT / ".nojekyll").is_file(), "Astro's _astro directory must be served by GitHub Pages"
robots = (ROOT / "robots.txt").read_text().splitlines()
assert f"Sitemap: {ORIGIN}/sitemap.xml" in robots, "robots.txt must advertise the canonical sitemap"
sitemap = ElementTree.parse(ROOT / "sitemap.xml")
entries = [element.text for element in sitemap.findall(".//{*}loc")]
assert entries and len(entries) == len(set(entries)), "Missing or duplicate sitemap entries"

canonicals = set()
titles = set()
descriptions = set()
site_links = {}
pages = {}
for file in sorted(ROOT.rglob("*.html")):
    page = Page()
    page.feed(file.read_text())
    assert len(page.ids) == len(set(page.ids)), f"{file}: duplicate element IDs"
    pages[file] = page

for file, page in pages.items():
    if file == ROOT / "index.html":
        entry_assets = [ROOT / target.lstrip("/") for target in page.entry_assets if target.startswith("/")]
        compressed_size = sum(len(compress(asset.read_bytes())) for asset in [file, *entry_assets])
        assert compressed_size <= 36 * 1024, f"Initial home HTML, JS, and CSS exceed 36 KiB gzip: {compressed_size}"
        print(f"Initial home HTML, JS, and CSS: {compressed_size / 1024:.1f} KiB gzip.")
    assert page.headings == 1, f"{file}: expected one h1"
    assert page.title.strip() and page.title not in titles, f"{file}: missing or duplicate title"
    assert page.description.strip() and page.description not in descriptions, (
        f"{file}: missing or duplicate description"
    )
    descriptions.add(page.description)
    titles.add(page.title)

    schemas = [loads(raw_schema) for raw_schema in page.schemas]
    for schema in schemas:
        assert schema.get("@context") == "https://schema.org", f"{file}: missing Schema.org context"
        if schema.get("@type") in {"Organization", "Service"}:
            assert schema.get("url") == page.canonical, f"{file}: structured URL differs from canonical"
        if schema.get("@type") == "BreadcrumbList":
            crumbs = schema["itemListElement"]
            assert crumbs and crumbs[-1].get("item") == page.canonical, f"{file}: breadcrumb destination differs from canonical"

    parts = file.relative_to(ROOT).parts
    if len(parts) == 3 and parts[0] in {"engagements", "services"}:
        service_schemas = [schema for schema in schemas if schema.get("@type") == "Service"]
        assert len(service_schemas) == 1, f"{file}: expected one structured service"
        service = service_schemas[0]
        assert service.get("name") == page.title.partition(" | ")[0], f"{file}: structured service name differs from title"
        assert service.get("description") == page.description, f"{file}: structured service description differs from metadata"
        assert service.get("provider", {}).get("@id") == f"{ORIGIN}/#organization", f"{file}: incorrect service provider"

    if file.name == "index.html":
        directory = file.parent.relative_to(ROOT).as_posix()
        path = "/" if directory == "." else f"/{directory}/"
        assert page.canonical == f"{ORIGIN}{path}", f"{file}: canonical mismatch"
        canonicals.add(page.canonical)
        site_links[path] = {
            url.path for target in page.navigation
            if (url := urlsplit(target)).netloc in {"", DOMAIN} and url.path.startswith("/")
        }

    for target in page.links:
        url = urlsplit(target)
        if url.netloc not in {"", DOMAIN} or url.scheme not in {"", "http", "https"}:
            continue
        if not url.path and url.fragment:
            destination = file
        elif url.path.startswith("/"):
            destination = ROOT / url.path.lstrip("/")
            if url.path.endswith("/"):
                destination /= "index.html"
        else:
            continue
        assert destination.is_file(), f"{file}: broken link to {target}"
        if url.fragment and destination in pages:
            assert unquote(url.fragment) in pages[destination].ids, f"{file}: missing anchor in {target}"

assert canonicals == set(entries), "Sitemap and canonical pages differ"
assert {"about", "services", "contact"} <= set(pages[ROOT / "index.html"].ids), "Keep legacy home section links"
if args.require_contact_form:
    contact_page = pages.get(ROOT / "contact" / "index.html")
    assert contact_page and contact_page.contact_configured, "The release must include a configured contact form"

reachable = set()
pending = ["/"]
while pending:
    path = pending.pop()
    if path in reachable:
        continue
    reachable.add(path)
    pending.extend(site_links.get(path, set()) - reachable)

orphans = set(site_links) - reachable
assert not orphans, f"Pages unreachable from homepage navigation: {sorted(orphans)}"
print(f"Verified {len(entries)} sitemap URLs, HTML metadata, local links, navigation, and CNAME.")
