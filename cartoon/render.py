import sys,json,base64,subprocess,os,glob,time
from playwright.sync_api import sync_playwright
subprocess.run(["npx","esbuild","ep.js","--bundle","--minify","--format=iife","--outfile=b.js","--log-level=error"],check=True) if sys.argv[1]=="shot" else 0
css="".join(f"@font-face{{font-family:Baloo;font-weight:{w};src:url(data:font/woff2;base64,{base64.b64encode(open(f'node_modules/@fontsource/baloo-2/files/baloo-2-{s}-{w}-normal.woff2','rb').read()).decode()});unicode-range:{r}}}" for w in(700,800) for s,r in(("devanagari","U+0900-097F,U+200C-200D,U+20B9"),("latin","U+0000-00FF,U+2026")))
tl=json.load(open("tl.json"))
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=glob.glob("/opt/pw-browsers/chromium-*/chrome-linux*/chrome")[0],args=["--no-sandbox","--ignore-gpu-blocklist","--use-gl=angle","--use-angle=vulkan"]); g=b.new_page(); g.on("pageerror",lambda e:print("ERR",e)); g.on("console",lambda m:print("LOG",m.text[:300]) if m.type=="error" else 0)
    g.set_content(f"<style>{css}</style><canvas id=c width=1080 height=1920></canvas><script>window.TL={json.dumps(tl)};window.PR={os.environ.get('PR','1')}</script>"); g.add_script_tag(path="b.js")
    g.evaluate("async()=>{for(const w of[700,800]){await document.fonts.load(w+' 40px Baloo','नया');await document.fonts.load(w+' 40px Baloo','2027')}}")
    grab=lambda t:base64.b64decode(g.evaluate("t=>{frame(t);return document.getElementById('c').toDataURL('image/jpeg',.93).slice(23)}",t))
    if sys.argv[1]=="shot":
        for i,t in enumerate(sys.argv[2:]): a=time.time(); open(f"s{i:02d}.jpg","wb").write(grab(float(t))); print(t,round(time.time()-a,2),end="; ")
    else:
        for part in sys.argv[2:]:
            a,z=map(int,part.split("-")); q=subprocess.Popen(f"ffmpeg -v error -y -f image2pipe -c:v mjpeg -framerate 30 -i - -vf scale=out_color_matrix=bt709:out_range=tv,format=yuv420p -c:v libx264 -crf 22 -preset veryfast -colorspace bt709 -color_primaries bt709 -color_trc bt709 -r 30 tmp_{a:05d}.mp4".split(),stdin=subprocess.PIPE)
            for f in range(a,z): q.stdin.write(grab(f/30+1e-4))
            q.stdin.close(); assert q.wait()==0; os.rename(f"tmp_{a:05d}.mp4",f"sc_{a:05d}.mp4"); print(part,flush=True)
    b.close()
