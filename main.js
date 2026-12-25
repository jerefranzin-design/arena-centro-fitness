const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],W="5555991668523",calmo=matchMedia("(prefers-reduced-motion:reduce)").matches;
const liga=(a,t)=>{a.href=`https://wa.me/${W}?text=${encodeURIComponent(t)}`;a.target="_blank";a.rel="noopener"};
$$("[data-wa]").forEach(a=>liga(a,"Olá! Vi o site da Arena Centro Fitness e quero treinar aí. Como funciona?"));$("[data-year]").textContent=new Date().getFullYear();
// menu
const nav=$(".nav"),bg=$(".nav__burger"),abre=v=>{nav.classList.toggle("ab",v);bg.setAttribute("aria-expanded",v);bg.setAttribute("aria-label",v?"Fechar menu":"Abrir menu")};
bg.onclick=()=>abre(!nav.classList.contains("ab"));$$(".nav__mobile a").forEach(a=>a.onclick=()=>abre(false));addEventListener("keydown",e=>e.key=="Escape"&&abre(false));
const rola=()=>{const t=$(".topo").offsetHeight;nav.classList.toggle("on",scrollY>t*.72);$(".wa").classList.toggle("off",scrollY<t*.8)};addEventListener("scroll",rola,{passive:true});rola();
// arquibancada: cinco setores, um por treino. Quem foi escolhido levanta.
const T=["musculação","funcional","HIIT","zumba","dança"],sel=new Set,cv=$(".arena canvas"),cx=cv.getContext("2d"),chao=$(".chao");
let gente=[],LW=0,LH=0,raf=0,visto=false,ola=-9;const N=5,INI=Math.PI*.985,FIM=Math.PI*.015;
const lugar=(x,y)=>{const a=Math.atan2((LH*.95-y)/(LH*.9),(x-LW/2)/(LW*.49));return a>=FIM&&a<=INI?Math.min(N-1,Math.floor((INI-a)/(INI-FIM)*N)):-1};
const monta=()=>{const r=cv.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);LW=r.width;LH=r.height;if(!LW)return;cv.width=LW*d;cv.height=LH*d;cx.setTransform(d,0,0,d,0,0);const velho=gente.map(g=>g.v);gente=[];const F=LW<620?6:8,cxs=LW/2,cy=LH*.95;
for(let f=F-1;f>=0;f--){const k=.47+.5*f/(F-1),rx=LW*.485*k,ry=LH*.87*k,passo=LW<620?15:21,q=Math.round(Math.PI*(rx+ry)/2/passo);for(let i=0;i<q;i++){const u=(i+(f%2?.5:0))/q;if(u>=1)continue;const a=INI-(INI-FIM)*u,s=Math.min(N-1,Math.floor(u*N)),den=u*N-s;if(den<.045&&s>0||den>.955&&s<N-1)continue;gente.push({x:cxs+Math.cos(a)*rx,y:cy-Math.sin(a)*ry,u,s,f,v:0,z:Math.random(),r:(LW<620?4.1:5.9)*(.86+.2*k)})}}
if(velho.length==gente.length)gente.forEach((g,i)=>g.v=velho[i]);desenha(performance.now())};
const desenha=t=>{cx.clearRect(0,0,LW,LH);for(const g of gente){const on=sel.has(g.s),o=ola+0,dw=(t-o)/1500-g.u,onda=!calmo&&dw>0&&dw<.16?Math.sin(dw/.16*Math.PI):0,pulo=!calmo&&on?Math.max(0,Math.sin(t/170+g.z*6.28))*.22:0;
const h=(g.v*.95+onda*1.25+pulo)*g.r,y=g.y-h,c=g.v>.5?"#FF5605":onda>.35?"#8A3208":"#0E0A08";cx.fillStyle=c;cx.beginPath();cx.arc(g.x,y-g.r*.95,g.r*.62,0,7);cx.fill();cx.beginPath();cx.moveTo(g.x-g.r,g.y+g.r*.9);cx.lineTo(g.x-g.r,y+g.r*.55);cx.arc(g.x,y+g.r*.55,g.r,Math.PI,0);cx.lineTo(g.x+g.r,g.y+g.r*.9);cx.fill();
if(g.v>.55||onda>.5){cx.strokeStyle=c;cx.lineWidth=g.r*.38;cx.lineCap="round";cx.beginPath();cx.moveTo(g.x-g.r*.8,y);cx.lineTo(g.x-g.r*1.15,y-g.r*1.5);cx.moveTo(g.x+g.r*.8,y);cx.lineTo(g.x+g.r*1.15,y-g.r*1.5);cx.stroke()}}};
const volta=t=>{let anda=t-ola<1900;for(const g of gente){const alvo=sel.has(g.s)?1:0,esp=(g.u*N-g.s)*.5;if(alvo!=g.v){g.w=(g.w||0)+.03;if(g.w>esp)g.v+=Math.sign(alvo-g.v)*Math.min(.09,Math.abs(alvo-g.v));anda=true}else g.w=0}
desenha(t);raf=visto&&(anda||sel.size)?requestAnimationFrame(volta):0};
const toca=()=>{if(calmo){gente.forEach(g=>g.v=sel.has(g.s)?1:0);return desenha(0)}if(!raf&&visto)raf=requestAnimationFrame(volta)};
const junta=l=>l.length>1?l.slice(0,-1).join(", ")+" e "+l.at(-1):l[0];
const escolhe=(i,m)=>{if(i!=null){sel.has(i)?sel.delete(i):sel.add(i);if(m!==false){ola=performance.now();chao.classList.add("pula");setTimeout(()=>chao.classList.remove("pula"),320)}}$$("[data-t]").forEach(b=>b.setAttribute("aria-pressed",sel.has(+b.dataset.t)));const l=[...sel].sort().map(k=>T[k]),tudo=l.length==N;
$("[data-frase]").textContent=tudo?"A arena inteira levantou.":l.length?`Quero ${junta(l)}.`:"Escolha um treino para a torcida levantar.";liga($("[data-envia]"),l.length?`Olá! Vi o site da Arena Centro Fitness e quero saber sobre ${tudo?"todos os treinos":junta(l)}. Como funciona?`:"Olá! Vi o site da Arena Centro Fitness e quero começar a treinar. Como funciona?");toca()};
$$("[data-t]").forEach(b=>b.onclick=()=>escolhe(+b.dataset.t));cv.onclick=e=>{const r=cv.getBoundingClientRect(),i=lugar(e.clientX-r.left,e.clientY-r.top);if(i>=0)escolhe(i)};
let larg=0;addEventListener("resize",()=>{if(innerWidth!=larg){larg=innerWidth;monta()}});monta();escolhe(0,false);
new IntersectionObserver(([e])=>{const antes=visto;visto=e.isIntersecting;if(visto&&!antes){if(!calmo&&ola<0)ola=performance.now();toca()}},{threshold:.25}).observe($(".arena"));
// horário de Uruguaiana
const H={0:[15,18],1:[6,23],2:[6,23],3:[6,23],4:[6,23],5:[6,23],6:[7,20]};
const hora=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:"America/Sao_Paulo",weekday:"short",hour:"numeric",minute:"numeric",hourCycle:"h23"}).formatToParts(new Date()).map(x=>[x.type,x.value])),d=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].indexOf(p.weekday),t=+p.hour+p.minute/60,o=H[d],on=t>=o[0]&&t<o[1],s=on?`até as ${o[1]}h de hoje`:t<o[0]?`abre hoje às ${o[0]}h`:`abre amanhã às ${H[(d+1)%7][0]}h`;
$("[data-est]").textContent=on?"Aberta agora":"Fechada agora";$("[data-status]").textContent=s[0].toUpperCase()+s.slice(1);$("[data-status2]").textContent=(on?"Aberta agora, ":"Fechada agora, ")+s;$$(".luz").forEach(l=>l.classList.toggle("sim",on));
$$(".arcos li").forEach(l=>l.classList.toggle("hoje",+l.dataset.d==d));$$(".tab div").forEach(l=>l.classList.toggle("hoje",l.dataset.g.split(",").includes(""+d)))};hora();setInterval(hora,30000);
// entradas
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("vi");io.unobserve(e.target)}}),{threshold:.15,rootMargin:"0px 0px -5% 0px"});$$("[data-v],[data-w]").forEach(e=>io.observe(e));
