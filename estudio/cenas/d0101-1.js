const lerp=(a,b,k)=>a+(b-a)*k,fase=(k,a,d)=>cl((k-a)/d),vis=(e,on)=>e.style.visibility=on?'visible':'hidden';
const plano=(z,cor,h='')=>{const e=document.createElement('div');e.style.cssText='position:absolute;inset:0;z-index:'+z+';background:'+cor+';visibility:hidden;overflow:hidden';e.innerHTML=h;box.append(e);return e};
const peca=(z,st,h='')=>{const e=document.createElement('div');e.style.cssText='position:absolute;z-index:'+z+';visibility:hidden;'+st;e.innerHTML=h;box.append(e);return e};
const CO=['#ff4f86','#ffb000','#12b8a8','#2f6bff','#8a1cf0'];
// passagem: os elementos cobrem tudo na metade (k=.5) e descobrem a proxima cena
const pas=(i,a,b,els,f,d=.7)=>{const t0=T[i]-d,t1=T[i]+.6;EXT.push(t=>{const k=(t-t0)/(t1-t0),on=k>0&&k<1;els.forEach(e=>vis(e,on));if(on)f(k)});troca(t0,t1,a,b,(k,x,y)=>{y.style.visibility=k>.5?'visible':'hidden'})};
const bloco=(m,r,cor,h,st='')=>caixa(m,'',r,`<div style="height:100%;border-radius:52px;background:${cor};box-shadow:0 36px 80px -16px #12004db0;overflow:hidden;${st}">${h}</div>`);
const txt=(s,c='#14104f')=>`font:800 ${s}px/1.12 PJ;letter-spacing:-.045em;color:${c}`;
const fim=(m,id,i,itens)=>{logo(m,id,{left:'90px',top:'560px',width:'900px'});montaLogo('#'+id,T[i]+.6,.45);const a=m.add('<div class="arr" style="top:900px">@turmou_escola</div>');surge(a,T[i]+1.6,{y:40},.5)};

const pilula=(m,y,s,c="#fff",co="#14104f",fs=54,h=130)=>m.add(`<div style="position:absolute;left:64px;top:${y}px;width:952px;height:${h}px;border-radius:${h/2}px;background:${c};${txt(fs,co)};line-height:${h-6}px;text-align:center;white-space:nowrap;box-shadow:0 26px 60px -14px #12004d90">${s}</div>`);
const selo=(m,x,y,s,c,fs=80)=>m.add(`<div style="position:absolute;left:${x}px;top:${y}px;padding:16px 40px 20px;border-radius:36px;background:${c};${txt(fs,"#fff")};white-space:nowrap;border:8px solid #fff;box-shadow:0 26px 50px -10px #1a005090;z-index:6">${s}</div>`);
const carimba=(e,t,r=-6)=>{gsap.set(e,{opacity:0});tl.fromTo(e,{opacity:0,scale:2.4,rotation:25},{opacity:1,scale:1,rotation:r,duration:.4,ease:"back.out(1.8)",immediateRender:false},t);tremor(t+.3,.5)};

const n0=mundo('n0','v'),n1=mundo('n1','c'),n2=mundo('n2','e'),n3=mundo('n3','r'),n4=mundo('n4','c'),n5=mundo('n5','e'),n6=mundo('n6','v'),n7=mundo('n7','c');
const linha=(m,y,ic,s,cor,h=190,fs=62)=>bloco(m,[64,y,952,h],'#fff',`<div style="display:flex;align-items:center;gap:36px;height:100%;padding:0 30px"><b style="flex:none;width:${h-50}px;height:${h-50}px;border-radius:36px;background:${cor};font:normal ${h*.42}px/${h-52}px 'Noto Color Emoji';text-align:center">${ic}</b><p style="${txt(fs)}">${s}</p></div>`);
// 0. gancho
titulo(n0,'Férias sem<br><em>enferrujar?</em>',0,0,{tam:172});
{const c=bloco(n0,[104,620,872,800],'linear-gradient(160deg,#35c3ff,#2f6bff)',`<svg viewBox="0 0 872 800" style="width:872px;height:800px"><g class="sol"><path d="${Array.from({length:12},(_,i)=>{const a=i*Math.PI/6,p=r=>`${(436+r*Math.cos(a)).toFixed(0)} ${(330+r*Math.sin(a)).toFixed(0)}`;return`M${p(200)}L${p(270)}`}).join('')}" stroke="#ffd23f" stroke-width="38" stroke-linecap="round"/></g><circle cx="436" cy="330" r="165" fill="#ffd23f"/><path d="M0 640Q109 580 218 640T436 640T654 640T872 640V800H0Z" fill="#12b8a8"/><path d="M0 710Q109 655 218 710T436 710T654 710T872 710V800H0Z" fill="#0a8f9c"/></svg>`);
tl.fromTo(c,{scale:.9},{scale:1,duration:.5,ease:'back.out(2.2)'},.1);const g=c.querySelector('.sol');EXT.push(t=>g.setAttribute('transform',`rotate(${t*14} 436 330)`));
carimba(selo(n0,150,1370,'Aceita o desafio?','#ff2f5e',78),w(0,7)-.1)}
// PASSAGEM 1: uma onda do mar sobe e desce
{const p=peca(20,'left:-200px;top:0;width:1480px;height:2500px',`<svg viewBox="0 0 1480 2500" style="width:1480px;height:2500px"><path d="M0 140Q185 0 370 140T740 140T1110 140T1480 140V2360Q1295 2500 1110 2360T740 2360T370 2360T0 2360Z" fill="#12b8a8"/><path d="M0 300Q185 160 370 300T740 300T1110 300T1480 300V2200Q1295 2340 1110 2200T740 2200T370 2200T0 2200Z" fill="#2f6bff"/></svg>`);
pas(1,'n0','n1',[p],k=>{const y=k<.5?lerp(1950,-320,io(0,.47,k)):lerp(-320,-2520,io(.53,1,k));p.style.transform=`translate(${Math.sin(k*9)*90}px,${y}px)`},.75)}
// 1. dez minutos
titulo(n1,'Só 10 minutos<br><em>por dia.</em>',T[1]+.35,0,{tam:140});
{const c=n1.add('<div style="position:absolute;left:190px;top:550px;width:700px;height:700px"><svg viewBox="0 0 700 700" style="position:absolute;inset:0"><circle cx="350" cy="350" r="340" fill="#ff4f86"/><circle cx="350" cy="350" r="285" fill="#fff"/><circle class="arc" cx="350" cy="350" r="232" fill="none" stroke="#7c22e8" stroke-width="66" transform="rotate(-90 350 350)"/></svg><div style="position:absolute;left:0;right:0;top:220px;text-align:center;font:800 190px/1 PJ;letter-spacing:-.06em;color:#14104f">10</div><div style="position:absolute;left:0;right:0;top:405px;text-align:center;font:800 58px PJ;color:#6a58a8">minutos</div></div>'),a=c.querySelector('.arc'),L=2*Math.PI*232;surge(c,T[1]+.35,{scale:.4,y:200},.6);EXT.push(t=>a.style.strokeDasharray=L*io(w(1,1),w(1,5)+.4,t)+' '+L);tremor(w(1,2),.4);
const p=pilula(n1,1330,'📕 sem apostila','#14104f','#fff',70,160);surge(p,w(1,7)-.15,{y:200},.45)}
// PASSAGEM 2: um guarda-sol gira e cresce
{const P=a=>`${(1300*Math.cos(a*Math.PI/4)).toFixed(0)} ${(1300*Math.sin(a*Math.PI/4)).toFixed(0)}`,r=peca(20,'left:-760px;top:-340px;width:2600px;height:2600px',`<svg viewBox="-1300 -1300 2600 2600" style="width:2600px;height:2600px">${Array.from({length:8},(_,i)=>`<path d="M0 0L${P(i)}A1300 1300 0 0 1 ${P(i+1)}Z" fill="${i%2?'#fff':'#ff4f86'}"/>`).join('')}<circle r="90" fill="#ffd23f"/></svg>`);
pas(2,'n1','n2',[r],k=>{const s=k<.5?io(0,.47,k):1-io(.53,1,k);r.style.transform=`rotate(${k*260}deg) scale(${s*1.05})`},.75)}
// 2. ler o que escolher
titulo(n2,'1. Lê o que<br><em>você escolher.</em>',T[2]+.35,0,{tam:130});
{const L=[['📖','Um livro de aventura','#ff4f86'],['📰','Uma matéria curiosa','#12b8a8'],['💥','Um quadrinho','#ffb000']].map(([i,s,c],k)=>{const e=linha(n2,600+k*260,i,s,c,230,66);surge(e,T[2]+.45+k*.3,{x:k%2?500:-500,y:0},.45);return e});const z=w(2,8)-.1;tl.to(L[2].firstChild,{background:'#ffd23f',duration:.25},z);tl.fromTo(L[2],{scale:1.12},{scale:1.04,duration:.4,immediateRender:false},z);carimba(selo(n2,620,1370,'vale sim!','#8a1cf0',76),w(2,9))}
// PASSAGEM 3: um marcador de livro desce
{const p=peca(20,'left:-10px;top:0;width:1100px;height:2500px',`<svg viewBox="0 0 1100 2500" style="width:1100px;height:2500px"><path d="M0 0H1100V2500L550 2250L0 2500Z" fill="#ffb000"/><path d="M90 0V2350M1010 0V2350" stroke="#fff" stroke-width="22" stroke-dasharray="60 34"/></svg>`);
pas(3,'n2','n3',[p],k=>{const y=k<.5?lerp(-2520,-200,io(0,.47,k)):lerp(-200,1950,io(.53,1,k));p.style.transform=`translateY(${y}px)`},.75)}
// 3. ensinar alguem
titulo(n3,'2. Ensina algo<br><em>para alguém.</em>',T[3]+.35,0,{tam:130});
{[['✏️ um desenho',64,620,'#fff','#14104f',0],['🍳 uma receita simples',236,850,'#ffd23f','#14104f',1],['💃 um passo de dança',64,1080,'#fff','#14104f',0],['🎮 um truque do jogo',236,1310,'#ffd23f','#14104f',1]].forEach(([s,x,y,c,co,d],k)=>{const e=n3.add(`<div style="position:absolute;left:${x}px;top:${y}px;width:780px;height:180px;border-radius:${d?'70px 70px 16px 70px':'70px 70px 70px 16px'};background:${c};${txt(62,co)};line-height:176px;text-align:center;white-space:nowrap;box-shadow:0 30px 70px -14px #1a0050b0">${s}</div>`),t=[T[3]+.5,w(3,3),w(3,5),w(3,8)][k];surge(e,t,{x:d?500:-500,y:0},.45)})}
// PASSAGEM 4: um giz gigante risca a tela inteira
{const p=peca(20,'left:0;top:0;width:1080px;height:1920px','<svg viewBox="0 0 1080 1920" style="width:1080px;height:1920px;overflow:visible"><path class="r" d="M-150 100L1230 260L-150 560L1230 760L-150 1060L1230 1260L-150 1560L1230 1760L-150 2060" fill="none" stroke="#7c22e8" stroke-width="520" stroke-linejoin="round" stroke-linecap="round"/></svg>'),q=p.querySelector('.r'),L=q.getTotalLength();
pas(4,'n3','n4',[p],k=>{const a=k<.5?io(0,.47,k):1,b=k<.5?0:io(.53,1,k);q.style.strokeDasharray=`${Math.max(.1,L*(a-b))} ${L*2}`;q.style.strokeDashoffset=-L*b},.75)}
// 4. curiosidade
titulo(n4,'3. Pesquisa uma<br><em>curiosidade.</em>',T[4]+.35,0,{tam:124});
{const b=bloco(n4,[64,620,952,170],'#fff',`<div style="display:flex;align-items:center;height:100%;padding:0 44px;gap:28px"><b style="font:normal 66px 'Noto Color Emoji'">🔎</b><p class="q" style="${txt(58)};white-space:nowrap"></p></div>`,'border-radius:85px;outline:6px solid #8a4bff'),q=b.querySelector('.q'),F='Por que o céu é azul?';surge(b,T[4]+.4,{y:200},.45);EXT.push(t=>q.textContent=F.slice(0,Math.max(0,Math.floor((t-w(4,1))/.07))));
[['✈️','Como o avião voa?','#2f6bff'],['🍫','De onde vem o chocolate?','#ffb000'],['🌋','Como nasce um vulcão?','#ff4f86']].forEach(([i,s,c],k)=>{const e=linha(n4,880+k*220,i,s,c,190,56);surge(e,w(4,4)+k*.35,{x:k%2?500:-500,y:0},.45)})}
// PASSAGEM 5: uma lampada acende e a luz toma a tela
{const luz=peca(20,'inset:0;background:#ffd23f'),lamp=peca(21,'left:340px;top:640px;width:400px;height:600px','<svg viewBox="0 0 200 300" style="width:400px;height:600px"><path d="M100 10C45 10 15 50 15 100C15 150 60 165 65 215H135C140 165 185 150 185 100C185 50 155 10 100 10Z" fill="#fff" stroke="#14104f" stroke-width="10"/><path d="M75 130L90 160L100 135L110 160L125 130" fill="none" stroke="#ffb000" stroke-width="9"/><rect x="68" y="222" width="64" height="22" rx="8" fill="#14104f"/><rect x="72" y="250" width="56" height="22" rx="8" fill="#14104f"/></svg>');
pas(5,'n4','n5',[luz,lamp],k=>{const r=k<.5?1300*io(.1,.47,k):1300*(1-io(.53,1,k));luz.style.clipPath=`circle(${r}px at 540px 840px)`;lamp.style.transform=`scale(${k<.5?io(0,.2,k):1-io(.7,.92,k)})`},.75)}
// 5. cada dia uma ideia
titulo(n5,'Cada dia,<br><em>uma ideia.</em>',T[5]+.4,0,{tam:164});
{const D=[['SEG','📖','#ff4f86'],['TER','🤝','#ffb000'],['QUA','🔎','#12b8a8'],['QUI','💥','#2f6bff'],['SEX','🍳','#8a1cf0'],['SÁB','🔎','#ff4f86']];D.forEach(([d,i,c],k)=>{const e=bloco(n5,[64+(k%3)*328,620+Math.floor(k/3)*370,296,340],'#fff',`<div style="height:100px;background:${c};${txt(52,'#fff')};line-height:96px;text-align:center">${d}</div><div style="font:normal 130px/230px 'Noto Color Emoji';text-align:center">${i}</div>`,'border-radius:44px');surge(e,T[5]+.45+k*.22,{scale:.3},.4)});const p=pilula(n5,1380,'do seu jeito 😎','#ffd23f','#14104f',62,140);surge(p,w(5,7)-.1,{y:200},.45)}
// PASSAGEM 6: um cata-vento gira
{const r=peca(20,'left:-960px;top:-540px;width:3000px;height:3000px',`<svg viewBox="-1500 -1500 3000 3000" style="width:3000px;height:3000px">${CO.slice(0,4).map((c,i)=>`<g transform="rotate(${i*90})"><path d="M0 0V-1500H1500Z" fill="${c}"/><path d="M0 0L1500 -1500V0Z" fill="${c}" opacity=".75"/></g>`).join('')}<circle r="80" fill="#fff"/></svg>`);
pas(6,'n5','n6',[r],k=>{const s=k<.5?io(0,.47,k):1-io(.53,1,k);r.style.transform=`rotate(${k*420}deg) scale(${s*1.1})`},.75)}
// 6. grupo no Turmou
titulo(n6,'Faz o desafio<br><em>com a turma.</em>',T[6]+.4,0,{tam:136});
{const f=fone(n6,['grupos','grupo'],{x:228,y:540,scale:1.45});tl.fromTo(f.e,{y:2000,rotation:-8},{y:540,rotation:0,duration:.9,ease:'power4.out',immediateRender:false},T[6]+.3);tl.set(f.e,{y:2000},0);f.brota('grupo',[195,420],w(6,5));
[['LU','#12b8a8',40,760],['AN','#ff4f86',870,900],['JP','#ffb000',30,1180],['BI','#2f6bff',880,1300]].forEach(([s,c,x,y],i)=>{const e=n6.add(`<div style="position:absolute;left:${x}px;top:${y}px;width:170px;height:170px;border-radius:50%;background:${c};border:9px solid #fff;color:#fff;font:800 66px/150px PJ;text-align:center;box-shadow:0 26px 50px #1a005090;z-index:5">${s}</div>`);surge(e,w(6,9)+i*.18,{scale:.1,y:0,x:x<500?-200:200},.5)})}
// PASSAGEM 7: uma bola de praia quica e cobre a tela
{const b=peca(20,'left:240px;top:660px;width:600px;height:600px',`<svg viewBox="-100 -100 200 200" style="width:600px;height:600px">${['#ff4f86','#fff','#ffb000','#fff','#2f6bff','#fff'].map((c,i)=>{const p=a=>`${(100*Math.cos(a*Math.PI/3)).toFixed(1)} ${(100*Math.sin(a*Math.PI/3)).toFixed(1)}`;return`<path d="M0 0L${p(i)}A100 100 0 0 1 ${p(i+1)}Z" fill="${c}"/>`}).join('')}<circle r="20" fill="#12b8a8"/></svg>`);
pas(7,'n6','n7',[b],k=>{const s=k<.5?.25+4.6*io(.15,.47,k):4.85*(1-io(.53,.95,k)),y=k<.3?-900*(1-k/.3)**2-300*Math.abs(Math.sin(k*14))*(1-k/.3):0;b.style.transform=`translateY(${y}px) scale(${s}) rotate(${k*380}deg)`},.75)}
// 7. pergunta final
titulo(n7,'Por qual você<br><em>vai começar?</em>',T[7]+.35,0,{tam:136});
{fim(n7,'lg7',7);[['📖','#ff4f86'],['🤝','#ffb000'],['🔎','#12b8a8']].forEach(([i,c],k)=>{const e=bloco(n7,[64+k*328,1030,296,270],c,`<div style="font:normal 100px/170px 'Noto Color Emoji';text-align:center">${i}</div><div style="${txt(70,'#fff')};text-align:center">${k+1}</div>`,'border-radius:48px');surge(e,T[7]+.7+k*.2,{y:200},.45)});comenta(n7,[64,1370,952,146],'Por qual vai começar?','Pela curiosidade 🔎',w(7,6)-.1)}
fecha([['n0',0],['n1',T[1]+.6],['n2',T[2]+.6],['n3',T[3]+.6],['n4',T[4]+.6],['n5',T[5]+.6],['n6',T[6]+.6],['n7',T[7]+.6]]);
