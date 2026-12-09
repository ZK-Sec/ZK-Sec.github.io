"""Read-only check of the built release against the public GitHub Pages site."""

from pathlib import Path
from urllib.parse import urlsplit
from urllib.request import HTTPRedirectHandler, build_opener
from xml.etree import ElementTree

ORIGIN = "https://www.zeroknowledges.com"
SITEMAP = f"{ORIGIN}/sitemap.xml"
TIMEOUT = 15


class SecureRedirects(HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, new_url):
        if urlsplit(req.full_url).scheme == "https" and urlsplit(new_url).scheme != "https":
            raise ValueError(f"Insecure redirect: {req.full_url} -> {new_url}")
        return super().redirect_request(req, fp, code, msg, headers, new_url)


opener = build_opener(SecureRedirects())
opener.addheaders = [("User-Agent", "ZK release verification/1.0")]
errors = []

for origin in ("http://zeroknowledges.com", "https://zeroknowledges.com", "http://www.zeroknowledges.com", ORIGIN):
    try:
        with opener.open(f"{origin}/", timeout=TIMEOUT) as response:
            if response.geturl() != f"{ORIGIN}/":
                errors.append(f"{origin} ends at {response.geturl()}")
    except (OSError, ValueError) as error:
        errors.append(str(error))

expected = {entry.text for entry in ElementTree.parse(Path("dist/sitemap.xml")).findall(".//{*}loc")}
try:
    with opener.open(SITEMAP, timeout=TIMEOUT) as response:
        live = {entry.text for entry in ElementTree.parse(response).findall(".//{*}loc")}
except (OSError, ValueError, ElementTree.ParseError) as error:
    errors.append(f"Sitemap unavailable: {error}")
else:
    if difference := expected - live:
        errors.append(f"Live sitemap is missing {len(difference)} candidate URLs.")
    for url in sorted(live & expected):
        try:
            with opener.open(url, timeout=TIMEOUT) as response:
                if response.geturl() != url:
                    errors.append(f"{url} unexpectedly redirected to {response.geturl()}")
        except (OSError, ValueError) as error:
            errors.append(f"{url}: {error}")

if errors:
    raise SystemExit("\n".join(errors))

print(f"Verified secure domain redirects, the live sitemap, and {len(expected)} candidate URLs.")
