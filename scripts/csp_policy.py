"""Check the policy delivered with a static Astro page."""

from base64 import b64encode
from hashlib import sha256
from html.parser import HTMLParser


class PolicyMetadata(HTMLParser):
    def __init__(self):
        super().__init__()
        self.in_head = False
        self.content_policies = []
        self.inline_script = None
        self.inline_scripts = []
        self.executable_before_policy = False

    def handle_starttag(self, tag, attrs):
        attributes = dict(attrs)
        if tag == "head":
            self.in_head = True
        if tag == "meta" and (attributes.get("http-equiv") or "").lower() == "content-security-policy":
            if self.in_head:
                self.content_policies.append(attributes.get("content", ""))
        script_type = (attributes.get("type") or "").strip().lower()
        if tag == "script" and script_type in {"", "module", "text/javascript"}:
            if not self.content_policies:
                self.executable_before_policy = True
            if not attributes.get("src"):
                self.inline_script = ""

    def handle_endtag(self, tag):
        if tag == "head":
            self.in_head = False
        if tag == "script" and self.inline_script is not None:
            self.inline_scripts.append(self.inline_script)
            self.inline_script = None

    def handle_data(self, data):
        if self.inline_script is not None:
            self.inline_script += data

    def policy_error(self):
        if len(self.content_policies) != 1 or self.executable_before_policy:
            return "Expected one Content Security Policy in the document head before executable scripts."
        directives = {}
        for part in self.content_policies[0].split(";"):
            tokens = part.split()
            if tokens:
                name, *sources = tokens
                if name in directives:
                    return f"Duplicate CSP directive {name}."
                directives[name] = sources
        restricted = {"default-src": ["'none'"], "base-uri": ["'none'"], "form-action": ["'self'"]}
        if any(directives.get(name) != expected for name, expected in restricted.items()):
            return "Unexpected resource, base URI, or form submission policy."
        script_sources = directives.get("script-src", [])
        if not script_sources or {"'unsafe-inline'", "'unsafe-eval'"} & set(script_sources):
            return "Unexpected executable script policy."
        element_sources = directives.get("script-src-elem", script_sources)
        if "'unsafe-inline'" in element_sources or "'unsafe-inline'" in directives.get("script-src-attr", []):
            return "Unexpected inline script policy."
        for script in self.inline_scripts:
            normalized = script.replace("\r\n", "\n").replace("\r", "\n")
            digest = b64encode(sha256(normalized.encode()).digest()).decode()
            if f"'sha256-{digest}'" not in element_sources:
                return "Inline script does not match the CSP. Check for HTML rewriting."
        return None
