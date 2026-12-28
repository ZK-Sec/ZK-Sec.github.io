from argparse import ArgumentParser
from gzip import compress
from json import loads
from pathlib import Path
from re import MULTILINE, findall
from urllib.parse import unquote, urlsplit
from urllib.robotparser import RobotFileParser
from xml.etree import ElementTree

from csp_policy import PolicyMetadata

parser = ArgumentParser()
parser.add_argument("--directory", default="dist", type=Path)
parser.add_argument("--require-contact-form", action="store_true")
args = parser.parse_args()
ROOT = args.directory
DOMAIN = "www.zeroknowledges.com"
ORIGIN = f"https://{DOMAIN}"


class Page(PolicyMetadata):
    def __init__(self):
        super().__init__()
        self.headings = 0
        self.heading = ""
        self.in_heading = False
        self.title = ""
        self.title_count = 0
        self.in_title = False
        self.descriptions = []
        self.visible_dates = []
        self.canonicals = []
        self.language = None
        self.alternates = {}
        self.meta = {}
        self.robots_rules = set()
        self.links = []
        self.images_without_alt = []
        self.navigation = []
        self.entry_assets = set()
        self.ids = []
        self.contact_configured = False
        self.in_schema = False
        self.schemas = []

    @property
    def canonical(self):
        return self.canonicals[0] if self.canonicals else None

    @property
    def description(self):
        return self.descriptions[0].strip() if self.descriptions else ""

    def handle_starttag(self, tag, attrs):
        super().handle_starttag(tag, attrs)
        attributes = dict(attrs)
        if tag == "html":
            self.language = attributes.get("lang")
        if tag == "link" and attributes.get("rel") == "alternate" and "hreflang" in attributes:
            assert self.in_head, "Language alternates must be in the document head"
            locale = attributes["hreflang"]
            assert locale not in self.alternates, f"Duplicate language alternate: {locale}"
            self.alternates[locale] = attributes.get("href")
        if attributes.get("id"):
            self.ids.append(attributes["id"])
        if attributes.get("data-configured") == "yes":
            self.contact_configured = True
        if tag == "script" and attributes.get("type") == "application/ld+json":
            self.in_schema = True
            self.schemas.append("")
        if tag == "time" and attributes.get("datetime"):
            self.visible_dates.append(attributes["datetime"])
        if tag == "h1":
            self.headings += 1
            self.in_heading = True
        if tag == "title":
            assert self.in_head, "The title must be in the document head"
            self.title_count += 1
            self.in_title = True
        if tag == "meta" and attributes.get("name") == "description":
            assert self.in_head, "The meta description must be in the document head"
            self.descriptions.append(attributes.get("content", ""))
        if tag == "meta" and (key := attributes.get("property") or attributes.get("name")):
            self.meta[key] = attributes.get("content", "")
        if tag == "meta" and attributes.get("name", "").lower() in {"robots", "googlebot", "bingbot"}:
            self.robots_rules.update(rule.strip().lower() for rule in attributes.get("content", "").split(","))
        if tag == "meta" and attributes.get("property") == "og:image" and attributes.get("content"):
            self.links.append(attributes["content"])
        if tag == "link" and attributes.get("rel") == "canonical":
            assert self.in_head, "The canonical must be in the document head"
            self.canonicals.append(attributes.get("href"))
        if tag == "img" and attributes.get("alt") is None:
            self.images_without_alt.append(attributes.get("src", "(no source)"))
        if tag in {"a", "link", "script", "img"}:
            target = attributes.get("href") or attributes.get("src")
            if target:
                self.links.append(target)
                if tag == "script" or (tag == "link" and attributes.get("rel") in {"stylesheet", "modulepreload"}):
                    self.entry_assets.add(target)
                if tag == "a":
                    self.navigation.append(target)

    def handle_endtag(self, tag):
        super().handle_endtag(tag)
        if tag == "title":
            self.in_title = False
        if tag == "h1":
            self.in_heading = False
        if tag == "script":
            self.in_schema = False

    def handle_data(self, data):
        super().handle_data(data)
        if self.in_title:
            self.title += data
        if self.in_heading:
            self.heading += data
        if self.in_schema:
            self.schemas[-1] += data

    def blocks_indexing(self):
        return bool(self.robots_rules & {"noindex", "none"})


assert (ROOT / "CNAME").read_text().strip() == DOMAIN
assert (ROOT / ".nojekyll").is_file(), "Astro's _astro directory must be served by GitHub Pages"
robots = (ROOT / "robots.txt").read_text().splitlines()
assert f"Sitemap: {ORIGIN}/sitemap.xml" in robots, "robots.txt must advertise the canonical sitemap"
crawl_policy = RobotFileParser()
crawl_policy.parse(robots)
sitemap = ElementTree.parse(ROOT / "sitemap.xml").getroot()
sitemap_ns = {"sitemap": "http://www.sitemaps.org/schemas/sitemap/0.9"}
assert sitemap.tag == f"{{{sitemap_ns['sitemap']}}}urlset", "Incorrect sitemap format"
entries = [element.text for element in sitemap.findall("./sitemap:url/sitemap:loc", sitemap_ns)]
assert entries and len(entries) == len(set(entries)), "Missing or duplicate sitemap entries"
sitemap_dates = {
    item.findtext("sitemap:loc", namespaces=sitemap_ns): item.findtext("sitemap:lastmod", namespaces=sitemap_ns)
    for item in sitemap.findall("sitemap:url", sitemap_ns)
    if item.find("sitemap:lastmod", sitemap_ns) is not None
}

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
    policy_error = page.policy_error()
    assert policy_error is None, f"{file}: {policy_error}"

    assert not page.images_without_alt, f"{file}: images missing alt: {page.images_without_alt}"
    assert page.headings == 1, f"{file}: expected one h1"
    assert page.title_count == 1 and page.title.strip() and page.title not in titles, f"{file}: missing or duplicate title"
    assert len(page.descriptions) == 1 and page.description and page.description not in descriptions, (
        f"{file}: missing or duplicate description"
    )
    assert page.meta.get("og:title") == page.meta.get("twitter:title") == page.title, f"{file}: inconsistent social titles"
    assert page.meta.get("og:description") == page.meta.get("twitter:description") == page.description, f"{file}: inconsistent social descriptions"
    assert page.meta.get("og:image") and page.meta["og:image"] == page.meta.get("twitter:image"), f"{file}: inconsistent social images"
    assert page.meta.get("og:image:alt") and page.meta["og:image:alt"] == page.meta.get("twitter:image:alt"), f"{file}: inconsistent social image descriptions"
    image_path = urlsplit(page.meta["og:image"]).path
    assert (ROOT / image_path.lstrip("/")).is_file(), f"{file}: missing sharing image"
    if page.language == "tr":
        assert image_path.startswith("/social/"), f"{file}: missing localized image"
    descriptions.add(page.description)
    titles.add(page.title)

    schemas = [loads(raw_schema) for raw_schema in page.schemas]
    parts = file.relative_to(ROOT).parts
    articles = [schema for schema in schemas if schema.get("@type") == "Article"]
    is_turkish_guide = parts in {
        ("tr", "web-api-guvenlik-incelemesi", "index.html"),
        ("tr", "yapay-zeka-guvenlik-incelemesi", "index.html"),
        ("tr", "dis-saldiri-yuzeyi-kapsam-rehberi", "index.html"),
        ("tr", "guvenli-yazilim-atolyesi-kapsam-rehberi", "index.html"),
        ("tr", "ornek-guvenlik-inceleme-raporu", "index.html"),
    }
    is_resource_article = (len(parts) == 3 and parts[0] == "resources") or is_turkish_guide
    assert len(articles) == int(is_resource_article), f"{file}: unexpected article markup"
    assert page.meta.get("og:type") == ("article" if is_resource_article else "website"), f"{file}: incorrect social page type"
    if articles:
        article = articles[0]
        assert article.get("inLanguage") == ("tr" if is_turkish_guide else "en"), f"{file}: incorrect article language"
        assert article.get("headline") == " ".join(page.heading.split()), f"{file}: article headline differs from h1"
        assert article.get("mainEntityOfPage") == page.canonical, f"{file}: article URL differs from canonical"
        assert article.get("image") == page.meta.get("og:image"), f"{file}: article image differs from social image"
        assert set(article.get("citation", [])) <= set(page.links), f"{file}: citations must link to visible sources"
        assert article.get("description") == page.description, f"{file}: article description differs from metadata"
        published = article.get("datePublished")
        assert published and page.meta.get("article:published_time") == published and published in page.visible_dates, (
            f"{file}: guide publication date must agree in the page, social metadata, and Article schema"
        )
        modified = article.get("dateModified")
        if modified:
            assert modified in page.visible_dates and page.meta.get("article:modified_time") == modified, (
                f"{file}: guide update date must agree in the page, social metadata, and Article schema"
            )
        assert sitemap_dates.get(page.canonical) == (modified or published)[:10], (
            f"{file}: sitemap lastmod must reflect the latest dated content"
        )
        assert article.get("author", {}).get("@id") == f"{ORIGIN}/#organization", f"{file}: incorrect article author"
        assert article.get("publisher", {}).get("@id") == f"{ORIGIN}/#organization", f"{file}: incorrect article publisher"
        expected_image = f"/social/{parts[1]}.jpg"
        assert page.meta["og:image"] == f"{ORIGIN}{expected_image}", f"{file}: incorrect article sharing image"
    if file == ROOT / "index.html":
        organizations = [schema for schema in schemas if schema.get("@type") == "Organization"]
        assert len(organizations) == 1, "The homepage must declare one Organization entity"
        organization = organizations[0]
        assert organization.get("@id") == f"{ORIGIN}/#organization", "Incorrect Organization ID"
        assert organization.get("name") == page.meta.get("og:site_name"), "Inconsistent organization name"
        assert organization.get("description") == page.description, "Inconsistent organization description"
        catalog = organization["hasOfferCatalog"]
        assert catalog["url"] == f"{ORIGIN}/services/", "Incorrect offer catalog URL"
        listed_services = [offer["itemOffered"]["@id"] for offer in catalog["itemListElement"]]
        expected_services = {
            f"{url}#service" for url in entries if urlsplit(url).path.count("/") == 3
            and urlsplit(url).path.split("/")[1] in {"engagements", "services"}
        }
        assert set(listed_services) == expected_services, "Offer catalog differs from sitemap"
        assert len(listed_services) == len(expected_services), "Duplicate offers in catalog"
        websites = [schema for schema in schemas if schema.get("@type") == "WebSite"]
        assert len(websites) == 1, "The homepage must declare one WebSite entity"
        assert websites[0].get("@id") == f"{ORIGIN}/#website", "Incorrect WebSite ID"
        assert websites[0].get("name") == page.meta.get("og:site_name"), "Inconsistent homepage site name"
        assert websites[0].get("publisher", {}).get("@id") == f"{ORIGIN}/#organization", "Incorrect website publisher"
    for schema in schemas:
        assert schema.get("@context") == "https://schema.org", f"{file}: missing Schema.org context"
        if schema.get("@type") in {"Organization", "Service", "WebSite"}:
            assert schema.get("url") == page.canonical, f"{file}: structured URL differs from canonical"
        if schema.get("@type") == "BreadcrumbList":
            crumbs = schema["itemListElement"]
            assert crumbs and crumbs[-1].get("item") == page.canonical, f"{file}: breadcrumb destination differs from canonical"

    is_turkish_service = len(parts) == 4 and parts[:2] == ("tr", "hizmetler")
    if (len(parts) == 3 and parts[0] in {"engagements", "services"}) or is_turkish_service:
        service_schemas = [schema for schema in schemas if schema.get("@type") == "Service"]
        assert len(service_schemas) == 1, f"{file}: expected one structured service"
        service = service_schemas[0]
        expected_service_name = " ".join(page.heading.split()) if is_turkish_service else page.title.partition(" | ")[0]
        assert service.get("name") == expected_service_name, f"{file}: inconsistent structured service name"
        assert service.get("description") == page.description, f"{file}: structured service description differs from metadata"
        assert service.get("provider", {}).get("@id") == f"{ORIGIN}/#organization", f"{file}: incorrect service provider"

    if file.name == "index.html":
        directory = file.parent.relative_to(ROOT).as_posix()
        path = "/" if directory == "." else f"/{directory}/"
        assert page.canonicals == [f"{ORIGIN}{path}"], f"{file}: canonical mismatch"
        assert page.meta.get("og:url") == page.canonical, f"{file}: social URL differs from canonical"
        assert not page.blocks_indexing(), f"{file}: sitemap page blocks indexing"
        canonicals.add(page.canonical)
        site_links[path] = {
            url.path for target in page.navigation
            if (url := urlsplit(target)).netloc in {"", DOMAIN} and url.path.startswith("/")
        }
    elif file == ROOT / "404.html":
        assert not page.canonicals, f"{file}: error page declares a canonical"
        assert page.blocks_indexing(), f"{file}: error page should block indexing"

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
canonical_pages = {page.canonical: page for page in pages.values() if page.canonical}
for canonical, page in canonical_pages.items():
    expected_language = "tr" if urlsplit(canonical).path.startswith("/tr/") else "en"
    assert page.language == expected_language, f"{canonical}: incorrect document language"
    if not page.alternates:
        assert expected_language == "en", f"{canonical}: missing language alternates"
        continue
    assert {"en", "tr"} <= page.alternates.keys() <= {"en", "tr", "x-default"}, (
        f"{canonical}: unexpected language alternate set"
    )
    assert page.alternates[expected_language] == canonical, f"{canonical}: missing self-reference"
    for locale, alternate in page.alternates.items():
        alternate_page = canonical_pages.get(alternate)
        assert alternate_page is not None, f"{canonical}: alternate is not a canonical sitemap URL: {alternate}"
        assert alternate_page.alternates == page.alternates, f"{canonical}: alternate set differs on {alternate}"
        if locale != "x-default":
            assert alternate_page.language == locale, f"{canonical}: wrong alternate language for {alternate}"

llms = (ROOT / "llms.txt").read_text(encoding="utf-8")
brand = pages[ROOT / "index.html"].meta["og:site_name"]
assert llms.startswith(f"# {brand}\n\n> "), "llms.txt must lead with the brand and summary"
llms_links = findall(r"^- \[[^\]\n]+\]\(([^)]+)\): .+$", llms, flags=MULTILINE)
expected_llms_links = set(entries) - {f"{ORIGIN}/", f"{ORIGIN}/privacy/", f"{ORIGIN}/resources/"}
assert set(llms_links) == expected_llms_links, "llms.txt does not match the public content catalog"
assert len(llms_links) == len(expected_llms_links), "Duplicate links in llms.txt"

for url in [*entries, f"{ORIGIN}/llms.txt"]:
    for bot in ("Googlebot", "Bingbot", "OAI-SearchBot", "ChatGPT-User", "Claude-SearchBot",
                "Claude-User", "PerplexityBot", "Perplexity-User"):
        assert crawl_policy.can_fetch(bot, url), f"robots.txt blocks {bot} from {url}"
assert {"about", "services", "contact"} <= set(pages[ROOT / "index.html"].ids), "Keep legacy home section links"
if args.require_contact_form:
    contact_page = pages.get(ROOT / "contact" / "index.html")
    assert contact_page and contact_page.contact_configured, "The release must include a configured contact form"

# The two directory URLs appeared as missing in Search Console. Keep their
# localized comparison pages and links to/from each service in the release.
for directory in ("/engagements/", "/tr/hizmetler/"):
    assert directory in site_links, f"Missing service directory: {directory}"
    children = {path for path in site_links if path.startswith(directory) and path != directory}
    assert children and children <= site_links[directory], f"Incomplete directory: {directory}"
    for child in children:
        assert directory in site_links[child], f"{child} has no link back to {directory}"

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
print(f"Verified {len(entries)} sitemap URLs, HTML metadata, reciprocal language alternates, local links, navigation, crawler access, llms.txt, and CNAME.")
