"""Read-only check of the built release against the public GitHub Pages site."""

from argparse import ArgumentParser
from pathlib import Path
from urllib.error import HTTPError, URLError
from urllib.robotparser import RobotFileParser
from urllib.parse import urlsplit
from urllib.request import HTTPRedirectHandler, Request, build_opener
from xml.etree import ElementTree

from csp_policy import PolicyMetadata

ORIGIN = "https://www.zeroknowledges.com"
SITEMAP = f"{ORIGIN}/sitemap.xml"
TIMEOUT = 15
parser = ArgumentParser(description=__doc__)
parser.add_argument("--directory", default=Path("dist"), type=Path, help="directory containing the built candidate")
DIST = parser.parse_args().directory
if not (DIST / "index.html").is_file() or not (DIST / "sitemap.xml").is_file():
    parser.error(f"{DIST} is not a built site directory")
CRAWLER_AGENTS = (
    "Googlebot", "Bingbot", "Applebot", "DuckDuckBot", "OAI-SearchBot", "ChatGPT-User",
    "Claude-SearchBot", "Claude-User", "PerplexityBot", "Perplexity-User",
)


class SecureRedirects(HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, new_url):
        if urlsplit(req.full_url).scheme == "https" and urlsplit(new_url).scheme != "https":
            raise ValueError(f"Insecure redirect: {req.full_url} -> {new_url}")
        return super().redirect_request(req, fp, code, msg, headers, new_url)


class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, new_url):
        return None


class SearchMetadata(PolicyMetadata):
    def __init__(self):
        super().__init__()
        self.canonicals = []
        self.email_links = []
        self.robots_rules = set()
        self.in_title = False
        self.title = ""
        self.description = ""
        self.inquiry_email_links = []

    def handle_starttag(self, tag, attrs):
        super().handle_starttag(tag, attrs)
        attributes = dict(attrs)
        if tag == "link" and attributes.get("rel", "").lower() == "canonical":
            self.canonicals.append(attributes.get("href"))
        if tag == "a" and (attributes.get("href") or "").startswith("mailto:"):
            self.email_links.append(attributes["href"])
        if tag == "a" and "data-inquiry-email" in attributes:
            self.inquiry_email_links.append(attributes.get("href") or "")
        if tag == "title":
            self.in_title = True
        if tag == "meta":
            name = attributes.get("name", "").lower()
            content = attributes.get("content", "")
            if name == "description":
                self.description = content
            if name in {"robots", "googlebot", "bingbot"}:
                self.robots_rules.update(rule.strip().lower() for rule in content.split(","))

    def handle_endtag(self, tag):
        super().handle_endtag(tag)
        if tag == "title":
            self.in_title = False

    def handle_data(self, data):
        super().handle_data(data)
        if self.in_title:
            self.title += data


def read_metadata(response):
    metadata = SearchMetadata()
    metadata.feed(response.read().decode(response.headers.get_content_charset() or "utf-8"))
    return metadata


def open_url(client, request):
    try:
        return client.open(request, timeout=TIMEOUT)
    except (TimeoutError, URLError) as error:
        if not isinstance(getattr(error, "reason", error), TimeoutError):
            raise
        return client.open(request, timeout=TIMEOUT)


def verify_edge_headers(response, label, errors):
    policies = response.headers.get_all("Content-Security-Policy", [])
    directives = {directive.strip() for policy in policies for directive in policy.split(";")}
    if "frame-ancestors 'none'" not in directives:
        errors.append(f"{label}: missing HTTP frame-ancestors protection")
    if response.headers.get("X-Content-Type-Options", "").strip().lower() != "nosniff":
        errors.append(f"{label}: missing X-Content-Type-Options: nosniff")
    hsts = response.headers.get("Strict-Transport-Security", "")
    attributes = [item.strip().partition("=") for item in hsts.split(";")]
    max_age = next((value.strip() for name, _, value in attributes if name.strip().lower() == "max-age"), "")
    if not max_age.isdecimal() or int(max_age) <= 0:
        errors.append(f"{label}: missing a positive HSTS max-age")


def sitemap_pages(tree):
    return [(entry.findtext("{*}loc"), entry.findtext("{*}lastmod")) for entry in tree.findall(".//{*}url")]


opener = build_opener(SecureRedirects())
opener.addheaders = [("User-Agent", "ZK release verification/1.0")]
errors = []

for origin in ("http://zeroknowledges.com", "https://zeroknowledges.com", "http://www.zeroknowledges.com", ORIGIN):
    try:
        with open_url(opener, f"{origin}/") as response:
            if response.geturl() != f"{ORIGIN}/":
                errors.append(f"{origin} ends at {response.geturl()}")
    except (OSError, ValueError) as error:
        errors.append(str(error))

# Inspect the first response so a redirect chain cannot hide a scheme downgrade.
direct = build_opener(NoRedirect())
direct.addheaders = opener.addheaders
alias_targets = {
    "/index.html": "/",
    "/contact?engagement=ai-security-review": "/contact/?engagement=ai-security-review",
    "/services/index.html?utm_source=chatgpt.com": "/services/?utm_source=chatgpt.com",
    "/engagements/ai-security-review": "/engagements/ai-security-review/",
}
for origin in (ORIGIN, "http://zeroknowledges.com", "https://zeroknowledges.com", "http://www.zeroknowledges.com"):
    for alias, target in alias_targets.items():
        try:
            with open_url(direct, f"{origin}{alias}") as response:
                errors.append(f"{origin}{alias}: returned {response.status} instead of a canonical redirect")
        except HTTPError as error:
            with error:
                if error.code != 301 or error.headers.get("Location") != f"{ORIGIN}{target}":
                    errors.append(f"{origin}{alias}: expected a direct 301 to {ORIGIN}{target}")
        except OSError as error:
            errors.append(f"{origin}{alias}: {error}")

expected_dates = dict(sitemap_pages(ElementTree.parse(DIST / "sitemap.xml")))
expected = set(expected_dates)
try:
    with open_url(opener, f"{ORIGIN}/robots.txt") as response:
        robots = response.read().decode("utf-8").splitlines()
        if f"Sitemap: {SITEMAP}" not in robots:
            errors.append("Live robots.txt does not advertise the canonical sitemap.")
        crawl_policy = RobotFileParser()
        crawl_policy.parse(robots)
        for bot in CRAWLER_AGENTS:
            blocked = sorted(url for url in expected | {f"{ORIGIN}/llms.txt"} if not crawl_policy.can_fetch(bot, url))
            if blocked:
                errors.append(f"Live robots.txt blocks {bot} from {len(blocked)} candidate URLs.")
except (OSError, ValueError) as error:
    errors.append(f"Live robots.txt unavailable: {error}")

try:
    with open_url(opener, f"{ORIGIN}/llms.txt") as response:
        if response.geturl() != f"{ORIGIN}/llms.txt" or response.headers.get_content_type() != "text/plain":
            errors.append("Live llms.txt must be a plain-text response at its canonical URL.")
        if response.read() != (DIST / "llms.txt").read_bytes():
            errors.append("Live llms.txt differs from the built release.")
except (OSError, ValueError) as error:
    errors.append(f"Live llms.txt unavailable: {error}")

candidate_home = SearchMetadata()
candidate_home.feed((DIST / "index.html").read_text(encoding="utf-8"))
for bot in CRAWLER_AGENTS:
    request = Request(f"{ORIGIN}/", headers={"User-Agent": bot})
    try:
        with open_url(opener, request) as response:
            metadata = read_metadata(response)
            if (response.geturl() != f"{ORIGIN}/" or response.headers.get("CF-Mitigated")
                    or metadata.canonicals != [f"{ORIGIN}/"] or metadata.title != candidate_home.title):
                errors.append(f"{bot}: homepage response differs from the published canonical page.")
    except (OSError, ValueError) as error:
        errors.append(f"{bot}: homepage retrieval failed: {error}")

try:
    with open_url(opener, SITEMAP) as response:
        entries = sitemap_pages(ElementTree.parse(response))
        live_dates = dict(entries)
        live = set(live_dates)
        if len(entries) != len(live):
            errors.append("Live sitemap contains duplicate URLs.")
except (OSError, ValueError, ElementTree.ParseError) as error:
    errors.append(f"Sitemap unavailable: {error}")
else:
    if difference := expected - live:
        errors.append(f"Live sitemap is missing {len(difference)} candidate URLs.")
    if extra := live - expected:
        errors.append(f"Live sitemap includes {len(extra)} URLs outside the candidate.")
    for url in sorted(live & expected):
        if live_dates[url] != expected_dates[url]:
            errors.append(f"{url}: live sitemap lastmod differs from the built release")
        try:
            with open_url(opener, url) as response:
                if response.geturl() != url:
                    errors.append(f"{url} unexpectedly redirected to {response.geturl()}")
                verify_edge_headers(response, url, errors)
                metadata = read_metadata(response)
                if metadata.canonicals != [url]:
                    errors.append(f"{url}: unexpected canonical {metadata.canonicals}")
                if error := metadata.policy_error():
                    errors.append(f"{url}: {error}")
                robots_headers = response.headers.get_all("X-Robots-Tag", [])
                header_rules = {
                    directive.rsplit(":", maxsplit=1)[-1].strip().lower()
                    for header in robots_headers
                    for directive in header.split(",")
                }
                if {"noindex", "none"} & (metadata.robots_rules | header_rules):
                    errors.append(f"{url}: indexing is blocked by a robots directive")
                candidate = SearchMetadata()
                candidate.feed((DIST / urlsplit(url).path.lstrip("/") / "index.html").read_text(encoding="utf-8"))
                if url == f"{ORIGIN}/contact/" and (
                    not candidate.inquiry_email_links or metadata.inquiry_email_links != candidate.inquiry_email_links
                    or any(not link.startswith("mailto:") for link in metadata.inquiry_email_links)
                ):
                    errors.append("The live contact page does not preserve the built email draft links.")
                if (metadata.title, metadata.description) != (candidate.title, candidate.description):
                    errors.append(f"{url}: live title or description differs from the built release")
                if metadata.email_links != candidate.email_links:
                    errors.append(f"{url}: live email links differ from the built release")
        except (OSError, ValueError) as error:
            errors.append(f"{url}: {error}")

try:
    with open_url(opener, f"{ORIGIN}/__missing-page-release-check__/") as response:
        errors.append(f"Missing URL returned HTTP {response.status} instead of 404.")
except HTTPError as error:
    with error as response:
        if error.code != 404:
            errors.append(f"Missing URL returned HTTP {error.code} instead of 404.")
        else:
            verify_edge_headers(response, "Live 404", errors)
            metadata = read_metadata(response)
            if not metadata.robots_rules & {"noindex", "none"}:
                errors.append("The live 404 does not include a noindex directive.")
            if error := metadata.policy_error():
                errors.append(f"Live 404: {error}")
except (OSError, ValueError) as error:
    errors.append(f"Could not verify the live 404: {error}")

if errors:
    raise SystemExit("\n".join(errors))

print(f"Verified canonical redirects, live robots and sitemap, contact email fallback, metadata, CSP, and edge security headers for {len(expected)} URLs, and the 404.")
