// Six more backgrounds. Each is f(t,p,L): t seconds, p 0..1 progress, L eased light 0..1
function sky(a,b,c,d,L,h=HZ){let g=x.createLinearGradient(0,0,0,h);[[0,a],[.55,b],[.8,c],[1,d]].forEach(([s,k])=>g.addColorStop(s,rgb(K(k,L))));x.fillStyle=g;x.fillRect(0,0,W,H)}
function glow(sx,sy,r,c,o){let g=x.createRadialGradient(sx,sy,0,sx,sy,r);g.addColorStop(0,rgb(c,o));g.addColorStop(.3,rgb(c,o*.4));g.addColorStop(1,rgb(c,0));x.fillStyle=g;x.fillRect(sx-r,sy-r,2*r,2*r)}
function disc(sx,sy,r,c){x.fillStyle=c;x.beginPath();x.arc(sx,sy,r,0,7);x.fill()}
function stars(t,o,h=820){if(o<=0)return;for(let i=0;i<80;i++){let a=(i*617.3)%W,b=(i*i*37.7+i*211)%h;x.fillStyle=`rgba(255,250,235,${o*(.4+.35*Math.sin(t*1.7+i*2.1))})`;x.beginPath();x.arc(a,b,1.2+(i%4)*.6,0,7);x.fill()}}
function hill(base,amp,seed,col,to=H){x.fillStyle=col;x.beginPath();x.moveTo(0,to);for(let i=0;i<=W+6;i+=6){let u=i/W;x.lineTo(i,base-amp*(.6*Math.sin(u*4.1+seed)+.3*Math.sin(u*9.3+seed*2.3)+.1*Math.sin(u*23+seed)))}x.lineTo(W+6,to);x.fill()}
const hy=(base,amp,seed,i)=>{let u=i/W;return base-amp*(.6*Math.sin(u*4.1+seed)+.3*Math.sin(u*9.3+seed*2.3)+.1*Math.sin(u*23+seed))};
function cloud(cx,cy,s,c){x.fillStyle=c;x.beginPath();for(const[a,b,r]of[[-120,10,52],[-60,-22,68],[15,-42,84],[88,-12,64],[140,14,46]]){x.moveTo(cx+(a+r)*s,cy+b*s);x.arc(cx+a*s,cy+b*s,r*s,0,7)}x.rect(cx-122*s,cy+8*s,264*s,53*s);x.fill()}
function birds(t,t0,y0,col){for(let i=0;i<5;i++){let bt=t-t0-i*.35,bx=-120+bt*46-Math.abs(i-2)*38,by=y0-bt*3+[0,-26,-52,-24,6][i];if(bx>-60&&bx<W+60){let f=Math.sin(t*6.2+i*.9)*13,w=25;x.strokeStyle=col;x.lineWidth=4;x.lineCap='round';x.beginPath();x.moveTo(bx-w,by-f);x.quadraticCurveTo(bx-9,by-9,bx,by);x.quadraticCurveTo(bx+9,by-9,bx+w,by-f);x.stroke()}}}
// 1 mustard field
function sarson(t,p,L){sky(['#1c2f5c','#2b5c96','#1f6fa6'],['#5a5a8c','#5f8fb8','#4a97c0'],['#d9896a','#f0c088','#b9dcd8'],['#ffb469','#ffe0a0','#fdf2c8'],L);
 let sy=mix(1300,1060,ss(p*1.1)),sx=760;glow(sx,sy,620,K(['#ffb060','#ffe08a','#fff6cf'],L),.8);disc(sx,sy,80,rgb(K(['#ffcf8a','#ffedb0','#fffdf0'],L)));
 birds(t,9,1110,'rgba(45,50,80,.75)');
 hill(1290,34,2.1,rgb(K(['#46507a','#6b8f98','#7fb0a0'],L)));hill(1335,22,5,rgb(K(['#35503f','#4f7f4f','#5b9a55'],L)));
 for(let r=0;r<15;r++){let u=r/14,y=1365+Math.pow(u,1.55)*590,s=.22+u*1.15,n=Math.round(46-u*31);
  x.fillStyle=rgb(K(['#3b4a26','#557a2c','#5f9330'],L).map(v=>v*(1-.22*u)));x.fillRect(0,y-4*s,W,140);
  for(let i=-1;i<=n;i++){let j=Math.sin(i*12.9+r*78.2)*.5,bx=(i+.5+j)*(W/n),sw=Math.sin(t*1.3+bx*.006+r*.5)*13*s,hh=(66+24*Math.sin(i*5.1+r*3))*s,o=ss((p-.05-.3*(((i*7+r*3)%10+10)%10)/10)*3.2)*.55+.45;
   x.strokeStyle=rgb(K(['#46602c','#5f8f35','#6da53b'],L));x.lineWidth=3.2*s;x.beginPath();x.moveTo(bx,y+26*s);x.quadraticCurveTo(bx,y-hh*.4,bx+sw,y-hh);x.stroke();
   for(let k=0;k<5;k++){let a=k*1.257+i,q=k==4?0:11*s;x.fillStyle=k==4?rgb(K(['#c98f2a','#f2b21c','#f5b700'],L)):rgb(K(['#cfa03a','#f7ce2e','#ffdc2b'],L));x.beginPath();x.arc(bx+sw+Math.cos(a)*q*1.2,y-hh+Math.sin(a)*q,10.5*s*o,0,7);x.fill()}}}
 for(let i=0;i<3;i++){let q=t*.35+i*2.1,bx=W*(.5+.38*Math.sin(q*1.1+i)),by=1455+i*95+46*Math.sin(q*2.3),f=Math.abs(Math.sin(t*8+i))*.8+.2;x.save();x.translate(bx,by);x.rotate(.3*Math.sin(q*2));for(let d of[-1,1]){x.fillStyle=['#ff8a4c','#ffffff','#7cc4ff'][i];x.beginPath();x.ellipse(d*17*f,-10,18*f,20,d*.5,0,7);x.ellipse(d*13*f,12,13*f,14,-d*.4,0,7);x.fill()}x.fillStyle='#33291f';x.fillRect(-2.5,-19,5,38);x.restore()}}
// 2 snow mountains and pines
function peak(cx,top,w,base,c1,c2,snow){x.fillStyle=c1;x.beginPath();x.moveTo(cx-w,base);x.lineTo(cx,top);x.lineTo(cx+w,base);x.fill();x.fillStyle=c2;x.beginPath();x.moveTo(cx,top);x.lineTo(cx+w,base);x.lineTo(cx+w*.18,base);x.lineTo(cx+w*.1,top+(base-top)*.45);x.fill();
 let h=(base-top)*.36,k=w/(base-top);x.fillStyle=snow;x.beginPath();x.moveTo(cx,top);x.lineTo(cx+k*h,top+h);x.lineTo(cx+k*h*.55,top+h*.8);x.lineTo(cx+k*h*.2,top+h*1.15);x.lineTo(cx-k*h*.2,top+h*.82);x.lineTo(cx-k*h*.55,top+h*1.1);x.lineTo(cx-k*h,top+h);x.fill()}
function pine(px,py,s,c){x.fillStyle=c;x.fillRect(px-6*s,py-14*s,12*s,24*s);for(let k=0;k<4;k++){let y=py-10*s-k*44*s,w=(66-k*13)*s;x.beginPath();x.moveTo(px-w,y);x.quadraticCurveTo(px,y-12*s,px+w,y);x.lineTo(px,y-84*s);x.fill()}}
function pahad(t,p,L){sky(['#141b40','#30407e','#2a63a0'],['#3e3a70','#8a6a9c','#5a94bd'],['#8a5a80','#eb9a8c','#b4d2d8'],['#d98a7c','#ffcf98','#f3ecd0'],L);stars(t,1-ss(p*2.4));
 let sy=mix(1290,1075,ss(p*1.1)),sx=330;glow(sx,sy,600,K(['#ff9a70','#ffd08a','#fff3cf'],L),.75);disc(sx,sy,70,rgb(K(['#ffb58a','#ffe3a6','#fffcec'],L)));
 let sn=rgb(K(['#a99ac2','#ffd9cc','#ffffff'],L));
 peak(860,1010,430,1420,rgb(K(['#5a4f80','#9a7f9f','#8fb0c6'],L)),rgb(K(['#483f6c','#7f688e','#7599b4'],L)),sn);
 peak(150,1080,400,1420,rgb(K(['#50477a','#8d7598','#84a8c0'],L)),rgb(K(['#403864','#735f88','#6a90ac'],L)),sn);
 peak(530,1040,420,1440,rgb(K(['#443d6c','#7b6890','#7099b2'],L)),rgb(K(['#363058','#64547c','#58839f'],L)),sn);
 birds(t,12,960,'rgba(40,38,75,.7)');
 for(let i=0;i<5;i++){let y=1370+i*34,o=.26-.03*i;x.fillStyle=rgb(K(['#b9a2c4','#ffe0d0','#ffffff'],L),o);x.beginPath();x.ellipse(W*(.5+.34*Math.sin(i*2.2+t*.05)),y,540,30,0,0,7);x.fill()}
 [[1465,30,1,.55,['#2c3558','#4a5f78','#4b8a80'],15],[1575,36,3.3,.85,['#222c4a','#37506a','#357466'],10],[1720,34,5.2,1.35,['#171f38','#263e54','#1f5a4c'],7]].forEach(([b,a,sd,s,c,n],r)=>{let col=rgb(K(c,L));for(let i=0;i<=n;i++){let px=(i+.5*Math.sin(i*7.7+r*3))*(W/n);pine(px,hy(b,a,sd,px)+14*s,s*(.85+.3*Math.sin(i*4.3+r)),col)}hill(b,a,sd,col)})}
// 3 diyas on the river, dusk to night
function diyas(t,p,L){sky(['#2b2a63','#1a1d4c','#0f1238'],['#7a4a80','#3f3673','#22265c'],['#e08a70','#7f5288','#3a3a74'],['#ffc27a','#b8708a','#55508a'],L);stars(t,ss(p*1.8),1100);
 let mx=800,my=mix(1230,1080,ss(p));glow(mx,my,430,[255,236,190],.4*ss(p*3));x.globalAlpha=ss(p*3);disc(mx,my,66,'#fff3d2');x.globalAlpha=1;
 x.fillStyle=rgb(K(['#5a3a68','#2c2856','#191b42'],L));ridge(1300,40,2.7);
 let c=rgb(K(['#43305c','#211f48','#131536'],L));x.fillStyle=c;for(const[a,s]of[[150,1.15],[290,.8],[395,.6]]){x.beginPath();x.moveTo(a-52*s,HZ+4);x.lineTo(a-46*s,HZ-90*s);x.quadraticCurveTo(a-34*s,HZ-190*s,a,HZ-250*s);x.quadraticCurveTo(a+34*s,HZ-190*s,a+46*s,HZ-90*s);x.lineTo(a+52*s,HZ+4);x.fill();x.fillRect(a-2.5*s,HZ-285*s,5*s,40*s)}x.fillRect(60,HZ-28,430,34);
 let g=x.createLinearGradient(0,HZ,0,H);g.addColorStop(0,rgb(K(['#c9787a','#5f4a7c','#34356e'],L)));g.addColorStop(.35,rgb(K(['#5a4478','#2d2b5e','#1a1c4a'],L)));g.addColorStop(1,'#0d1030');x.fillStyle=g;x.fillRect(0,HZ,W,H-HZ);
 for(let i=0;i<26;i++){let u=i/25,y=HZ+8+u*u*330;x.fillStyle=`rgba(255,238,200,${.4*(1-u)*ss(p*3)})`;x.beginPath();x.ellipse(mx+Math.sin(t*.9+i*2.7)*(6+u*28),y,Math.max(3,(34+u*90)*(.6+.4*Math.sin(t*1.5+i*1.9))),2+u*3,0,0,7);x.fill()}
 const D=[];for(let i=0;i<19;i++){let u=((i*.618)%1),y=1375+Math.pow(u,1.4)*470;D.push([((i*397+t*(4+u*9))%(W+260))-130,y,.32+u*1.15,i])}D.sort((a,b)=>a[1]-b[1]);
 for(const[dx,y0,s,i]of D){let on=ss((p*8-i*.17)),y=y0+Math.sin(t*1.1+i)*4*s,f=1+.12*Math.sin(t*9+i*3)+.07*Math.sin(t*15.7+i);glow(dx,y-30*s,190*s,[255,170,70],.5*on*f);
  x.fillStyle=`rgba(255,180,80,${.3*on})`;for(let k=0;k<4;k++){x.beginPath();x.ellipse(dx+Math.sin(t*2+k+i)*5*s,y+(30+k*19)*s,(34-k*6)*s,3.6*s,0,0,7);x.fill()}
  x.fillStyle='#7fae52';for(let k=-1;k<2;k+=2){x.beginPath();x.ellipse(dx+k*40*s,y+16*s,34*s,9*s,k*.12,0,7);x.fill()}
  x.fillStyle='#b9592f';x.beginPath();x.moveTo(dx-46*s,y-8*s);x.quadraticCurveTo(dx-32*s,y+27*s,dx,y+27*s);x.quadraticCurveTo(dx+32*s,y+27*s,dx+46*s,y-8*s);x.fill();x.fillStyle='#e08a4c';x.beginPath();x.ellipse(dx,y-8*s,46*s,10*s,0,0,7);x.fill();x.fillStyle='#6b2f16';x.beginPath();x.ellipse(dx,y-7*s,36*s,6.5*s,0,0,7);x.fill();
  if(on>.02){let h=52*s*f*on,q=Math.sin(t*5+i*2)*5*s;for(const[c,m]of[['#ff9a2e',1],['#ffd75e',.68],['#fffbe0',.36]]){x.fillStyle=c;x.beginPath();x.moveTo(dx+q*m,y-8*s-h*m);x.bezierCurveTo(dx+17*s*m,y-8*s-h*m*.45,dx+13*s*m,y-6*s,dx,y-6*s);x.bezierCurveTo(dx-13*s*m,y-6*s,dx-17*s*m,y-8*s-h*m*.45,dx+q*m,y-8*s-h*m);x.fill()}}}}
// 4 rain clearing to a rainbow
function barsaat(t,p,L){sky(['#27384f','#2f5578','#1f6ca3'],['#40566c','#4f7f9e','#4a9ac4'],['#5f7a88','#86b4bd','#a9d9dc'],['#7f979a','#bcd9cf','#e6f3da'],L);
 let R=ss((p-.38)*3);if(R>0){['#e8505b','#f58a3c','#f9d648','#5fc27e','#4aa3e0','#6a6fd0','#a066c8'].forEach((c,i)=>{x.globalAlpha=.55*R;x.strokeStyle=c;x.lineWidth=17;x.beginPath();x.arc(540,1500,520-i*17,Math.PI,2*Math.PI);x.stroke()});x.globalAlpha=1}
 let o=1-ss((p-.2)*2.2);for(let i=0;i<6;i++){let q=i/5;cloud(((i*330+t*9)%(W+500))-250,120+130*((i*2)%3)+i*12,1.5-.12*i,rgb(K(['#6d8194','#a9c1cd','#ffffff'],L),.34+.3*o))}
 hill(1330,60,1.4,rgb(K(['#3b5560','#5b8f86','#74b096'],L)));hill(1430,52,3.8,rgb(K(['#2c4a4a','#3f7f66','#4f9e6c'],L)));hill(1550,40,6.1,rgb(K(['#223d38','#2f6d4c','#3a8a50'],L)));
 let hx=760,hy0=hy(1550,40,6.1,760)+8;x.fillStyle=rgb(K(['#6f5a48','#b08a62','#cfa273'],L));x.fillRect(hx-75,hy0-95,150,105);x.fillStyle=rgb(K(['#5a2f2c','#a04a3a','#c25a42'],L));x.beginPath();x.moveTo(hx-105,hy0-90);x.lineTo(hx,hy0-178);x.lineTo(hx+105,hy0-90);x.fill();x.fillStyle='#ffd98a';x.fillRect(hx+18,hy0-66,34,34);x.fillStyle=rgb(K(['#3b2a22','#5f4030','#6d4a36'],L));x.fillRect(hx-46,hy0-66,38,76);
 hill(1700,34,2.6,rgb(K(['#1a332b','#24593a','#2c7440'],L)));
 for(let i=0;i<44;i++){let bx=(i+.5)*(W/44),by=hy(1700,34,2.6,bx)+((i*53)%200)*.9+8,s=.8+((i*53)%200)/160,w=Math.sin(t*1.6+i*.7)*7;x.strokeStyle=rgb(K(['#2f5a3c','#4c9a50','#69b957'],L));x.lineWidth=4*s;x.lineCap='round';for(let k=-1;k<2;k++){x.beginPath();x.moveTo(bx,by);x.quadraticCurveTo(bx+k*8*s,by-26*s,bx+k*20*s+w,by-46*s);x.stroke()}
  if(i%4==1){let G=ss((p-.35-(i%7)*.03)*4);if(G>0){let fx=bx+w,fy=by-60*s;for(let k=0;k<5;k++){x.fillStyle=['#ff8fb0','#ffd34d','#ffffff'][(i>>2)%3];x.beginPath();x.arc(fx+Math.cos(k*1.257)*11*s*G,fy+Math.sin(k*1.257)*11*s*G,9*s*G,0,7);x.fill()}x.fillStyle='#e88a2a';x.beginPath();x.arc(fx,fy,6*s*G,0,7);x.fill()}}}
 if(o>0){x.strokeStyle=`rgba(215,232,245,${.42*o})`;x.lineWidth=2.6;x.beginPath();for(let i=0;i<190;i++){let v=1050+(i*37)%520,y=((i*191.7+t*v)%(H+120))-60,a=(i*271.3)%(W+160)-40-y*.07;x.moveTo(a,y);x.lineTo(a-3.4,y+46)}x.stroke()}}
// 5 one tree growing
function ped(t,p,L){sky(['#2a2350','#4d4a86','#2d6f9e'],['#7a4a78','#a0789c','#5fa2b8'],['#e8866a','#ffb48c','#c3e0cc'],['#ffb870','#ffdf9f','#fdf4cc'],L);
 let sy=mix(1230,1090,ss(p)),sx=235;glow(sx,sy,640,K(['#ffa85e','#ffdb90','#fff6d4'],L),.8);disc(sx,sy,92,rgb(K(['#ffd08c','#ffedb8','#fffdf2'],L)));
 hill(1420,46,.6,rgb(K(['#6d4a72','#a07f8f','#8fb8a4'],L)));hill(1520,40,2.9,rgb(K(['#4a3a5e','#6f7f70','#64a072'],L)));
 const G=.16+.84*ss(p*1.12),bx=650,by=1668;
 const lf=[],st=[];(function br(a,b,ang,len,w,d,k){let e=[a+Math.cos(ang)*len,b+Math.sin(ang)*len];st.push([a,b,...e,w]);if(d>2)lf.push([...e,k]);if(d<6)for(const s of d<1?[-.46,.05,.48]:[-.42,.4])br(...e,ang+s+.1*Math.sin(k*3.1)+.012*Math.sin(t*1.1+d+k)*d,len*(.74+.05*Math.sin(k*2.3)),w*.66,d+1,k*2+(s>0?1:0))})(0,0,-Math.PI/2+.03,178,46,0,1);
 x.save();x.translate(bx,by);x.scale(G,G);x.strokeStyle=rgb(K(['#3a2636','#5a4038','#6b4a36'],L));x.lineCap='round';for(const[a,b,c,d,w]of st){x.lineWidth=w;x.beginPath();x.moveTo(a,b);x.lineTo(c,d);x.stroke()}
 const gs=[['#4b4a50','#5f8a4c','#4f9a48'],['#5c5a54','#7aa552','#6cb553'],['#76664f','#a3bb5c','#93cc62']].map(c=>rgb(K(c,L)));lf.forEach(([a,b,k],i)=>{x.fillStyle=gs[i%3];x.beginPath();x.arc(a+Math.sin(t*1.2+k)*3,b,31+9*Math.sin(k*1.7),0,7);x.fill()});x.restore();
 hill(1660,22,4.4,rgb(K(['#2c2440','#3f5f42','#3d8448'],L)));
 let kx=360,ky=hy(1660,22,4.4,360)+16,c=rgb(K(['#1f1930','#2c3a30','#24502e'],L));
 x.fillStyle=c;x.beginPath();x.arc(kx,ky-86,17,0,7);x.arc(kx+58,ky-62,13,0,7);x.fill();x.beginPath();x.moveTo(kx-22,ky);x.quadraticCurveTo(kx-20,ky-68,kx,ky-68);x.quadraticCurveTo(kx+20,ky-68,kx+22,ky);x.moveTo(kx+40,ky);x.quadraticCurveTo(kx+42,ky-48,kx+58,ky-48);x.quadraticCurveTo(kx+74,ky-48,kx+76,ky);x.fill();
 for(let i=0;i<54;i++){let a=(i+.5)*20,b=hy(1660,22,4.4,a)+4,w=Math.sin(t*1.5+i)*4;x.strokeStyle=c;x.lineWidth=4;x.beginPath();x.moveTo(a,b+6);x.lineTo(a+w,b-14-9*Math.sin(i*4.1));x.stroke()}
 for(let i=0;i<9;i++){let q=((t*.055+i*.113)%1),a=mix(720,-60,q)+40*Math.sin(t+i*2),b=1240+q*430+30*Math.sin(t*1.3+i);x.save();x.translate(a,b);x.rotate(t*1.4+i);x.fillStyle=gs[2];x.globalAlpha=G>.6?Math.min(1,(G-.6)*4)*Math.sin(q*3.14):0;x.beginPath();x.ellipse(0,0,14,6,0,0,7);x.fill();x.restore()}}
// 6 sea and a small sail
function sagar(t,p,L){sky(['#1a1f4a','#2f5a94','#1a6aa8'],['#5a3f78','#8a7fae','#4597c4'],['#d8707a','#ffb08e','#a8dadc'],['#ffa36a','#ffd9a0','#f7f3d2'],L);stars(t,1-ss(p*3));
 let sy=mix(1360,1070,ss(p*1.05)),sx=300;glow(sx,sy,620,K(['#ff9460','#ffcf82','#fff4cd'],L),.8);disc(sx,sy,86,rgb(K(['#ffb87c','#ffe39c','#fffdee'],L)));
 cloud(820+t*3,1090,.7,rgb(K(['#c9788a','#ffd2bc','#ffffff'],L),.6));cloud(120+t*2,1190,.5,rgb(K(['#b86c86','#ffc9b4','#ffffff'],L),.5));birds(t,10,1010,'rgba(40,40,80,.7)');
 let g=x.createLinearGradient(0,HZ,0,H);g.addColorStop(0,rgb(K(['#b5607a','#e0a08c','#8fd0d2'],L)));g.addColorStop(.3,rgb(K(['#4c3c74','#5a7aa4','#2f97b4'],L)));g.addColorStop(1,rgb(K(['#151a44','#1f4a7c','#0d5a86'],L)));x.fillStyle=g;x.fillRect(0,HZ,W,H-HZ);
 for(let i=0;i<40;i++){let u=i/39,y=HZ+6+u*u*420;x.fillStyle=rgb(K(['#ffb070','#ffdb98','#fff8dc'],L),(.7-.55*u)*cl(p*6+.2));x.beginPath();x.ellipse(sx+Math.sin(t*.9+i*2.7)*(8+u*34),y,Math.max(4,(56+u*150)*Math.abs(.55+.45*Math.sin(t*1.5+i*1.9))),2+u*5,0,0,7);x.fill()}
 const wave=(b,a,l,v,c)=>{x.fillStyle=c;x.beginPath();x.moveTo(0,H);for(let i=0;i<=W+8;i+=8)x.lineTo(i,b+a*Math.sin(i/l+t*v)+a*.4*Math.sin(i/l*2.3-t*v*.7));x.lineTo(W+8,H);x.fill();x.strokeStyle='rgba(255,255,255,.28)';x.lineWidth=4;x.beginPath();for(let i=0;i<=W+8;i+=8){let y=b+a*Math.sin(i/l+t*v)+a*.4*Math.sin(i/l*2.3-t*v*.7);i?x.lineTo(i,y):x.moveTo(i,y)}x.stroke()};
 wave(1500,8,120,.9,rgb(K(['#3b3468','#3f6c9a','#2489ac'],L)));
 let bx=mix(170,900,p),by=1560+7*Math.sin(t*1.1),r=.035*Math.sin(t*1.1+.8);x.save();x.translate(bx,by);x.rotate(r);x.scale(1.25,1.25);x.fillStyle='#5b3524';x.fillRect(-4,-205,8,190);x.fillStyle=rgb(K(['#e8b8a0','#fff0dc','#ffffff'],L));x.beginPath();x.moveTo(8,-200);x.quadraticCurveTo(118,-120,104,-34);x.lineTo(8,-34);x.fill();x.fillStyle=rgb(K(['#c9604e','#f0804c','#f28a3c'],L));x.beginPath();x.moveTo(-8,-186);x.quadraticCurveTo(-78,-100,-74,-34);x.lineTo(-8,-34);x.fill();x.fillStyle='#7a4630';x.beginPath();x.moveTo(-112,-22);x.lineTo(124,-22);x.quadraticCurveTo(92,32,48,34);x.lineTo(-52,34);x.quadraticCurveTo(-96,28,-112,-22);x.fill();x.fillStyle='#f2d7a8';x.fillRect(-109,-22,230,9);x.restore();
 wave(1590,13,95,1.1,rgb(K(['#2b2a5c','#2d5c8c','#1a7ba2'],L)));wave(1700,18,130,-.9,rgb(K(['#20224f','#224f80','#136b95'],L)));wave(1815,22,170,1,rgb(K(['#161a42','#1a3f6e','#0d5882'],L)))}
const SCENES=[null,sarson,pahad,diyas,barsaat,ped,sagar];

// fireworks: two at the start, then a finale from the last screen on
function patakhe(t){const z=S[S.length-1].a,B=[[.9,190,300,0],[2.3,890,250,1],[z+.15,215,330,2],[z+.5,880,280,0],[z+1,520,215,3],[z+1.5,150,960,1],[z+1.9,930,930,2],[z+2.4,330,250,4],[z+2.9,800,330,3]],C=['255,196,92','255,120,140','130,205,255','255,240,200','170,235,150'];
 x.save();x.globalCompositeOperation='lighter';x.lineCap='round';
 B.forEach(([b,cx,cy,k],q)=>{const a=t-b;if(a>-.7&&a<0){const u=-a/.7;x.strokeStyle=`rgba(255,220,160,${.7*(1-u*.5)})`;x.lineWidth=4;x.beginPath();x.moveTo(cx,Math.min(1300,cy+u*u*900+56));x.lineTo(cx,Math.min(1300,cy+u*u*900));x.stroke()}
  if(a<0||a>2.3)return;const f=Math.pow(1-a/2.3,1.5);glow(cx,cy,300,C[k].split(',').map(Number),.42*Math.exp(-a*3.5));
  for(let i=0;i<84;i++){const g=i*2.39996,r=(i%3==0?130:i%3==1?215:270)*(1+.1*Math.sin(i*7.3+q)),e=v=>1-Math.exp(-2.6*v),a2=Math.max(0,a-.26);
   const P=v=>[cx+Math.cos(g)*r*e(v),cy+Math.sin(g)*r*e(v)+46*v*v],[x1,y1]=P(a),[x2,y2]=P(a2),tw=a>1?.55+.45*Math.sin(t*22+i*3):1;
   x.strokeStyle=`rgba(${i%7==0?'255,255,255':C[k]},${f*tw})`;x.lineWidth=2.5+4.5*f;x.beginPath();x.moveTo(x2,y2);x.lineTo(x1,y1);x.stroke()}
  glow(cx,1500,260,C[k].split(',').map(Number),.2*Math.exp(-a*2.2))});x.restore()}
