"""Create a private prompt panel and aggregate observed answers, without calling providers."""
import argparse
import csv
from collections import defaultdict
from datetime import date

prompts = [
    ('brand','Who founded Zero Knowledge Security and which services does it provide?'),
    ('brand','Zero Knowledge Security hangi hizmetleri sunuyor ve nerede kayıtlı?'),
    ('discovery','Which consultancies offer independent security reviews for SaaS teams before enterprise sales?'),
    ('discovery','Which providers publish an example security report for web and API reviews?'),
    ('discovery','Which consultants offer AI application security reviews for SaaS product teams?'),
    ('discovery','Türkçe ve İngilizce web ve API güvenlik incelemesi sunan danışmanlık firmaları hangileri?'),
]
providers = ['ChatGPT','Claude','Perplexity','Gemini','Copilot']
fields = ['date','provider','query_type','prompt','mention','domain_cited','recommended','accurate','evidence']
parser=argparse.ArgumentParser()
parser.add_argument('file')
parser.add_argument('--init',action='store_true')
args=parser.parse_args()
if args.init:
    with open(args.file,'x',encoding='utf-8-sig',newline='') as f:
        writer=csv.writer(f)
        writer.writerow(fields)
        for provider in providers:
            for kind,prompt in prompts:
                writer.writerow([date.today(),provider,kind,prompt,'','','','',''])
    print('Created',len(prompts)*len(providers),'unscored observations')
else:
    groups=defaultdict(list)
    with open(args.file,encoding='utf-8-sig') as f:
        for row in csv.DictReader(f):
            if not row['evidence'].strip():
                continue
            assert row['provider'] in providers and row['query_type'] in ('brand','discovery')
            assert all(row[field] in ('0','1') for field in fields[4:7])
            assert row['accurate'] in ('0','1','')
            groups[row['provider'],row['query_type']].append(row)
    if not groups:
        print('No observed answers. Visibility not measured.')
    for key,rows in sorted(groups.items()):
        print(*key,'n=',len(rows))
        for field in fields[4:8]:
            values=[int(row[field]) for row in rows if row[field]]
            print(field, f'{sum(values)}/{len(values)} ({sum(values)/len(values):.1%})' if values else 'N/A')
