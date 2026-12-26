gsap.registerPlugin(ScrollTrigger);
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const dlg=$('#toc');$('.menu').onclick=()=>dlg.showModal();$('.x').onclick=()=>dlg.close();
$$('#toc a').forEach(a=>a.onclick=()=>dlg.close());dlg.onclick=e=>{if(e.target===dlg)dlg.close()};
const imgs=$$('.wigs-s img'),btn=$$('.wl button');let cur=0;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
function wig(i){if(i===cur)return;const o=imgs[cur],n=imgs[i];cur=i;
  imgs.forEach(m=>{gsap.killTweensOf(m);if(m!==o&&m!==n)gsap.set(m,{clipPath:'inset(0% 0% 100% 0%)'})});
  btn.forEach((b,j)=>b.setAttribute('aria-pressed',j===i));const d=calm?0:.9;
  gsap.fromTo(n,{clipPath:'inset(0% 0% 100% 0%)'},{clipPath:'inset(0% 0% 0% 0%)',duration:d,ease:'power2.inOut'});
  gsap.fromTo(o,{clipPath:'inset(0% 0% 0% 0%)'},{clipPath:'inset(100% 0% 0% 0%)',duration:d,ease:'power2.inOut'})}
ScrollTrigger.create({trigger:'.mood',start:'top 60%',end:'max',endTrigger:'.gv',onToggle:s=>document.body.classList.toggle('lea',s.isActive)});
// הסרט: תמונות נטענות מראש, ומצוירות לפי הגלילה כדי שהתנועה תהיה רכה
const cv=$('.fr canvas'),cx=cv.getContext('2d'),tall=innerHeight>innerWidth*1.05,N=tall?59:79,K=tall?'m':'d',F=[];let pos=0;
const paint=()=>{const w=cv.width,h=cv.height,put=m=>{if(!m||!m.naturalWidth)return;const s=Math.max(w/m.naturalWidth,h/m.naturalHeight),W=m.naturalWidth*s,H=m.naturalHeight*s;cx.drawImage(m,(w-W)/2,(h-H)/2,W,H)};
  const c=Math.round(pos),ok=i=>F[i]&&F[i].complete&&F[i].naturalWidth;for(let k=0;k<N;k++){if(ok(c-k))return put(F[c-k]);if(ok(c+k))return put(F[c+k])}};
const fit=()=>{const d=Math.min(devicePixelRatio||1,2);cv.width=innerWidth*d;cv.height=innerHeight*d;paint()};
// קודם מדגם מכל הסרט, אחר כך השלמות, כדי שגם ברשת איטית תמיד יהיה מה לראות
const get=i=>new Promise(r=>{const m=new Image;m.onload=()=>{paint();r()};m.onerror=r;m.src=`film/${K}${String(i).padStart(2,'0')}.webp`;F[i]=m});
const load=async()=>{await get(0);if(calm)return;const o=[];for(const s of[8,4,2,1])for(let i=0;i<N;i+=s)if(i&&!o.includes(i))o.push(i);const go=async()=>{while(o.length)await get(o.shift())};for(let k=0;k<6;k++)go()};
if(calm)pos=0;fit();addEventListener('resize',fit);load();
if(calm){btn.forEach((b,i)=>b.onclick=()=>wig(i))}else{
const pin=(t,len,tl)=>ScrollTrigger.create({trigger:t+' .pin',start:'top top',end:()=>'+='+innerHeight*len,pin:true,scrub:.7,animation:tl,invalidateOnRefresh:true,anticipatePin:1});
const mob=innerWidth<=900;
gsap.timeline({defaults:{ease:'power3.out'}}).from('.cover .sq i',{scale:0,stagger:.15,duration:.5}).from('.win,.cl,.cover h1',{opacity:0,y:16,stagger:.15,duration:1},.25);
$$('.w .sq,.crowd .sq').forEach(s=>gsap.from(s.children,{x:i=>i%2?-40:0,y:i=>i%2?0:-40,opacity:0,stagger:.12,duration:.6,ease:'power3.out',scrollTrigger:{trigger:s,start:'top 80%'}}));
gsap.fromTo('mark',{'--m':'0%'},{'--m':'100%',duration:.9,ease:'power2.inOut',scrollTrigger:{trigger:'mark',start:'top 82%'}});
gsap.from('.s3',{yPercent:16,ease:'none',scrollTrigger:{trigger:'.s3',start:'top bottom',end:'top 45%',scrub:.6}});
// שלב העיצוב: חלון קטן בשחור נפתח לכל המסך, ואז הקופסה נפתחת
const p={f:0};let tl=gsap.timeline();
tl.fromTo('.fr',{clipPath:mob?'inset(30% 16% 30% 16%)':'inset(27% 30% 27% 30%)'},{clipPath:'inset(0% 0% 0% 0%)',duration:.8,ease:'power2.inOut'},.12).to('.film h2',{color:'#5A1226',duration:.12},.62).to('.film h2',{autoAlpha:0,duration:.25},.95)
.to(p,{f:N-1,duration:2.7,ease:'none'},.55).to({},{duration:.25});pin('.film',3.6,tl);
gsap.ticker.add(()=>{if(p.f!==pos){pos=p.f;paint()}});
// ציור הקווים
$$('.draw path').forEach(q=>{gsap.set(q,{strokeDasharray:1,strokeDashoffset:1,fillOpacity:0,strokeWidth:3});gsap.timeline({scrollTrigger:{trigger:q.closest('svg'),start:'top 92%'}}).to(q,{strokeDashoffset:0,duration:2,ease:'power1.inOut'}).to(q,{fillOpacity:1,strokeWidth:.8,duration:1},'-=.9')});
$$('.tbl figure').forEach(f=>gsap.fromTo(f,{yPercent:-f.dataset.p*1.4},{yPercent:+f.dataset.p,ease:'none',scrollTrigger:{trigger:'.tbl',start:'top bottom',end:'bottom top',scrub:.6}}));
gsap.fromTo('.ne img',{rotation:-7,y:40},{rotation:5,y:-40,ease:'none',scrollTrigger:{trigger:'.idea',start:'top bottom',end:'bottom top',scrub:.7}});
// הלוגו: ההערות מצטיירות, ואז הבורדו נשפך מתוך הלולאה של ה-g
const c={r:0},lb=$('.lay.b'),flood=()=>{const r=$('.lay.a .lw').getBoundingClientRect(),o=$('.logo .pin').getBoundingClientRect(),x=r.left-o.left+r.width*.79,y=r.top-o.top+r.height*.83;lb.style.clipPath=`circle(${c.r*Math.hypot(innerWidth,innerHeight)}px at ${x}px ${y}px)`};
tl=gsap.timeline();[1,2,3].forEach((n,i)=>tl.from('.n'+n,{opacity:0,y:14,duration:.35},.15+i*.5).fromTo('.n'+n,{'--l':0},{'--l':1,duration:.35},.2+i*.5));
tl.to(c,{r:1,duration:1.1,ease:'power2.in',onUpdate:flood},2).to({},{duration:.45});pin('.logo',2.6,tl);
gsap.from('.av:not(.s)',{scale:.7,duration:1,ease:'power3.out',scrollTrigger:{trigger:'.pf',start:'top 90%'}});gsap.from('.bw i',{yPercent:60,stagger:.12,duration:1.2,ease:'power3.out',scrollTrigger:{trigger:'.bn',start:'top 65%'}});
$$('.pack figure').forEach(f=>{gsap.fromTo(f,{clipPath:'inset(14% 0% 0% 0%)'},{clipPath:'inset(0% 0% 0% 0%)',duration:1.2,ease:'power3.out',scrollTrigger:{trigger:f,start:'top 82%'}});gsap.fromTo(f.firstElementChild,{scale:1.14,yPercent:-3},{scale:1.02,yPercent:2,ease:'none',scrollTrigger:{trigger:f,start:'top bottom',end:'bottom top',scrub:true}})});
if(!mob)gsap.from('.color .bo,.color .ro',{yPercent:100,stagger:.15,duration:1.2,ease:'power3.out',scrollTrigger:{trigger:'.color',start:'top 45%'}});
// החפצים: ממלאים את כל המסך, ואז שישה עשר מהם מסתדרים במסגרות והשאר יוצאים החוצה
const it=$$('.og li'),sky=$('.sky'),OP=$('.objs .pin'),CX=mob?5:9,CY=mob?8:6,n=CX*CY,rnd=i=>{const v=Math.sin(i*127.1+11.7)*43758.5453;return v-Math.floor(v)};
const cell=k=>({x:((k%CX)+.5+(Math.floor(k/CX)%2?.24:-.24)+(rnd(k)-.5)*.3)/CX,y:(Math.floor(k/CX)+.5+(rnd(k+50)-.5)*.3)/CY,r:(rnd(k+90)-.5)*70});
const take=it.map((_,i)=>Math.floor((i+.5)*n/16)),src=it.map(e=>e.firstElementChild.getAttribute('src')),size=()=>Math.min(innerWidth/CX,innerHeight/CY)*.8,ex=[];
for(let k=0;k<n;k++){if(take.includes(k))continue;const c=cell(k),m=new Image;m.src=src[(k*7+3)%16];m.alt='';m.style.cssText=`left:${c.x*100}%;top:${c.y*100}%;width:${100/CX*(.62+rnd(k+7)*.22)}%;rotate:${c.r}deg`;sky.append(m);ex.push([m,c])}
tl=gsap.timeline();
ex.forEach(([m,c])=>tl.fromTo(m,{x:0,y:0,opacity:1},{x:()=>(c.x-.5)*innerWidth*.75,y:()=>(c.y-.5)*innerHeight*.75,opacity:0,duration:.8,ease:'power2.in'},.25));
it.forEach((e,i)=>{const c=cell(take[i]),g=e.firstElementChild;tl.fromTo(g,{x:()=>c.x*OP.clientWidth-e.offsetLeft-e.offsetWidth/2,y:()=>c.y*OP.clientHeight-e.offsetTop-e.offsetHeight/2,rotation:c.r,scale:()=>size()/Math.min(e.offsetWidth,e.offsetHeight)*1.25},{x:0,y:0,rotation:0,scale:1,duration:1,ease:'power2.inOut'},.35+i*.02)});
tl.fromTo(it,{borderColor:'rgba(90,18,38,0)'},{borderColor:'rgba(90,18,38,.8)',duration:.4,stagger:.02},1.35).fromTo('.ot',{opacity:0},{opacity:1,duration:.4},1.15).to({},{duration:.4});pin('.objs',2,tl);
// הטקסטורות: דפים שנערמים זה על זה
const sh=$$('.st0 figure'),cp=$$('.cp li');gsap.set(cp.slice(1),{autoAlpha:0});tl=gsap.timeline();
sh.slice(1).forEach((s,i)=>tl.fromTo(s,{y:()=>innerHeight,rotation:6},{y:0,rotation:0,duration:1,ease:'power2.out'},i*1.3+.2).to(cp[i],{autoAlpha:0,duration:.2},i*1.3+.5).to(cp[i+1],{autoAlpha:1,duration:.3},i*1.3+.7));tl.to({},{duration:.4});pin('.tex',2.8,tl);
// הפאות
const st=ScrollTrigger.create({trigger:'.swap .pin',start:'top top',end:()=>'+='+innerHeight*3.6,pin:true,anticipatePin:1,onUpdate:s=>wig(Math.min(5,Math.floor(s.progress*6)))});
btn.forEach((b,i)=>b.onclick=()=>{wig(i);scrollTo({top:st.start+(st.end-st.start)*((i+.5)/6),behavior:'instant'})});
gsap.from('.tag .lw,.tag .lock p',{opacity:0,y:24,stagger:.3,duration:1.2,ease:'power3.out',scrollTrigger:{trigger:'.tag',start:'top 50%'}});
document.fonts.ready.then(()=>ScrollTrigger.refresh());addEventListener('load',()=>{ScrollTrigger.refresh();if(location.hash){const t=$(location.hash);t&&t.scrollIntoView()}});
}
