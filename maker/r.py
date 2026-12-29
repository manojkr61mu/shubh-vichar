import sys,os,base64,subprocess,time
from playwright.sync_api import sync_playwright
m=sys.argv[1]
with sync_playwright() as pw:
    b=pw.chromium.launch();pg=b.new_page();pg.goto('file://'+os.path.abspath('p.html')+'');print(pg.evaluate('ready'))
    f=lambda t:base64.b64decode(pg.evaluate("t=>{draw(t);return c.toDataURL('image/jpeg',.92).slice(23)}",t))
    if m=='s':
        s=time.time()
        for i,t in enumerate([3.5,11,18.5,26,33.5,38]):open(f's{i}.jpg','wb').write(f(t))
        print(time.time()-s)
    else:
        a,z=int(sys.argv[2]),int(sys.argv[3])
        p=subprocess.Popen(f'ffmpeg -y -v error -f mjpeg -framerate 30 -i - -vf scale=out_range=tv,format=yuv420p -c:v libx264 -crf 22 -preset veryfast tmp{m}.mp4'.split(),stdin=subprocess.PIPE)
        for i in range(a,z):p.stdin.write(f(i/30))
        p.stdin.close();assert p.wait()==0
        os.rename(f'tmp{m}.mp4',f'part{m}.mp4')
