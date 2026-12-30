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
// pergunta: frase com lacuna, duas opcoes e contagem na pausa
const pergunta=(m,i,n,frase,ops,tOp,fimFala)=>{titulo(m,`Pegadinha <em>${n}</em>`,T[i]+.35,0,{tam:140});
const c=bloco(m,[64,500,952,430],'#fff',`<div style="display:flex;align-items:center;justify-content:center;height:100%;text-align:center;${txt(92)};line-height:1.3"><p>${frase.replace('_','<span style="display:inline-block;width:260px;height:96px;border-radius:24px;border:7px dashed #8a4bff;vertical-align:-18px"></span>')}</p></div>`);surge(c,T[i]+.4,{y:300},.5);
ops.forEach((s,k)=>{const e=bloco(m,[64+k*496,990,456,240],['#ff4f86','#2f6bff'][k],`<div style="${txt(s.length>5?94:130,'#fff')};line-height:236px;text-align:center;white-space:nowrap">${s}</div>`);surge(e,tOp+k*.25,{x:k?500:-500,y:0},.45)});
const z=m.add(`<div style="position:absolute;left:430px;top:1300px;width:220px;height:220px;border-radius:50%;background:#ffd23f;border:12px solid #fff;${txt(130)};line-height:192px;text-align:center;box-shadow:0 26px 60px -10px #1a005090"></div>`),a=fimFala,b=T[i+1]-.3;gsap.set(z,{opacity:0});tl.to(z,{opacity:1,duration:.15},a-.1);EXT.push(t=>{const k=cl((t-a)/(b-a),0,.999);z.textContent=3-Math.floor(k*3);z.style.scale=t>a&&t<b?1+.18*(1-(k*3%1)):1})};
// resposta: opcao certa em verde e a explicacao em duas caixas
const resposta=(m,i,certa,frase,regras,t1,t2)=>{titulo(m,`Resposta: <em>${certa}</em>`,T[i]+.35,0,{tam:certa.length>5?108:130});
const c=bloco(m,[64,500,952,330],'#12a66a',`<div style="display:flex;align-items:center;justify-content:center;height:100%;padding:0 40px;text-align:center;${txt(84,'#fff')};line-height:1.25"><p>${frase}</p></div>`);surge(c,T[i]+.4,{scale:.5},.5);tremor(T[i]+.8,.4);
regras.forEach(([a,b,cor],k)=>{const e=bloco(m,[64,900+k*320,952,280],'#fff',`<div style="height:120px;background:${cor};${txt(66,'#fff')};line-height:116px;text-align:center">${a}</div><div style="${txt(54)};line-height:160px;text-align:center;white-space:nowrap">${b}</div>`);surge(e,k?t2:t1,{x:k?500:-500,y:0},.45)})};
// 0. gancho
titulo(n0,'Você escreve<br><em>certo?</em>',0,0,{tam:132});
{[['mas ou mais?','#ff4f86',-3],['a ou há?','#ffb000',2.5],['porque ou por que?','#12b8a8',-2]].forEach(([s,c,r],i)=>{const e=bloco(n0,[84,640+i*290,912,240],c,`<div style="${txt(i==2?78:104,'#fff')};line-height:236px;text-align:center;white-space:nowrap">${s}</div>`);gsap.set(e,{rotation:r});tl.fromTo(e,{scale:.86},{scale:1,duration:.5,ease:'back.out(2.5)'},.1+i*.2);const q=w(0,5)+i*.25;tl.to(e,{scale:1.07,duration:.18,yoyo:true,repeat:1},q)});carimba(selo(n0,560,1466,'3 pegadinhas','#ff2f5e',60),w(0,4)-.1,7)}
// PASSAGEM 1: um corretivo passa e deixa tudo branco
{const f=[0,1,2,3].map(i=>peca(20,`left:-40px;top:${i*480-10}px;width:1160px;height:500px;background:#fbfaf4;border-radius:40px;box-shadow:0 0 40px #0003`)),m=peca(21,'left:0;top:0;width:260px;height:300px','<div style="width:260px;height:300px;border-radius:60px;background:#2f6bff;border:14px solid #fff;box-shadow:0 20px 50px #0006"></div>');
pas(1,'n0','n1',[...f,m],k=>{f.forEach((e,i)=>{const o=i*.05,a=k<.5?io(o,o+.3,k):1,b=k<.5?0:io(.53+o,.83+o,k),d=i%2;e.style.transformOrigin=(d?(k<.5?'100%':'0'):(k<.5?'0':'100%'))+' 50%';e.style.transform=`scaleX(${a*(1-b)})`});const q=cl(k/.9)*4,i=Math.min(3,q|0),x=q%1;m.style.transform=`translate(${(i%2?1-x:x)*1200-130}px,${i*480+90}px)`},.75)}
// 1. mas ou mais
pergunta(n1,1,1,'Estudei muito, _<br>não caiu na prova.',['mas','mais'],w(1,7)-.1,S[1].at(-1)[2]+.05);
// PASSAGEM 2: letras gigantes caem e enchem a tela
{const L=Array.from({length:20},(_,i)=>peca(20,`left:${(i%4)*270-5}px;top:${Math.floor(i/4)*384}px;width:280px;height:394px;background:${CO[(i+Math.floor(i/4))%5]};border-radius:30px;${txt(230,'#fff')};line-height:390px;text-align:center`,'MAISÇÃOHÊBQRZXPLUGEF'[i]));
pas(2,'n1','n2',L,k=>L.forEach((e,i)=>{const o=(4-Math.floor(i/4))*.035+(i%4)*.012,y=k<.5?-2300*(1-io(o,o+.27,k)):2200*io(.53+o,.8+o,k);e.style.transform=`translateY(${y}px)`}),.75)}
// 2. resposta 1
resposta(n2,2,'mas','Estudei muito, <b style="color:#ffe23a">mas</b><br>não caiu na prova.',[['mas = porém','liga ideias contrárias','#8a1cf0'],['mais = quantidade','“quero mais um”','#2f6bff']],w(2,3),w(2,10));
// PASSAGEM 3: uma ampulheta vira
{const a=peca(20,'left:0;top:0;width:1080px;height:1920px','<svg viewBox="0 0 1080 1920" style="width:1080px;height:1920px;overflow:visible"><g class="g"><path d="M-500 -700H1580L560 960L1580 2620H-500L520 960Z" fill="#ffb000"/><path d="M-500 -700H1580M-500 2620H1580" stroke="#fff" stroke-width="90"/></g></svg>'),g=a.querySelector('.g');
pas(3,'n2','n3',[a],k=>{const s=k<.5?io(0,.47,k):1-io(.53,1,k),gira=180*io(.3,.7,k),f=1+2.4*io(.3,.47,k)*(1-io(.53,.7,k));g.setAttribute('transform',`translate(540 960) rotate(${gira}) scale(${s*f}) translate(-540 -960)`)},.75)}
// 3. a ou ha
pergunta(n3,3,2,'Moro aqui _<br>dois anos.',['a','há'],w(3,6)-.1,S[3].at(-1)[2]+.05);
// PASSAGEM 4: cortinas de teatro fecham e abrem
{const C=[0,1].map(i=>peca(20,`${i?'right':'left'}:0;top:0;width:560px;height:1920px;background:repeating-linear-gradient(90deg,#d81f6a 0 60px,#a10f4c 100px,#d81f6a 140px);box-shadow:0 0 60px #0008`));
pas(4,'n3','n4',C,k=>C.forEach((e,i)=>{const a=k<.5?io(0,.46,k):1-io(.54,1,k);e.style.transform=`translateX(${(i?1:-1)*(1-a)*580}px)`}),.75)}
// 4. resposta 2
resposta(n4,4,'há','Moro aqui <b style="color:#ffe23a">há</b><br>dois anos.',[['há = tempo que passou','vem do verbo haver','#8a1cf0'],['a = tempo que virá','“daqui a dois anos”','#2f6bff']],w(4,3),w(4,9));
// PASSAGEM 5: uma balanca pende e despeja as cores
{const p=['#2f6bff','#8a1cf0'].map((c,i)=>peca(20+i,`left:-460px;top:0;width:2000px;height:2700px;background:${c};border-top:30px solid #ffd23f`));
pas(5,'n4','n5',p,k=>p.forEach((e,i)=>{const o=i*.05,y=k<.5?lerp(2100,-260,io(o,o+.42,k)):lerp(-260,-3000,io(.53+o*.5,.96+o*.5,k)),r=(i?-1:1)*14*Math.cos(k*Math.PI*3)*Math.abs(k-.5)*2;e.style.transform=`translateY(${y}px) rotate(${r}deg)`}),.75)}
// 5. porque ou por que
pergunta(n5,5,3,'Não sei _<br>ela saiu.',['porque','por que'],w(5,7)-.1,S[5].at(-1)[2]+.05);
// PASSAGEM 6: uma virgula gigante cresce e toma a tela
{const v=peca(20,'left:240px;top:560px;width:600px;height:800px','<svg viewBox="0 0 300 400" style="width:600px;height:800px;overflow:visible"><path d="M150 40C225 40 270 95 270 165C270 265 190 350 70 385L55 345C120 315 165 275 175 250C105 270 40 225 40 150C40 90 85 40 150 40Z" fill="#ffd23f"/></svg>');
pas(6,'n5','n6',[v],k=>{const s=k<.5?14*io(0,.47,k)**2:14*(1-io(.53,1,k))**2;v.style.transformOrigin='50% 36%';v.style.transform=`rotate(${k*120-60}deg) scale(${s})`},.75)}
// 6. resposta 3
resposta(n6,6,'por que','Não sei <b style="color:#ffe23a">por que</b><br>ela saiu.',[['por que = por qual motivo','“por qual motivo ela saiu”','#8a1cf0'],['porque = explicação','“saiu porque quis”','#2f6bff']],w(6,6)-.1,w(6,11));
// PASSAGEM 7: um holofote fecha e abre
{const p=peca(20,'inset:0');
pas(7,'n6','n7',[p],k=>{const r=k<.5?1200*(1-io(0,.45,k)):1200*io(.55,1,k);p.style.background=`radial-gradient(circle at 540px 960px,transparent ${r}px,#ffd23f ${r+1}px ${r+40}px,#14104f ${r+41}px)`},.75)}
// 7. pergunta final
titulo(n7,'Quantas você<br><em>acertou?</em>',T[7]+.35,0,{tam:150});
{fim(n7,'lg7',7);['0','1','2','3'].forEach((s,k)=>{const e=bloco(n7,[64+k*244,1050,220,220],CO[k],`<div style="${txt(130,'#fff')};line-height:216px;text-align:center">${s}</div>`,'border-radius:56px');surge(e,T[7]+.6+k*.18,{scale:.2,y:120},.45)});comenta(n7,[64,1370,952,146],'Quantas você acertou?','Acertei as 3! 😎',w(7,3)-.1)}
fecha([['n0',0],['n1',T[1]+.6],['n2',T[2]+.6],['n3',T[3]+.6],['n4',T[4]+.6],['n5',T[5]+.6],['n6',T[6]+.6],['n7',T[7]+.6]]);
