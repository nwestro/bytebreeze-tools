from pathlib import Path
from html.parser import HTMLParser
import re, sys

ROOT = Path(__file__).resolve().parents[1]
class Checker(HTMLParser):
    def __init__(self):
        super().__init__(); self.links=[]; self.title=False; self.description=False; self.h1=0
    def handle_starttag(self, tag, attrs):
        a=dict(attrs)
        if tag in ('a','script','link','img'):
            key='href' if tag in ('a','link') else 'src'
            if a.get(key) and not a[key].startswith(('http://','https://','mailto:','#','data:')):
                self.links.append(a[key].split('#')[0].split('?')[0])
        if tag=='meta' and a.get('name')=='description' and a.get('content'): self.description=True
        if tag=='h1': self.h1+=1
    def handle_endtag(self, tag):
        pass

errors=[]
for path in ROOT.rglob('*.html'):
    parser=Checker(); parser.feed(path.read_text(encoding='utf-8'))
    rel=path.relative_to(ROOT)
    for link in parser.links:
        if not link: continue
        target=(path.parent/link).resolve()
        if not target.exists(): errors.append(f'{rel}: missing local target {link}')
    content=path.read_text(encoding='utf-8')
    if '<title>' not in content: errors.append(f'{rel}: missing title')
    if 'name="description"' not in content: errors.append(f'{rel}: missing meta description')
    if parser.h1!=1: errors.append(f'{rel}: expected one H1, found {parser.h1}')
if errors:
    print('\n'.join(errors)); sys.exit(1)
print('Site check passed.')
