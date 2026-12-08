"""Check the built HTML against the authored source, without JavaScript."""
from html.parser import HTMLParser
from pathlib import Path
import gzip,html,json,re,sys
from urllib.parse import unquote
ROOT=Path(__file__).resolve().parents[1]
BASE=ROOT/(sys.argv[1] if len(sys.argv)>1 else 'out')
class Node:
 def __init__(self,tag='',attrs=()):self.tag=tag;self.attrs=dict(attrs);self.children=[]
 def text(self,include_script=False):
  if self.tag in {'script','style'} and not include_script:return ''
  return ''.join(c.text(include_script) if isinstance(c,Node) else c for c in self.children)
 def all(self,tag):
  return ([self] if self.tag==tag else [])+[x for c in self.children if isinstance(c,Node) for x in c.all(tag)]
class DOM(HTMLParser):
 def __init__(self,s):super().__init__(convert_charrefs=True);self.root=Node();self.stack=[self.root];self.feed(s)
 def handle_starttag(self,tag,attrs):
  n=Node(tag,attrs);self.stack[-1].children.append(n)
  if tag not in {'area','base','br','col','embed','hr','img','input','link','meta','param','source','track','wbr'}:self.stack.append(n)
 def handle_endtag(self,tag):
  for i in range(len(self.stack)-1,0,-1):
   if self.stack[i].tag==tag:self.stack=self.stack[:i];break
 def handle_data(self,data):self.stack[-1].children.append(data)
def plain(s):return html.unescape(re.sub(r'[*#|>`]','',re.sub(r'\[([^\]]+)\]\([^)]*\)',r'\1',s)))
def norm(s):return re.sub(r'\s+',' ',plain(s)).strip()
def blockTexts(bs):
 for b in bs:
  if b.get('text'):yield b['text']
  yield from b.get('items',[])
  for row in b.get('rows',[]):yield from row
results=[]
for page in json.loads((ROOT/'src/data/canada/pages.json').read_text()):
 raw=(BASE/(page['slug'].lstrip('/')+'.html')).read_text();dom=DOM(raw).root
 main=next(n for n in dom.all('main') if n.attrs.get('id')=='canada-'+page['id'])
 blocks=list(blockTexts(page['hero']))
 for section in page['sections']:blocks+=list(blockTexts(section['blocks']))
 for faq in page['faqs']:blocks+=list(blockTexts(faq['blocks']))
 text=norm(main.text());missing=[b for b in blocks if norm(b) not in text]
 schema=[]
 for s in dom.all('script'):
  if s.attrs.get('type')=='application/ld+json':
   value=json.loads(s.text(True));schema+=value if isinstance(value,list) else [value]
 faqSchema=next(s for s in schema if s.get('@type')=='FAQPage')
 links=[l.attrs for l in dom.all('link')]
 canonical=[l.get('href') for l in links if l.get('rel')=='canonical']
 scripts=[s.attrs['src'] for s in dom.all('script') if s.attrs.get('src','').startswith('/_next/')]
 summaryTexts=[norm(s.text()).rstrip('+').strip() for s in main.all('summary')]
 good=(not missing and len(main.all('h1'))==1 and len(summaryTexts)==16 and len(set(summaryTexts))==16 and canonical==['https://factoryjet.com'+page['slug']] and len(faqSchema['mainEntity'])==16 and all(q['name']==p['question'] and q['acceptedAnswer']['text']==p['plainAnswer'] for q,p in zip(faqSchema['mainEntity'],page['faqs'])))
 record={'url':page['slug'],'all_source_blocks_present':not missing,'source_blocks':len(blocks),'h1_count':len(main.all('h1')),'faq_count':len(summaryTexts),'canonical':canonical,'lang':dom.all('html')[0].attrs.get('lang'),'html_bytes':len(raw.encode()),'html_gzip_bytes':len(gzip.compress(raw.encode())),'initial_js_gzip_bytes':sum(len(gzip.compress((ROOT/'.next'/unquote(s.removeprefix('/_next/'))).read_bytes())) for s in set(scripts)),'pass':good}
 results.append(record)
 if missing:print('Missing source:',page['id'],missing[:2],file=sys.stderr)
print(json.dumps({'pages':results,'all_pass':all(r['pass'] for r in results)},indent=2))
if not all(r['pass'] for r in results):sys.exit(1)
