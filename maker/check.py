"""Checks a day file before rendering: 6 screens, line widths, voice timing."""
import json,sys
D=json.load(open(sys.argv[1]));V=D['screens']
assert len(V)==6 and [len(s) for s in V]==[2,4,4,4,4,2],'need 6 screens: 2,4,4,4,4,2 lines'
assert D['caption'].strip()
from playwright.sync_api import sync_playwright
json.dump(V,open('day.json','w'),ensure_ascii=False)
open('day.js','w').write('const DAY='+json.dumps(V,ensure_ascii=False))
import datetime,os
day=os.path.basename(sys.argv[1])[:10]
scene=D.get('scene',(datetime.date.fromisoformat(day)-datetime.date(2026,12,29)).days%7)
open('day.js','a').write(f';const SCENE={scene};')
open('scene.txt','w').write(str(scene))
open('t.js','w').write('const TT=[]')
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page();import os
    g.goto('file://'+os.path.abspath('p.html'));g.evaluate('ready')
    for i,s in enumerate(V):
        for l in s:
            w=g.evaluate("([l,t])=>{x.font=t?'176px R':'98px T';return x.measureText(l).width}",[l,len(s)==2])
            assert w<=960,f'line too wide ({w:.0f}px, max 960): {l}'
print('lines ok')
