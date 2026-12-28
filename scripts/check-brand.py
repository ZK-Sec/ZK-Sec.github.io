"""Release gate: verify buyer-facing brand claims in built HTML/exports, independently of source constants."""
import argparse
import json
from html.parser import HTMLParser
from pathlib import Path

parser = argparse.ArgumentParser()
parser.add_argument('--directory', type=Path, default=Path('dist'))
args = parser.parse_args()
root = args.directory

DOMAIN = 'https://www.zeroknowledges.com/'
NAME = 'Zero Knowledge Security'
LEGAL = 'Zero Knowledge Teknoloji Anonim Şirketi'
CVE = 'CVE-2019-7324'
ADVISORY = 'https://www.invicti.com/web-applications-advisories/ns-19-001-reflected-cross-site-scripting-in-kanboard'
NVD = 'https://nvd.nist.gov/vuln/detail/' + CVE
errors = []
checks = 0


def require(condition, label):
    global checks
    checks += 1
    if not condition:
        errors.append(label)


class Page(HTMLParser):
    def __init__(self, path):
        super().__init__(convert_charrefs=True)
        self.lang = ''
        self.meta = {}
        self.links = []
        self.hrefs = []
        self.text = []
        self.schemas = []
        self.script = False
        self.ld = False
        self.style = False
        self.buffer = ''
        self.feed((root / path).read_text(encoding='utf-8'))

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == 'html':
            self.lang = a.get('lang')
        elif tag == 'meta':
            self.meta[a.get('name', a.get('property'))] = a.get('content', '')
        elif tag == 'a' and a.get('href'):
            self.hrefs.append(a['href'])
        elif tag == 'link':
            self.links.append(a)
        elif tag == 'script':
            self.script = True
            self.ld = a.get('type') == 'application/ld+json'
            self.buffer = ''
        elif tag == 'style':
            self.style = True

    def handle_data(self, data):
        if self.ld:
            self.buffer += data
        elif not self.script and not self.style:
            self.text.append(data)

    def handle_endtag(self, tag):
        if tag == 'script':
            if self.ld:
                self.schemas.append(json.loads(self.buffer))
            self.script = self.ld = False
        elif tag == 'style':
            self.style = False

    @property
    def body(self):
        return ' '.join(' '.join(self.text).split())

    def schema(self, kind):
        return next((x for x in self.schemas if x.get('@type') == kind), {})


company = json.loads((root / 'company.json').read_text())
org = company['organization']
require(org['name'] == NAME and org['legalName'] == LEGAL, 'Official organization identity')
require(org['url'] == DOMAIN and org['email'] == 'contact@zeroknowledges.com', 'Official URL and email')
require(org['address']['addressLocality'] == 'Istanbul' and org['address']['addressCountry'] == 'TR', 'Registration geography')
require(set(org['contactPoint']['availableLanguage']) == {'English', 'Turkish'}, 'Scoping languages')
require(org['areaServed'] == 'Worldwide', 'Delivery geography')
require(org['numberOfEmployees'] == {'@type': 'QuantitativeValue', 'value': 10}, 'Owner-confirmed employee count')
require(set(org['sameAs']) >= {'https://www.linkedin.com/company/zero-knowledge-security/', 'https://clutch.co/profile/zero-knowledge-security', 'https://techbehemoths.com/company/zero-knowledge-security', 'https://www.crunchbase.com/organization/zero-knowledge-security'}, 'Verified official profile links')
require(org['founder']['name'] == 'Mithat Gögebakan', 'Founder identity')
require(org['description'] in (root / 'llms.txt').read_text(), 'LLM directory uses company description')
require(CVE in json.dumps(company['founder'], ensure_ascii=False), 'Founder export carries verified CVE')
require(any(x.get('url') == ADVISORY for x in company['founder'].get('subjectOf', [])), 'Founder export links advisory')
require('aggregateRating' not in org and 'review' not in org, 'No unsupported rating or review schema')

for lang, home, profile, about, primary, ai, price in [
    ('en', 'index.html', 'mithat-gogebakan/index.html', 'about/index.html', '/engagements/application-security-review/', '/engagements/ai-security-review/', 'resources/web-api-security-review-scope/index.html'),
    ('tr', 'tr/index.html', 'tr/mithat-gogebakan/index.html', 'tr/hakkimizda/index.html', '/tr/hizmetler/web-api-guvenlik-testi/', '/tr/hizmetler/yapay-zeka-guvenlik-testi/', 'tr/web-api-guvenlik-incelemesi/index.html'),
]:
    page = Page(home)
    require(page.lang == lang, f'{lang}: declared language')
    desc = page.meta['description']
    require(page.meta['og:description'] == desc and page.meta['twitter:description'] == desc, f'{lang}: sharing metadata')
    require(NAME in page.body and LEGAL in page.body, f'{lang}: visible brand/legal name')
    words = ['SaaS', 'penetration testing', 'AI security reviews', 'enterprise customer review', 'fictional sample report'] if lang == 'en' else ['SaaS', 'sızma testleri', 'yapay zekâ güvenlik incelemeleri', 'kurumsal müşteri değerlendirmesi', 'Kurgusal örnek rapor']
    require(all(word.casefold() in page.body.casefold() for word in words), f'{lang}: buyer-readable category, scope and sample disclaimer')
    require(primary in page.hrefs and ai in page.hrefs, f'{lang}: direct core service paths')
    for href in [primary, ai]:
        require((root / href.strip('/') / 'index.html').is_file(), f'{lang}: {href} generated')
    require(page.hrefs.index(primary) < page.hrefs.index(ai) if primary in page.hrefs and ai in page.hrefs else False, f'{lang}: web/API precedes AI')
    exposure = '/engagements/external-attack-surface-management/' if lang == 'en' else '/tr/hizmetler/dis-saldiri-yuzeyi-yonetimi/'
    require(ai in page.hrefs and exposure in page.hrefs and page.hrefs.index(ai) < page.hrefs.index(exposure), f'{lang}: core services before complementary service')
    require('unhackable' not in page.body.casefold(), f'{lang}: no absolute security promise')
    require(LEGAL in Page(about).body, f'{lang}: legal identity on about page')
    require(('Employees 10' if lang == 'en' else 'Çalışan sayısı 10') in Page(about).body, f'{lang}: visible employee count')
    researcher = Page(profile)
    require(CVE in researcher.body and ADVISORY in researcher.hrefs and NVD in researcher.hrefs, f'{lang}: primary CVE evidence with NVD corroboration')
    require('CVE-2019-9915' not in researcher.body, f'{lang}: no unverified attribution')
    require(('not Zero Knowledge Security client engagements' if lang == 'en' else 'müşteri projeleri veya müşteri referansları değildir') in researcher.body, f'{lang}: individual research distinct from client endorsements')
    guide = Page(price)
    require(all(h in guide.hrefs for h in ('https://cyber-safe.eu/services/penetration-testing/', 'https://cyberscore.nl/en.html', 'https://www.safetybis.com/pentest/saas-penetration-testing/')), f'{lang}: primary public pricing links')
    require(('not a market average' if lang == 'en' else 'piyasa ortalaması') in guide.body, f'{lang}: pricing comparability caveat')

require(Page('index.html').schema('Organization') == org, 'HTML and JSON identify identical organization')
require(Page('tr/index.html').schema('WebPage').get('about', {}).get('@id') == org['@id'], 'Localized entity has same organization')
if errors:
    for error in errors:
        print('FAIL:', error)
    raise SystemExit(f'{len(errors)}/{checks} brand assertions failed')
print(f'PASS: {checks} independent black-box brand assertions on {root}')
