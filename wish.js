// 손가락으로 쓰는 새해 소원 불꽃. 글씨와 소리는 이 기기 밖으로 나가지 않는다
const $=i=>document.getElementById(i),R=Math.random,TAU=Math.PI*2,now=()=>performance.now()/1000;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mix=(a,b,t)=>a+(b-a)*t,gauss=()=>(R()+R()+R()+R()-2)*.86,ease=t=>1-Math.pow(1-cl(t),3);
const layer=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,w|0);c.height=Math.max(1,h|0);return[c,c.getContext('2d')];};
const hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),rgba=(h,a)=>`rgba(${hx(h)},${a})`;
const BG='#070305',HEAT=['#fff6f0','#ffdccb','#ffae96','#ff7f72','#ff5a6c','#d8345c','#6b1630'],GLOW='#ff4c4a',MID='#ff7d62',CORE='#ffe9dc',DUNE=['#ff4a78','#ff5668','#ff7458','#ff9a5e','#ffb36e'];
const PAL=[HEAT,['#fffaf6','#ffd0c0','#ff8f80','#ff5a6c','#8a1f3e'],['#ffffff','#ffd9e2','#ff8fae','#e2557a','#6d1f3a'],['#ffffff','#ffe0c4','#ffb27a','#ff7a55','#7a2a22']];
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;

const cv=$('c'),cx=cv.getContext('2d',{alpha:false});
let W,H,D,s,CW,ink,ix,fx,fxx,b1,b1x,b2,b2x,dune,text=null; // D: css 1px 이 화면 점 몇 개인지, s: 굵기 단위, CW: 가운데 기둥 너비
const S={mode:'intro',t:0,strokes:[],bursts:[],flash:0,done:0,box:null,M:null,blow:null,dune:0},pen={on:false,id:null,x:0,y:0,ox:0,oy:0};

function size(){const w=innerWidth,h=innerHeight,d=Math.min(2,devicePixelRatio||1,Math.sqrt(2.4e6/(w*h)));const old=D;
 D=d;W=Math.round(w*d);H=Math.round(h*d);cv.width=W;cv.height=H;CW=Math.min(W,H*.56);s=CW/800;
 [ink,ix]=layer(W,H);[fx,fxx]=layer(W,H);[b1,b1x]=layer(W/6,H/6);[b2,b2x]=layer(W/18,H/18);
 if(old&&old!==d)for(const k of S.strokes)for(const p of k.p){p[0]*=d/old;p[1]*=d/old;}
 makeDune();makeText();redraw();if(S.mode==='end')S.box=box();}

// 가운데가 밝고 부드럽게 꺼지는 빛
const spot=(stops,n=256)=>{const[c,x]=layer(n,n),g=x.createRadialGradient(n/2,n/2,0,n/2,n/2,n/2);for(const[o,v]of stops)g.addColorStop(o,v);x.fillStyle=g;x.fillRect(0,0,n,n);return c;};
const sprite=spot([[0,'#fff'],[.07,rgba(HEAT[1],.95)],[.2,rgba(HEAT[3],.42)],[.5,rgba(HEAT[4],.1)],[1,rgba(HEAT[5],0)]]);
const hole=spot([[0,'rgba(0,0,0,.62)'],[.3,'rgba(0,0,0,.42)'],[.62,'rgba(0,0,0,.13)'],[1,'rgba(0,0,0,0)']],64);
const puff=spot([[0,'rgba(214,190,196,1)'],[.5,'rgba(190,160,170,.35)'],[1,'rgba(150,120,130,0)']],128);

// ---- 남는 빛 글씨
const rnd=k=>()=>{k|=0;k=k+0x6D2B79F5|0;let t=Math.imul(k^k>>>15,1|k);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
function stamp(x,a,m,b){const A=[(a[0]+m[0])/2,(a[1]+m[1])/2],B=[(m[0]+b[0])/2,(m[1]+b[1])/2],r=rnd(m[2]),w0=5.8*s;x.globalCompositeOperation='lighter';x.lineCap='round';
 for(const[w,c,o]of[[6,GLOW,.05],[3,GLOW,.15],[1.45,MID,.42],[.62,CORE,.8]]){x.lineWidth=w0*w*(.86+r()*.28);x.strokeStyle=rgba(c,o);x.beginPath();x.moveTo(...A);x.quadraticCurveTo(m[0],m[1],...B);x.stroke();}
 const L=Math.hypot(B[0]-A[0],B[1]-A[1]),n=Math.min(90,Math.ceil(L/(2.8*s))),g=()=>(r()+r()+r()-1.5)*8.4*s;
 for(let i=0;i<n;i++){const u=(i+r())/n,px=mix(mix(A[0],m[0],u),mix(m[0],B[0],u),u),py=mix(mix(A[1],m[1],u),mix(m[1],B[1],u),u);
  for(let j=0;j<4;j++){const z=(.6+r()*1.3)*s,k=r(),o=j>2?2.2:1;x.fillStyle=rgba(HEAT[k<.3?1:k<.7?2:3],.35+r()*.6);x.fillRect(px+g()*o,py+g()*o,z,z);}
  if(r()<.15){const an=r()*TAU,l=(8+r()*r()*46)*s;x.lineWidth=.9*s;x.strokeStyle=rgba(HEAT[r()<.5?2:3],.45);x.beginPath();x.moveTo(px,py);x.lineTo(px+Math.cos(an)*l,py+Math.sin(an)*l);x.stroke();}}}
function grow(k){const p=k.p;for(;k.n<p.length-2;k.n++)stamp(ix,p[k.n],p[k.n+1],p[k.n+2]);}
function redraw(){ix.clearRect(0,0,W,H);for(const k of S.strokes){k.n=0;grow(k);}}
function box(){let a=1e9,b=1e9,c=-1e9,d=-1e9;for(const k of S.strokes)for(const p of k.p){a=Math.min(a,p[0]);b=Math.min(b,p[1]);c=Math.max(c,p[0]);d=Math.max(d,p[1]);}return c<a?[W*.3,H*.3,W*.7,H*.6]:[a,b,c,d];}

// ---- 불꽃 알갱이
const P=[],add=(x,y,vx,vy,life,c=0,drag=3,g=420,w=1.5,tw=0)=>{if(P.length<2600)P.push({x,y,vx,vy,t:0,life,c,drag,g:g*s,w,tw});};
function sparkle(x,y,n,pow){pow*=s;for(let i=0;i<n;i++){const a=R()*TAU,v=pow*(.25+R()*R()*.95);add(x+gauss()*3*s,y+gauss()*3*s,Math.cos(a)*v,Math.sin(a)*v,.07+R()*R()*.42,0,5.5,340,1.1+R()*1.1);}
 if(R()<.7){const a=R()*TAU,v=pow*.55*(.5+R());add(x,y,Math.cos(a)*v,Math.sin(a)*v-120*s,.5+R()*.5,0,2.2,720,1.7,1);}}
function burst(b){const n=calm?50:130;for(let i=0;i<n;i++){const a=i/n*TAU+R()*.05,z=Math.sqrt(1-Math.pow(R()*2-1,2)),v=820*s*(.12+.88*Math.pow(R(),.45))*(.6+.4*z);add(b.x,b.y,Math.cos(a)*v,Math.sin(a)*v,1+R()*.9,b.c+1,2.5,190,2,R()<.4?1:0);}if(!calm)S.flash=Math.max(S.flash,.45);}
function particles(dt){fxx.globalCompositeOperation='source-over';fxx.clearRect(0,0,W,H);fxx.globalCompositeOperation='lighter';fxx.lineCap='round';const B=new Map();let k=0;
 for(const p of P){p.t+=dt;if(p.t>=p.life)continue;P[k++]=p;const d=Math.exp(-p.drag*dt);p.vx*=d;p.vy=p.vy*d+p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;const u=p.t/p.life,pal=PAL[p.c],i=Math.min(pal.length-1,u*pal.length|0);if(p.tw&&u>.55&&R()<.45)continue;const w=p.w>1.6,key=p.c*100+i*10+w;let b=B.get(key);if(!b)B.set(key,b={c:pal[i],a:cl(1.15-u*.75),w:w?2.1:1.3,l:[]});b.l.push(p);}
 P.length=k;for(const b of B.values()){fxx.strokeStyle=rgba(b.c,b.a);fxx.lineWidth=b.w*s;fxx.beginPath();for(const p of b.l){const q=Math.min(.032,p.t);fxx.moveTo(p.x,p.y);fxx.lineTo(p.x-p.vx*q-.6,p.y-p.vy*q);}fxx.stroke();}}

// ---- 아래에서 번지는 빛. 아주 작은 그림을 늘려서 저절로 흐려지게 한다
const ramp=u=>{const k=cl(u)*(DUNE.length-1.001),i=k|0;return hx(DUNE[i]).map((v,j)=>mix(v,hx(DUNE[i+1])[j],k-i)|0);};
function makeDune(){const w=260,h=420;dune=[[.70,.13,.42,.55],[.79,.05,.3,.95],[.9,.05,.2,.55]].map(([y0,up,down,al],n)=>{const[c,x]=layer(w,h);for(let X=0;X<w;X++){const u=X/w,y=y0+.055*Math.sin(u*3.4+.4+n*.5)+(n===1?-.05*u*u:0),a=(y-up)*h,b=(y+down)*h,e=up/(up+down),g=x.createLinearGradient(0,a,0,b),k=ramp(u);for(const[z,o]of[[0,0],[e*.7,.2],[e,1],[Math.min(.9,e+.14),.6],[Math.min(.95,e+.42),.2],[1,0]])g.addColorStop(z,`rgba(${k},${o*al})`);x.fillStyle=g;x.fillRect(X,a,1.05,b-a);}return c;});}
function drawDune(x,t,k,w=W,h=H){if(k<.01)return;x.globalCompositeOperation='screen';x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';dune.forEach((c,i)=>{x.globalAlpha=cl(k*(.93+.07*Math.sin(t*(.7+i*.23)+i*2)));x.drawImage(c,-w*.1+Math.sin(t*(.21+i*.07)+i*1.9)*w*.05,Math.sin(t*(.33-i*.05)+i)*h*.012+(1-k)*h*.05,w*1.2,h*1.04);});x.globalAlpha=1;}

// ---- 마무리 필기체 두 줄
const crv=(p,n)=>{const o=[];for(let i=0;i<p.length-1;i++){const a=p[i-1]||p[i],b=p[i],c=p[i+1],d=p[i+2]||c;for(let k=0;k<n;k++){const u=k/n,f=j=>.5*(2*b[j]+(c[j]-a[j])*u+(2*a[j]-5*b[j]+4*c[j]-d[j])*u*u+(3*b[j]-a[j]-3*c[j]+d[j])*u*u*u);o.push([f(0),f(1)]);}}o.push(p.at(-1));return o;};
function star(g,X,Y,r){g.beginPath();g.moveTo(X,Y-r);for(let i=1;i<=4;i++){const a=-TAU/4+i*TAU/4,b=a-TAU/8,q=i%2?r*.72:r;g.quadraticCurveTo(X+Math.cos(b)*r*.09,Y+Math.sin(b)*r*.09,X+Math.cos(a)*q,Y+Math.sin(a)*q);}g.fill();}
function makeText(){const h=Math.round(620*s),top=Math.round(Math.min(H*.6-250*s,H-142*D-560*s)),x0=(W-CW)/2,F=176*s,L=[['Happy',210*s,-70*s,.75],['New Year',385*s,24*s,1.55]].map(([str,y,dx,t0])=>{const[c,x]=layer(W,h);x.font=`${F}px "Pinyon Script"`;x.textBaseline='alphabetic';const w=x.measureText(str).width,a=(W-w)/2+dx,g=x.createLinearGradient(0,y-150*s,0,y+60*s);g.addColorStop(0,'#fff');g.addColorStop(.5,'#fff6f2');g.addColorStop(1,'#ffd9d2');x.fillStyle=g;x.fillText(str,a,y);
  const d=x.getImageData(0,0,W,h).data,st=Math.max(3,5*s|0),col=[];for(let X=0;X<W;X+=st){const l=[];for(let j=0;j<h;j+=st)if(d[(j*W+X)*4+3]>200)l.push(j);col.push(l);}return{c,a,b:a+w,col,st,t0,x:layer(W,h)};});
 const m=W/2,z=k=>[k[0]*s+m,k[1]*s],sw=[[[-150,118],[-250,70],[-340,120],[-345,235],[-270,300],[-190,262]],[[250,350],[330,330],[372,250],[330,160],[215,140],[110,172]],Array.from({length:23},(_,k)=>{const a=Math.PI/2+.12+(TAU-.24)*k/22,q=1+Math.sin(a)**2;return[190*Math.cos(a)/q,492-120*Math.sin(a)*Math.cos(a)/q];})].map((p,i)=>{const o=crv(p.map(z),i<2?40:14),n=o.length;return o.map((v,k)=>{const y=o[k+1]||v,an=Math.atan2(y[1]-v[1],y[0]-v[0]),e=Math.min(1,k/(n*.12),(n-k)/(n*.16));return[v[0],v[1],s*(1.8+6.6*Math.pow(Math.abs(Math.sin(an+.6)),2.2))*(.25+.75*e)];});});
 text={h,top,L,sw,n:[0,0,0],lt:layer(W,h),sc:layer(W,h),gl:[5,12,30].map(k=>layer(W/k,h/k)),full:false,stars:[[-300,40,22],[318,92,26],[60,60,14],[-352,350,16],[300,452,22],[-230,470,13]].map(([a,b,r])=>[m+a*s,b*s,r*s])};
 text.sc[1].lineCap='round';text.sc[1].strokeStyle='#fff8f4';}
function resetText(){text.n=[0,0,0];text.full=false;text.sc[1].clearRect(0,0,W,text.h);text.lt[1].clearRect(0,0,W,text.h);}
const SWT=[[.55,1.1],[2.5,.9],[2.75,.95]];
function drawText(x,e,live=true){const T=text;if(e<SWT[0][0])return;
 if(!T.full){const l=T.lt[1];l.globalCompositeOperation='source-over';l.clearRect(0,0,W,T.h);let all=true;
  for(const k of T.L){const u=cl((e-k.t0)/1.15),X=mix(k.a-40*s,k.b+150*s,u*u*(3-2*u)),z=k.x[1];if(u<1)all=false;if(!u)continue;z.globalCompositeOperation='copy';z.drawImage(k.c,0,0);z.globalCompositeOperation='destination-in';const g=z.createLinearGradient(X-110*s,0,X,0);g.addColorStop(0,'#000');g.addColorStop(1,'rgba(0,0,0,0)');z.fillStyle=g;z.fillRect(0,0,W,T.h);l.drawImage(k.x[0],0,0);
   if(u<1&&live){const c=k.col[(X-50*s)/k.st|0]||[];for(let i=0;i<3;i++)if(c.length)sparkle(X-50*s,T.top+c[R()*c.length|0],6,430);}}
  T.sw.forEach((p,i)=>{const z=cl((e-SWT[i][0])/SWT[i][1]),n=Math.round((p.length-1)*(1-Math.pow(1-z,1.8))),g=T.sc[1];if(z<1)all=false;for(;T.n[i]<n;T.n[i]++){const a=p[T.n[i]],b=p[T.n[i]+1];g.lineWidth=a[2];g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke();}if(z>0&&z<1&&live)sparkle(p[n][0],T.top+p[n][1],4,330);});l.drawImage(T.sc[0],0,0);
  // 빛 번짐: 점점 작은 그림으로 줄였다가 크게 늘린다
  let src=T.lt[0];for(const[c,g]of T.gl){g.globalCompositeOperation='copy';g.imageSmoothingQuality='high';g.drawImage(src,0,0,c.width,c.height);src=c;}for(const[c,g]of T.gl){g.globalCompositeOperation='source-in';g.fillStyle='#ff6a80';g.fillRect(0,0,c.width,c.height);}
  if(all)T.full=true;}
 const br=.94+.06*Math.sin(S.t*2.1);x.imageSmoothingQuality='high';x.globalCompositeOperation='lighter';[.5,.85,1].forEach((a,i)=>{x.globalAlpha=a*br;x.drawImage(T.gl[i][0],0,T.top,W,T.h);});x.globalAlpha=1;x.globalCompositeOperation='source-over';x.drawImage(T.lt[0],0,T.top);
 x.globalCompositeOperation='lighter';x.fillStyle='#fff';T.stars.forEach(([a,b,r],i)=>{const k=cl((e-1.8-i*.25)/.35);if(!k)return;const z=r*k*(1+.7*Math.sin(k*Math.PI))*(.86+.14*Math.sin(S.t*(2.2+i*.4)+i*2)),q=r*5*k;x.globalAlpha=.55;x.drawImage(sprite,a-q/2,T.top+b-q/2,q,q);x.globalAlpha=1;star(x,a,T.top+b,z);});}

// ---- 후 불어서 끄기
function blow(X=W/2,Z=H*.94){if(S.mode!=='end'||S.blow||now()-S.done<3.8)return;mic.stop();const[c,x]=layer(W,H);x.fillStyle='#000';x.fillRect(0,0,W,H);scene(x,now()-S.done);bloom(x,1);
 const st=6,w=W/st|0,h=H/st|0,g=layer(w,h)[1];g.drawImage(c,0,0,w,h);const d=g.getImageData(0,0,w,h).data,L=[];
 for(let y=0;y<h;y++)for(let i=0;i<w;i++){const a=(y*w+i)*4,v=d[a]*.3+d[a+1]*.59+d[a+2]*.11;if(v<5||v<16&&(i+y)%2)continue;const px=i*st+3,py=y*st+3,q=Math.hypot(px-X,py-Z);L.push([.15+q/(H*.95)+Math.sin(px*.011/s+py*.017/s)*.08+R()*.2,px,py,v]);}
 L.sort((a,b)=>a[0]-b[0]);S.bursts=[];S.blow={t:now(),X,Z,c,x,L,i:0,smoke:[],end:L.length?L.at(-1)[0]:1};S.flash=0;ui();}
function blowStep(x,t,dt){const b=S.blow,u=t-b.t;b.x.globalCompositeOperation='source-over';
 while(b.i<b.L.length&&b.L[b.i][0]<u){const[,px,py,v]=b.L[b.i++],z=(v<34?50:36)*s+4;b.x.drawImage(hole,px-z,py-z,z*2,z*2);
  if(v>30&&R()<(v>120?.5:.18)){const dx=px-b.X,dy=py-b.Z,l=Math.hypot(dx,dy)||1,k=(420+R()*900)*s*(.6+.4*Math.exp(-l/(700*s))),q=gauss()*210*s;add(px+gauss()*4,py+gauss()*4,dx/l*k-dy/l*q,dy/l*k*.7+dx/l*q-(60+R()*160)*s,.7+R()*R()*1.9,R()<.8?0:1+(R()*3|0),1.5,-46,R()<.3?2:1.3,R()<.35?1:0);}
  if(v>60&&R()<.01&&b.smoke.length<30)b.smoke.push({x:px,y:py,t,r:(60+R()*70)*s,v:(36+R()*44)*s,s:gauss()*24*s,p:R()*9});}
 const f=(1-.34*Math.exp(-u*1.2)*(.5+.5*Math.sin(u*47)*Math.sin(u*19+1)))*(1-ease((u-b.end+.25)/.5));x.globalCompositeOperation='lighter';if(f>.004){x.globalAlpha=f;x.drawImage(b.c,0,0);}
 for(const z of b.smoke){const a=t-z.t,q=a/2.6;if(q>1)continue;const r=z.r*(1+q*2.6);x.globalAlpha=.05*Math.sin(Math.PI*Math.min(1,q*1.15+.04))*(1-q*.4);x.drawImage(puff,z.x+z.s*a+Math.sin(a*2+z.p)*14*q*s-r,z.y-z.v*a-r,r*2,r*2);}x.globalAlpha=1;
 if(!b.over&&u>b.end+.7){b.over=true;S.mode='sent';ui();}}
// 마이크는 불 때만 켜고, 숨소리 크기만 잰 뒤 바로 끈다
const mic={on:false,async start(){if(mic.on)return;mic.on=true;tip('blow at your phone');const A=mic.ac=new(window.AudioContext||window.webkitAudioContext)();A.resume?.();try{
  const st=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}});if(S.mode!=='end'||S.blow||!mic.on||mic.ac!==A){st.getTracks().forEach(k=>k.stop());return;}mic.st=st;
  A.resume?.();const an=mic.an=A.createAnalyser();an.fftSize=1024;an.smoothingTimeConstant=.3;A.createMediaStreamSource(st).connect(an);mic.f=new Uint8Array(an.frequencyBinCount);mic.t0=now();mic.base=null;mic.hold=0;
 }catch{mic.stop();if(S.mode==='end'&&!S.blow){tip('hold the screen to blow it out');$('blow').hidden=true;}}},
 stop(){mic.on=false;mic.st?.getTracks().forEach(k=>k.stop());mic.ac?.close?.().catch(()=>{});mic.st=mic.ac=mic.an=null;},
 step(dt){if(!mic.an)return;mic.an.getByteFrequencyData(mic.f);const hz=mic.ac.sampleRate/1024,avg=(a,b)=>{let v=0,n=0;for(let i=a/hz|0;i<=b/hz;i++){v+=mic.f[i];n++;}return v/n/255;};
  // 숨소리는 낮은 소리부터 중간 소리까지 고르게 크다. 말소리는 띄엄띄엄 크다
  const lo=avg(60,500),mi=avg(500,2500);mic.lv=lo;if(now()-mic.t0<.35){mic.base=Math.min(mic.base??1,lo);return;}
  mic.base=Math.min(.55,mix(mic.base??lo,lo,lo<mic.base?.2:.002));mic.hold=lo>Math.max(.5,mic.base+.2)&&mi>.22?mic.hold+dt:Math.max(0,mic.hold-dt*2);if(mic.hold>.22)blow();}};

// ---- 한 장면
function place(e){const[a,b,c,d]=S.box,u=ease((e-.15)/1.1),z=mix(1,Math.min(1.3,CW*.8/Math.max(c-a,1),H*.27/Math.max(d-b,1)),u);S.M=[z,mix((a+c)/2,W/2,u)-(a+c)/2*z,mix((b+d)/2,H*.27,u)-(b+d)/2*z];}
function put(g,k){g.save();g.scale(k,k);if(S.M)g.transform(S.M[0],0,0,S.M[0],S.M[1],S.M[2]);g.drawImage(ink,0,0);g.restore();}
function scene(x,e){x.globalCompositeOperation='lighter';put(x,1);if(e>=0)drawText(x,e,false);}
function bloom(x,k){x.globalCompositeOperation='lighter';x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';x.globalAlpha=.6*k;x.drawImage(b1,0,0,W,H);x.globalAlpha=.85*k;x.drawImage(b2,0,0,W,H);x.globalAlpha=1;}
// 처음 화면에서 불꽃 하나가 하트를 그리며 시범을 보인다
const demo=[];function showDemo(x,dt){const a=S.t*1.15,q=CW*.0125,X=W/2+q*16*Math.sin(a)**3,Y=H*.52-q*(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a));demo.push([X,Y,S.t]);while(demo.length&&S.t-demo[0][2]>3.2)demo.shift();
 x.globalCompositeOperation='lighter';x.lineCap='round';for(let i=1;i<demo.length;i++){const o=1-(S.t-demo[i][2])/3.2;for(const[w,c,al]of[[16,GLOW,.1],[7,MID,.35],[2.6,CORE,.8]]){x.lineWidth=w*s;x.strokeStyle=rgba(c,al*o*o);x.beginPath();x.moveTo(demo[i-1][0],demo[i-1][1]);x.lineTo(demo[i][0],demo[i][1]);x.stroke();}}
 sparkle(X,Y,Math.round(10*dt*60),480);head(x,X,Y,.75);}
function head(x,X,Y,k=1){const z=150*s*k*(.85+R()*.4);x.globalCompositeOperation='lighter';x.drawImage(sprite,X-z/2,Y-z/2,z,z);}
function frame(dt){S.t+=dt;const t=now(),x=cx,e=S.mode==='end'||S.blow?t-S.done:-1;
 if(pen.on){for(let i=0;i<3;i++)sparkle(mix(pen.ox,pen.x,i/3),mix(pen.oy,pen.y,i/3),Math.round(6*dt*60),640);pen.ox=pen.x;pen.oy=pen.y;}
 if(S.mode==='write'&&S.strokes.length)for(let i=0;i<3;i++){const k=S.strokes[R()*S.strokes.length|0],p=k.p[R()*k.p.length|0];if(R()<.5)add(p[0]+gauss()*6*s,p[1]+gauss()*6*s,gauss()*46*s,gauss()*30*s,.35+R()*.7,0,1.5,130,1.2,1);}
 if(e>=0)S.bursts=S.bursts.filter(b=>e>=b.d?(burst(b),false):true);if(S.mode==='end'&&!S.blow)place(e);
 x.globalCompositeOperation='source-over';x.globalAlpha=1;x.fillStyle=BG;x.fillRect(0,0,W,H);
 S.dune=mix(S.dune,S.blow?.16:e>=0?1:.42,1-Math.exp(-dt*(S.blow?1.25:1.6)));drawDune(x,S.t,S.dune);
 if(pen.on){x.globalCompositeOperation='lighter';x.globalAlpha=.16;const z=1100*s;x.drawImage(sprite,pen.x-z/2,pen.y-z/2,z,z);x.globalAlpha=1;}
 particles(dt);const wob=.94+.06*Math.sin(S.t*23)*Math.sin(S.t*7.3);
 b1x.globalCompositeOperation='copy';b1x.imageSmoothingQuality='high';b1x.drawImage(fx,0,0,b1.width,b1.height);b1x.globalCompositeOperation='lighter';if(!S.blow)put(b1x,b1.width/W);b2x.globalCompositeOperation='copy';b2x.drawImage(b1,0,0,b2.width,b2.height);
 if(S.blow)blowStep(x,t,dt);else{x.globalCompositeOperation='lighter';x.globalAlpha=wob;put(x,1);x.globalAlpha=1;}
 if(S.mode==='intro')showDemo(x,dt);
 x.globalCompositeOperation='lighter';x.drawImage(fx,0,0);if(e>=0&&!S.blow)drawText(x,e);bloom(x,wob);if(pen.on)head(x,pen.x,pen.y);
 if(S.flash>.01){x.globalAlpha=S.flash*.15;x.fillStyle=HEAT[2];x.fillRect(0,0,W,H);x.globalAlpha=1;S.flash*=Math.exp(-dt*5);}
 if(S.mode==='end'&&!S.blow){if(!S.ready&&e>4.1){S.ready=true;ui();makePic();}mic.step(dt);if(hold&&t-hold.t>.45){const h=hold;hold=null;blow(h.x,h.y);}}}

// ---- 이미지로 남기기. 세로 1080x1920
let pic=null,picUrl=null;
function makePic(){const w=1080,h=1920,[c,x]=layer(w,h),k=w/CW;x.fillStyle=BG;x.fillRect(0,0,w,h);drawDune(x,0,1,w,h);x.save();x.translate(w/2-W/2*k,h/2-H/2*k);x.scale(k,k);scene(x,99);bloom(x,1);x.restore();
 x.globalCompositeOperation='source-over';x.fillStyle='rgba(255,240,234,.85)';x.font='500 30px -apple-system,"Helvetica Neue",Arial,sans-serif';x.textAlign='center';x.fillText('@jen.withai',w/2,h-110);c.toBlob(b=>{pic=b;},'image/jpeg',.92);}
async function save(){if(!pic)return;const f=new File([pic],'my-2027-wish.jpg',{type:'image/jpeg'}),app=/Instagram|FBAN|FBAV|KAKAOTALK|Threads|TikTok/i.test(navigator.userAgent),touch=matchMedia('(pointer:coarse)').matches;
 if(touch&&!app&&navigator.canShare?.({files:[f]})){try{await navigator.share({files:[f]});return;}catch(e){if(e.name==='AbortError')return;}}
 if(picUrl)URL.revokeObjectURL(picUrl);picUrl=URL.createObjectURL(pic);
 if(!touch){const a=document.createElement('a');a.href=picUrl;a.download=f.name;a.click();return;}
 // 인스타 안에서 열린 창은 내려받기가 막혀서, 그림을 띄우고 길게 눌러 저장하게 한다
 const r=new FileReader();r.onload=()=>{document.querySelector('#pic img').src=r.result;$('pic').classList.add('on');};r.readAsDataURL(pic);}

// ---- 버튼과 안내
function tip(m=''){if(m)$('tip').textContent=m;$('tip').classList.toggle('on',!!m);}
function ui(){const w=S.mode==='write'&&S.strokes.length>0,e=S.mode==='end'&&S.ready&&!S.blow,z=S.mode==='sent';$('intro').classList.toggle('on',S.mode==='intro');$('sent').classList.toggle('on',z);$('undo').hidden=$('done').hidden=!w;$('blow').hidden=!e;$('save').hidden=!(e||z);$('again').hidden=!z;tip(e?'make a wish, then blow or hold the screen':'');}
function finish(){if(S.mode!=='write'||!S.strokes.length)return;up();S.mode='end';S.ready=false;S.done=now();S.flash=calm?0:1;S.box=box();resetText();
 for(const k of S.strokes)for(let i=0;i<k.p.length;i+=3){const a=R()*TAU,v=(120+R()*420)*s;add(k.p[i][0],k.p[i][1],Math.cos(a)*v,Math.sin(a)*v,.5+R()*.8,0,2.4,260);}
 S.bursts=[[0,.2,.2],[.18,.82,.16],[.55,.4,.1],[.8,.7,.42],[1.25,.14,.46],[1.6,.86,.3],[2.4,.24,.14]].map(([d,x,y],i)=>({d,x:x*W,y:y*H,c:i%3}));ui();}
function reset(){mic.stop();hold=null;pic=null;Object.assign(S,{mode:'write',strokes:[],bursts:[],M:null,blow:null,ready:false});pen.on=false;redraw();resetText();ui();}
let hold=null;const at=e=>[e.clientX*D,e.clientY*D];
function up(){if(!pen.on)return;pen.on=false;pen.id=null;const k=S.strokes.at(-1),l=k.p.at(-1);if(k.p.length<3)for(const o of[.8,1.6])k.p.push([l[0]+o*s,l[1]+o*s,R()*1e9|0]);k.p.push([l[0]+.1,l[1]+.1,R()*1e9|0]);grow(k);}
cv.addEventListener('pointerdown',e=>{e.preventDefault();const[x,y]=at(e);if(S.mode==='end'){if(S.ready&&!S.blow)hold={x,y,t:now()};return;}if(S.mode==='sent'||pen.on)return;if(S.mode==='intro'){S.mode='write';demo.length=0;}
 try{cv.setPointerCapture(e.pointerId);}catch{}Object.assign(pen,{on:true,id:e.pointerId,x,y,ox:x,oy:y});S.strokes.push({p:[[x,y,R()*1e9|0]],n:0});ui();});
cv.addEventListener('pointermove',e=>{if(!pen.on||e.pointerId!==pen.id)return;const k=S.strokes.at(-1),ev=e.getCoalescedEvents?.()||[];for(const q of ev.length?ev:[e]){const[x,y]=at(q);pen.x=mix(pen.x,x,.62);pen.y=mix(pen.y,y,.62);const l=k.p.at(-1);if(Math.hypot(pen.x-l[0],pen.y-l[1])>3*s)k.p.push([pen.x,pen.y,R()*1e9|0]);}grow(k);});
for(const n of['pointerup','pointercancel'])cv.addEventListener(n,e=>{hold=null;if(e.pointerId===pen.id)up();});
document.addEventListener('touchmove',e=>e.preventDefault(),{passive:false});document.addEventListener('contextmenu',e=>{if(e.target.tagName!=='IMG')e.preventDefault();});
$('done').onclick=finish;$('undo').onclick=()=>{S.strokes.pop();redraw();ui();};$('again').onclick=reset;$('blow').onclick=()=>mic.start();$('save').onclick=save;$('close').onclick=()=>$('pic').classList.remove('on');
let rz;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{if(Math.round(innerWidth*D)!==W||Math.abs(innerHeight*D-H)>2)size();},120);});
document.addEventListener('visibilitychange',()=>{if(document.hidden)mic.stop();});

let last=now(),fps=60;function loop(){const t=now(),dt=Math.min(.06,t-last);last=t;fps=mix(fps,1/Math.max(dt,.001),.05);frame(dt);requestAnimationFrame(loop);}
document.fonts.load('100px "Pinyon Script"').catch(()=>{}).then(()=>{size();ui();loop();window.wish={S,P,pen,mic,blow,get fps(){return fps;},get pic(){return pic;}};});
