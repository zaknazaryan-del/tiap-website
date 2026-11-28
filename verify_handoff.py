#!/usr/bin/env python3
"""TIAP.es static delivery structural QA. No additional dependencies required."""
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlparse, unquote
import json, re, sys, os

REPO=Path(__file__).resolve().parent
ROOT=REPO/'site'
PAGES=['','what-is-tiap','how-it-works','what-tiap-can-do','benefits-for-business','contact']
LANGS=['es','ca','en','hy']
PHOTO_FILES=[
 'tiap-h01-hero-desktop.webp','tiap-h01-hero-mobile.webp',
 'tiap-h02-study-desktop.webp','tiap-h02-study-mobile.webp',
 'tiap-h03-sales-card.webp','tiap-h04-administration-card.webp','tiap-h05-operations-card.webp',
 'tiap-t01-intro-desktop.webp','tiap-t01-intro-mobile.webp',
 'tiap-t02-customer-work-desktop.webp','tiap-t02-customer-work-mobile.webp',
 'tiap-w01-orders-desktop.webp','tiap-w01-orders-mobile.webp',
 'tiap-a01-applications-desktop.webp','tiap-a01-applications-mobile.webp',
 'tiap-b01-benefits-desktop.webp','tiap-b01-benefits-mobile.webp']
checks=[]; errors=[]; warnings=[]
class Reader(HTMLParser):
 def __init__(self):
  super().__init__();self.links=[];self.langs=[];self.forms=[];self.ids=[];self.photos=[];self.nav=[]
 def handle_starttag(self,tag,attributes):
  a=dict(attributes)
  if tag=='a' and 'href' in a:self.links.append(a['href'])
  if tag=='html': self.langs.append(a.get('lang'))
  if tag=='form':self.forms.append(a)
  if 'id' in a:self.ids.append(a['id'])
  if tag=='img':self.photos.append(a.get('src'))
  if tag=='source':self.photos.append(a.get('srcset'))

def check(cond,success,fail):
 if cond:checks.append(success)
 else:errors.append(fail)

for l in LANGS:
 names=[]
 for slug in PAGES:
  file=ROOT/l/slug/'index.html'
  check(file.exists(),f'{l}/{slug or "home"} exists',f'Missing route: {file}')
  if not file.exists():continue
  src=file.read_text(encoding='utf-8');p=Reader();p.feed(src)
  check(p.langs==[l],f'{l} correct document language',f'Incorrect <html lang> on {file}')
  check('INTEGRAL TIAP' not in src.upper(),f'{l} current public brand',f'OLD BRAND found: {file}')
  check('noindex,nofollow' in src and 'robots' in src,f'{l} launch-crawl safeguard',f'Missing noindex before launch: {file}')
  check(src.count('class="lang-option')==4,f'{l} four language buttons',f'Missing language selector in {file}')
  for x in p.links:
   if x.startswith('/'):
    path=urlparse(x).path
    if path.startswith('/assets/'):
     # image placeholders are allowed
     if path.startswith('/assets/photos/') or path.startswith('/assets/brand/'):
      continue
     target=ROOT/path.lstrip('/')
    else:
     target=ROOT/path.lstrip('/')
     if path.endswith('/'):target=target/'index.html'
    if not target.exists():errors.append(f'Broken local link {x} on {file}')
  if slug=='contact':
   names.extend(f['name'] for f in p.forms)
   check(len(p.forms)==2,f'{l} two independent forms',f'{l} has {len(p.forms)} forms; expected 2')
   check(all('data-netlify' in form for form in p.forms),f'{l} Netlify-compatible forms',f'{l} forms lack Netlify detection')
  if slug=='what-tiap-can-do':
   check(src.count('class="catalogue-item"')==237,f'{l} catalogue 237',f'{l} catalogue has {src.count("class=\"catalogue-item\"")} entries')
   check(src.count('class="category"')==24,f'{l} 24 categories',f'{l} category count mismatch')
   check(src.count('class="story-card"')==12,f'{l} 12 stories',f'{l} missing work stories')
  if slug=='home':
   check('tiap-h01-hero-desktop.webp' in src,f'{l} home hero path',f'{l} missing H01 hero')
  check(src.count('<h1')==1,f'{l}/{slug or "home"} one H1',f'Expected one H1 in {file}')
  if slug=='contact':
   check('id="apply-for-study"' in src and 'id="general-contact"' in src,f'{l} form anchors',f'{l} missing form anchors')
 if names:
  check(len(set(names))==2,f'{l} distinct form names',f'{l} duplicate Netlify form names')
 obj=json.loads((ROOT/'assets'/'catalogue'/f'{l}.json').read_text(encoding='utf-8'))
 total=sum(len(a['applications']) for a in obj['areas'])
 ids=[app['id'] for area in obj['areas'] for app in area['applications']]
 check(total==237 and len(obj['areas'])==24 and len(ids)==len(set(ids)),f'{l} 237 unique JSON applications',f'{l} incorrect catalogue JSON')

check((ROOT/'assets'/'css'/'site.css').exists(),'Main CSS exists','Main CSS missing')
check((ROOT/'assets'/'js'/'site.js').exists(),'Main JS exists','Main JS missing')
check((REPO/'netlify.toml').exists(),'Netlify config exists','Netlify config missing')
check((REPO/'README.md').exists(),'README exists','README missing')
photos_missing=[p for p in PHOTO_FILES if not (ROOT/'assets'/'photos'/p).exists()]
if photos_missing:warnings.append(f'{len(photos_missing)} approved photographs missing: attach the completed TIAP-website-images-final.zip and import them via tools/import_approved_images.py.')
logos_missing=[p for p in ['tiap-logo.png','favicon.png'] if not (ROOT/'assets'/'brand'/p).exists()]
if logos_missing:warnings.append('Original approved TIAP logo / favicon not bundled: '+', '.join(logos_missing))
js=(ROOT/'assets/js/site.js').read_text()
if 'FORMS_ENABLED = false' in js:warnings.append('Form submissions deliberately disabled until privacy/legal/contact information is finalized.')
if 'noindex,nofollow' in (ROOT/'es'/'index.html').read_text():warnings.append('Pages carry noindex/nofollow and robots.txt Disallow: / until publication is authorized.')
warnings.append('Legal placeholder routes must be completed and reviewed before launch.')
warnings.append('Browser rendering was blocked by the local environment, and live Netlify form delivery cannot be tested until deployment.')
summary=f'PASS {len(checks)} structural checks; FAIL {len(errors)}; LAUNCH WARNINGS {len(warnings)}'
print(summary)
for e in errors:print('ERROR:',e)
for w in warnings:print('LAUNCH BLOCKER:',w)
(REPO/'docs'/'HANDOFF_QA_REPORT.txt').write_text(summary+'\n\n'+'\n'.join('ERROR: '+e for e in errors)+'\n'+'\n'.join('LAUNCH BLOCKER: '+w for w in warnings)+'\n',encoding='utf-8')
sys.exit(1 if errors else 0)
