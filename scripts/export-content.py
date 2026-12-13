"""Generate public exports strictly from the canonical, built pages."""
import json
import re
import sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urljoin, urlsplit
from xml.etree import ElementTree

root = Path(sys.argv[1])
origin = 'https://www.zeroknowledges.com/'
void = set('area base br col embed hr img input link meta param source track wbr'.split())
excluded = set('script style svg form button textarea select nav noscript template canvas'.split())
blocks = set('h1 h2 h3 h4 h5 h6 p dl dt dd li summary tr div section aside article header blockquote legend label'.split())


class Export(HTMLParser):
    def __init__(self, url):
        super().__init__()
        self.url = url
        self.stack = []
        self.parts = []
        self.schemas = []
        self.languages = {}
        self.cells = []
        self.headers = []

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == 'link' and a.get('hreflang'):
            self.languages[a['hreflang']] = a['href']
        if tag == 'html':
            self.lang = a['lang']
        if tag == 'title':
            self.title = ''
        if tag == 'meta' and a.get('name') == 'description':
            self.description = a['content']
        if tag == 'br' and self.stack and self.stack[-1][1]:
            self.parts.append(' ')
        if tag in void:
            return
        show = tag == 'main' or (bool(self.stack) and self.stack[-1][1])
        show = show and tag not in excluded and 'hidden' not in a and a.get('aria-hidden') != 'true'
        show = show and 'print-extract' not in a.get('class','').split()
        self.stack.append((tag, show, a))
        if not show:
            return
        if tag in blocks:
            self.parts.append('\n')
        if tag in ('h1','h2','h3','h4','h5','h6'):
            self.parts.append('\n' + '#' * int(tag[1]) + ' ')
        if tag == 'li':
            self.parts.append('- ')
        if tag == 'summary':
            self.parts.append('### ')
        if tag == 'a' and a.get('href','').startswith(('/', 'https://','#')):
            self.parts.append('[')
        if tag == 'thead':
            self.headers = []
        if tag in ('td','th'):
            self.cells.append(len(self.parts))

    def handle_data(self, data):
        if not self.stack:
            return
        tag, show, a = self.stack[-1]
        if tag == 'title':
            self.title += data
        if tag == 'script' and a.get('type') == 'application/ld+json':
            self.schemas.append(json.loads(data))
        if show:
            self.parts.append(re.sub(r'\s+', ' ', data))

    def handle_endtag(self, tag):
        if tag in void:
            return
        start, show, a = self.stack.pop()
        assert start == tag, (self.url, start, tag)
        if not show:
            return
        if tag == 'a':
            href = a.get('href', '')
            if href.startswith(('/', 'https://','#')):
                if self.parts:
                    self.parts[-1] = self.parts[-1].rstrip()
                self.parts.append('](' + urljoin(self.url,href) + ') ')
            self.parts.append(' ')
        if tag in ('th','td'):
            idx = self.cells.pop()
            value = ''.join(self.parts[idx:]).strip().replace('|','\\|')
            self.parts[idx:] = [' | '+value]
            if a.get('scope') == 'col':
                self.headers.append(value)
        if tag == 'tr':
            self.parts.append(' |')
            if self.stack[-1][0] == 'thead':
                self.parts.append('\n|' + ' --- |' * len(self.headers))
        if tag in blocks:
            self.parts.append('\n')
        if tag in ('span','time','strong'):
            self.parts.append(' ')

    def markdown(self):
        content = re.sub(r'[ \t]+',' ',''.join(self.parts))
        lines = [line.strip() for line in content.splitlines() if line.strip()]
        rows = []
        for line in lines:
            if rows and not (line.startswith('|') and rows[-1].startswith('|')):
                rows.append('')
            rows.append(line)
        return f'Canonical: {self.url}\nLanguage: {self.lang}\n\n' + '\n'.join(rows)+'\n'


def save(name, value):
    (root / (name+'.json')).write_text(json.dumps(value,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')


full, company, services, resources, reports, tools, profiles = [], [], [], [], [], [], []
for entry in ElementTree.parse(root/'sitemap.xml').findall('{*}url'):
    url = entry.findtext('{*}loc')
    assert url.startswith(origin)
    path = urlsplit(url).path.strip('/')
    page = Export(url)
    page.feed((root/path/'index.html').read_text(encoding='utf-8'))
    page.close()
    md = page.markdown()
    assert '# ' in md and 'application/ld+json' not in md and 'dataLayer' not in md, url
    dest = root/'markdown'/path/'index.md'
    dest.parent.mkdir(exist_ok=True,parents=True)
    dest.write_text(md, encoding='utf-8')
    full.append(md)
    meta = dict(canonical=url,language=page.lang,title=page.title,description=page.description,
                markdown=urljoin(origin,dest.relative_to(root).as_posix()),alternates=page.languages)
    for schema in page.schemas:
        kind = schema['@type']
        if kind == 'Organization':
            company.append(schema)
        if kind == 'ProfilePage':
            profiles.append(schema['mainEntity'])
        if kind == 'Service':
            services.append(dict(meta, service=schema))
        if kind == 'Article':
            resources.append(dict(meta,article=schema))
        if kind == 'Report':
            reports.append(dict(meta,fictional=True,report=schema))
        if kind == 'WebApplication':
            tools.append(dict(meta,application=schema))

assert len(company)==1 and len(profiles)==2 and len(reports)==2 and len(tools)==2
assert all(x['article'].get('citation') for x in resources if not any(r['canonical']==x['canonical'] for r in reports))
assert len(services)==len(company[0]['hasOfferCatalog']['itemListElement'])+sum(s['language']=='tr' for s in services)
assert all(s['service']['serviceOutput'] for s in services)
assert all(p['@id']==company[0]['founder']['@id'] for p in profiles)
save('company',dict(organization=company[0],founder=profiles[0],about=[origin+'about/',origin+'tr/hakkimizda/']))
save('services',dict(services=services))
save('resources',dict(guides=resources,tools=tools))
save('reports',dict(reports=reports))
(root/'llms-full.txt').write_text('# Zero Knowledge Security\n\nPublic site content. All sample engagements and findings are fictional.\n\n'+'\n---\n\n'.join(full),encoding='utf-8')
print(f'Public exports: {len(full)} Markdown pages, {len(services)} localized service pages, {len(resources)} articles, {len(reports)} sample portfolios.')
