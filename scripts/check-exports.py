"""Verify the machine-readable output locally or compare deployed files byte by byte."""
import argparse
import json
from pathlib import Path
from urllib.parse import urlsplit
from urllib.request import Request, urlopen
from xml.etree import ElementTree

parser = argparse.ArgumentParser()
parser.add_argument('--live', action='store_true')
args = parser.parse_args()
root = Path('dist')
origin = 'https://www.zeroknowledges.com/'
paths = ['llms.txt','llms-full.txt','company.json','services.json','resources.json','reports.json']
full = (root / 'llms-full.txt').read_text()
for entry in ElementTree.parse(root/'sitemap.xml').findall('{*}url'):
    url = entry.findtext('{*}loc')
    path = 'markdown'+urlsplit(url).path+'index.md'
    text = (root / path).read_text()
    assert text.startswith('Canonical: '+url+'\n') and text in full, path
    assert 'dataLayer' not in text and 'Skip to content' not in text, path
    paths.append(path)
for catalog in ('services','resources','reports'):
    for rows in json.loads((root/(catalog+'.json')).read_text()).values():
        for row in rows:
            assert row['markdown'].removeprefix(origin) in paths
            if 'report' in row:
                assert row['fictional']
                assert row['report']['encoding']['contentUrl'].endswith('.pdf')
if args.live:
    paths.extend(['favicon.ico','sample-report-en.pdf','sample-report-tr.pdf'])
    for path in paths:
        request = Request(origin+path,headers={'User-Agent':'ZK release verification/1.0'})
        with urlopen(request,timeout=20) as response:
            assert response.geturl()==origin+path and response.status==200, path
            assert response.read()==(root/path).read_bytes(),path
            if path.endswith('.json'):
                assert response.headers.get_content_type()=='application/json', path
print('Verified',len(paths),'files', 'on production' if args.live else 'locally')
