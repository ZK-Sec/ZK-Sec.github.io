"""From repository root, run with Python, ReportLab and pypdf. Set REPORT_FONTS to an Arial font folder."""
import os
from datetime import datetime, timezone
from pathlib import Path
from reportlab.pdfgen.canvas import Canvas
from reportlab.pdfbase import pdfmetrics as fm
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.utils import simpleSplit
from pypdf import PdfReader

os.environ['SOURCE_DATE_EPOCH']=str(int(datetime(2026,12,13,17,10,tzinfo=timezone.utc).timestamp()))
fonts=Path(os.getenv('REPORT_FONTS','/System/Library/Fonts/Supplemental'))
for f,s in [('A',''),('B',' Bold')]:
    fm.registerFont(TTFont(f,str(fonts/('Arial'+s+'.ttf'))))
ink,blue,red,muted,white,ice,rule='#131F33','#234984','#BB4025','#455568','#FFFFFF','#EFF3F9','#CBD5E4'
def text(x,y,s,size=11,font='A',color=ink,width=500):
    assert fm.stringWidth(s,font,size)<=width+1,(n,s,fm.stringWidth(s,font,size),width)
    c.setFillColor(color);c.setFont(font,size);c.drawString(x,842-y,s)
def rect(x,y,w,h,color):
    c.setFillColor(color);c.rect(x,842-y-h,w,h,fill=1,stroke=0)
def line(x,y,r,b,color=rule,stroke=.7):
    c.setStrokeColor(color);c.setLineWidth(stroke);c.line(x,842-y,r,842-b)
def wrap(x,y,s,w,size=11,step=16,font='A',color=ink):
    for part in simpleSplit(s,font,size,w):
        text(x,y,part,size,font,color,w)
        y+=step
    return y
def header():
    c.bookmarkPage(str(n));c.addOutlineEntry(title,str(n))
    c.saveState();c.translate(43,782);c.scale(.34,.34)
    for x,y,r,b in [(22,28,42,28),(42,28,53,39),(53,39,53,73),(53,73,42,84),(42,84,22,84),(22,84,11,73),(11,73,11,39),(11,39,22,28),(70,28,70,84),(70,56,99,28),(70,56,99,84),(19,73,45,39)]:
        c.setStrokeColor(red if x==19 else ink);c.setLineWidth(8);c.setLineCap(2);c.line(x,84-y,r,84-b)
    c.restoreState()
    text(89,55,'Zero Knowledge Security',13,'B')
    text(393,54,t('PUBLIC   /   FICTIONAL SAMPLE','AÇIK   /   KURGUSAL ÖRNEK'),9,'B',red,159)
    line(46,78,549,78,ink,1)
    line(46,781,549,781)
    text(46,804,'ZKS   /   WS-26-12     •     v1.0     •     2026-12-13',9,'B',muted)
    text(300,804,'zeroknowledges.com',9,'A',blue)
    c.linkURL('https://www.zeroknowledges.com/',(300,34,410,50))
    text(507,804,f'{n:02} / {len(pages)}',10,'B')
def cover():
    rect(46,109,503,295,ink)
    text(68,147,t('PRODUCT SECURITY     /     DELIVERY PORTFOLIO','ÜRÜN GÜVENLİĞİ     /     ÖRNEK TESLİMATLAR'),10,'B','#CCD9F0')
    text(67,209,t('Workspace release','Çalışma alanı'),34,'B',white)
    text(67,252,t('security review','güvenlik incelemesi'),31,'B',white)
    text(69,294,'SaaS    /    Web    +    API    /    RC 2.4',13,'A','#CCD9F0')
    for k in range(7):
        x=392+14*k;y=373-10*k
        for a,b,d,e in [(0,0,46,-22),(46,-22,46,-62),(46,-62,0,-40),(0,-40,0,0)]:
            line(x+a,y+b,x+d,y+e,'#FF927A' if k==3 else '#94B8EB',2 if k==3 else .8)
    text(69,372,t('Decision record   /   13 Dec 2026','Karar kaydı   /   13 Aralık 2026'),11,'B',white)
    wrap(46,440,t('This fictional engagement illustrates how a release decision is documented. The AI, migration and workshop examples are separate assignments. No client data or assurance is provided.','Bu kurgusal örnek bir yayın kararının nasıl belgelendiğini gösterir. Yapay zekâ, geçiş ve atölye örnekleri ayrı çalışmalardır. Gerçek müşteri verisi içermez ve güvence sağlamaz.'),500,11.5,17)
    for i,idx in enumerate([2,3,6,9,10,11,13,14,15]):
        y=512+i*28
        text(46,y,f'{idx:02}',10,'B',red)
        text(83,y,pages[idx-1][0].split('|')[1],11,'B',blue)
        text(527,y,'>',11,'B',blue)
        line(46,y+9,549,y+9)
        c.linkRect('',str(idx),(46,842-y-8,549,842-y+13),relative=0,thickness=0)
def table(y,rows):
    count=len(rows[0])
    widths={2:[151,352],3:[109,192,202],4:[78,152,145,128]}[count]
    for j,row in enumerate(rows):
        assert len(row)==count,row
        h=16+14*max(len(simpleSplit(v,'B' if not j or not k else 'A',10,w-18)) for k,(v,w) in enumerate(zip(row,widths)))
        rect(46,y,503,h,ink if not j else ice if j%2 else white)
        x=46
        for k,(v,w) in enumerate(zip(row,widths)):
            wrap(x+9,y+19,v,w-18,10,14,'B' if not j or not k else 'A',white if not j else blue if not k else ink)
            x+=w
        y+=h;line(46,y,549,y)
    return y+26
def render():
    text(46,112,tag,10,'B',blue)
    text(46,155,title,25,'B',ink,503)
    y=wrap(46,188,body[0],499,12.5,17,'A',muted)+15
    end=body[-1].split('|')
    blocks=body[1:-1]
    while blocks:
        item=blocks.pop(0)
        if item.startswith('>'):
            rows=[item[1:].split('|')]
            while blocks and blocks[0].startswith('>'):
                rows.append(blocks.pop(0)[1:].split('|'))
            y=table(y,rows)
        else:
            name,desc=item.split('|')
            text(46,y+6,name,14,'B',blue)
            y=wrap(46,y+28,desc,500,11.2,15.5)+13
    assert y<=695,(n,y)
    rect(46,683,503,81,ice);rect(46,683,3,81,red)
    text(62,705,end[0],10,'B',red)
    assert wrap(62,725,end[1],470,10.5,14)<=768,(n,end)
for lang in ['en','tr']:
    def t(en,tr):return tr if lang=='tr' else en
    pages=[page.splitlines() for page in Path(__file__).with_name(lang+'.txt').read_text().strip().split('\n\n')]
    out=f'public/sample-report-{lang}.pdf'
    c=Canvas(out,pagesize=(595,842),invariant=True,lang=lang)
    c.setTitle(pages[0][0].split('|')[1]+' | Zero Knowledge Security')
    c.setCreator('Zero Knowledge Security')
    c.setAuthor('Zero Knowledge Security')
    for n,(heading,*body) in enumerate(pages,1):
        tag,title=heading.split('|')
        header()
        if n==1:cover()
        else:render()
        c.showPage()
    c.save()
    doc=PdfReader(out)
    assert len(doc.pages)==len(pages)==len(doc.outline)
    for i,p in enumerate(doc.pages):
        content=p.extract_text()
        assert 'Zero Knowledge Security' in content and t('FICTIONAL SAMPLE','KURGUSAL ÖRNEK') in content
    print(out,len(pages))
    # Render a separate customer extract with no internal pages or embedded files.
    pages=[pages[9]]
    n=1
    heading,*body=pages[0]
    tag,title=heading.split('|')
    out=f'public/customer-summary-{lang}.pdf'
    c=Canvas(out,pagesize=(595,842),invariant=True,lang=lang)
    c.setTitle(title+' | Zero Knowledge Security')
    c.setCreator('Zero Knowledge Security')
    c.setAuthor('Zero Knowledge Security')
    header()
    render()
    c.showPage()
    c.save()
    doc=PdfReader(out)
    assert len(doc.pages)==1 and 'APP-01' not in doc.pages[0].extract_text()
