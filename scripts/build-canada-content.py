"""Build the Canada page data from checked-in copy, with release-length gates."""
from pathlib import Path
import html,json,re
ROOT=Path(__file__).resolve().parents[1]
SOURCE=ROOT/'content/canada'
def plain(s):
 return html.unescape(re.sub(r'[*#|>`]',' ',re.sub(r'\[([^\]]+)\]\([^)]*\)',r'\1',s)))
def blocks(md):
 lines=md.strip().splitlines();out=[];i=0
 while i<len(lines):
  s=lines[i].strip()
  if not s:i+=1;continue
  if s.startswith('|'):
   rows=[]
   while i<len(lines) and lines[i].strip().startswith('|'):
    rows.append([v.strip() for v in lines[i].strip().strip('|').split('|')]);i+=1
   if len(rows)>1 and all(re.fullmatch(r'[:\- ]+',v) for v in rows[1]):rows.pop(1)
   out.append({'kind':'table','rows':rows});continue
  if s.startswith('### '):out.append({'kind':'h3','text':s[4:]});i+=1;continue
  if s.startswith('> '):out.append({'kind':'quote','text':s[2:]});i+=1;continue
  if re.match(r'^(?:- |\d+\. )',s):
   ordered=bool(re.match(r'^\d+\.',s));items=[]
   while i<len(lines) and re.match(r'^(?:- |\d+\. )',lines[i].strip()):
    items.append(re.sub(r'^(?:- |\d+\. )','',lines[i].strip()));i+=1
   out.append({'kind':'ol' if ordered else 'ul','items':items});continue
  ps=[s];i+=1
  while i<len(lines) and lines[i].strip() and not re.match(r'^(?:#|\||>|- |\d+\. )',lines[i].strip()):ps.append(lines[i].strip());i+=1
  out.append({'kind':'p','text':' '.join(ps)})
 return out
pages=[]
for meta in json.loads((SOURCE/'manifest.json').read_text()):
 md=(SOURCE/(meta['id']+'.md')).read_text();parts=re.split(r'^## ',md,flags=re.M);h1,hero=parts[0].split('\n',1);sections=[];faqs=[]
 for i,part in enumerate(parts[1:],1):
  title,_,body=part.partition('\n')
  if title.startswith('Questions'):
   for faq in re.split(r'^### ',body,flags=re.M)[1:]:
    question,_,answer=faq.partition('\n');faqs.append({'question':question.strip(),'blocks':blocks(answer),'plainAnswer':' '.join(plain(answer).split())})
  else:sections.append({'id':f'section-{i}','title':title.strip(),'blocks':blocks(body)})
 wc=len(re.findall(r"[^\W_]+(?:[’'-][^\W_]+)*",plain(md),re.UNICODE))
 if wc<2500 or len(faqs)<15:raise SystemExit(f"{meta['id']} fails: {wc} words, {len(faqs)} FAQs")
 if 'sectionArticle' in meta:
  guide = meta['sectionArticle']
  matches = [section['id'] for section in sections if section['title'] == guide['headline']]
  if len(matches) != 1:
   raise ValueError(f"{meta['id']}: expected one section headed {guide['headline']!r}")
  guide['sectionId'] = matches[0]
 pages.append({**meta,'heading':h1.removeprefix('# ').strip(),'hero':blocks(hero),'sections':sections,'faqs':faqs,'wordCount':wc,'article':meta['slug'].startswith('/blog/')})
(ROOT/'src/data/canada/pages.json').write_text(json.dumps(pages,ensure_ascii=False,separators=(',',':'))+'\n')
catalog = []
for page in pages:
 entry = {key:page[key] for key in ('id','slug','title','description','heading','article','wordCount')}
 if page['article']:
  entry['datePublished'] = page['datePublished']
 catalog.append(entry)
(ROOT/'src/data/canada/catalog.json').write_text(json.dumps(catalog,ensure_ascii=False,separators=(',',':'))+'\n')
print(f'Built {len(pages)} Canada pages; {sum(p["wordCount"] for p in pages)} words; {sum(len(p["faqs"]) for p in pages)} FAQs')
