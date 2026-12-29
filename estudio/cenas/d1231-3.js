const lerp=(a,b,k)=>a+(b-a)*k,fase=(k,a,d)=>cl((k-a)/d),vis=(e,on)=>e.style.visibility=on?'visible':'hidden';
const plano=(z,cor,h='')=>{const e=document.createElement('div');e.style.cssText='position:absolute;inset:0;z-index:'+z+';background:'+cor+';visibility:hidden;overflow:hidden';e.innerHTML=h;box.append(e);return e};
const peca=(z,st,h='')=>{const e=document.createElement('div');e.style.cssText='position:absolute;z-index:'+z+';visibility:hidden;'+st;e.innerHTML=h;box.append(e);return e};
const CO=['#ff4f86','#ffb000','#12b8a8','#2f6bff','#8a1cf0'];
// passagem: os elementos cobrem tudo na metade (k=.5) e descobrem a proxima cena
const pas=(i,a,b,els,f,d=.7)=>{const t0=T[i]-d,t1=T[i]+.6;EXT.push(t=>{const k=(t-t0)/(t1-t0),on=k>0&&k<1;els.forEach(e=>vis(e,on));if(on)f(k)});troca(t0,t1,a,b,(k,x,y)=>{y.style.visibility=k>.5?'visible':'hidden'})};
const bloco=(m,r,cor,h,st='')=>caixa(m,'',r,`<div style="height:100%;border-radius:52px;background:${cor};box-shadow:0 36px 80px -16px #12004db0;overflow:hidden;${st}">${h}</div>`);
const txt=(s,c='#14104f')=>`font:800 ${s}px/1.12 PJ;letter-spacing:-.045em;color:${c}`;
const fim=(m,id,i,itens)=>{logo(m,id,{left:'90px',top:'560px',width:'900px'});montaLogo('#'+id,T[i]+.6,.45);const a=m.add('<div class="arr" style="top:900px">@turmou_escola</div>');surge(a,T[i]+1.6,{y:40},.5)};

const n0=mundo('n0','v'),n1=mundo('n1','c'),n2=mundo('n2','e'),n3=mundo('n3','r'),n4=mundo('n4','c'),n5=mundo('n5','e'),n6=mundo('n6','v'),n7=mundo('n7','c');
const pilula=(m,y,s,c='#fff',co='#14104f',fs=54)=>m.add(`<div style="position:absolute;left:64px;top:${y}px;width:952px;height:130px;border-radius:65px;background:${c};${txt(fs,co)};line-height:124px;text-align:center;box-shadow:0 26px 60px -14px #12004d90">${s}</div>`);
const selo=(m,x,y,s,c,fs=80)=>m.add(`<div style="position:absolute;left:${x}px;top:${y}px;padding:16px 40px 20px;border-radius:36px;background:${c};${txt(fs,'#fff')};white-space:nowrap;border:8px solid #fff;box-shadow:0 26px 50px -10px #1a005090;z-index:6">${s}</div>`);
const mesC=(m,r,nome,num,cor)=>bloco(m,r,'#fff',`<div style="height:170px;background:${cor};${txt(96,'#fff')};line-height:165px;text-align:center">${nome}</div><div class="nu" style="${txt(400,'#14104f')};line-height:${r[3]-170}px;text-align:center">${num}</div>`);
// 0. gancho: mes 12 com nome de dez
titulo(n0,'Mês 12 com<br><em>nome de “dez”?</em>',0,0,{tam:136});
{const c=mesC(n0,[154,620,772,800],'DEZEMBRO','12','#ff2f5e');tl.fromTo(c,{scale:.9},{scale:1,duration:.5,ease:'back.out(2.2)'},.1);tl.fromTo(c.querySelector('.nu'),{scale:1.25},{scale:1,duration:.4,immediateRender:false},w(0,6));
const s=selo(n0,560,1310,'Cadê o 10?','#8a1cf0',84);gsap.set(s,{opacity:0});tl.fromTo(s,{opacity:0,scale:2.4,rotation:25},{opacity:1,scale:1,rotation:7,duration:.4,ease:'back.out(1.8)',immediateRender:false},w(0,13)-.25);tremor(w(0,13)+.1,.7)}
// PASSAGEM 1: um pergaminho desenrola de cima para baixo
{const p=peca(20,'left:0;width:1080px;background:repeating-linear-gradient(#f6dfae 0 118px,#eccf93 118px 124px);box-shadow:inset 40px 0 60px #9a6a2050,inset -40px 0 60px #9a6a2050'),r=[0,1].map(()=>peca(21,'left:-30px;width:1140px;height:130px;border-radius:65px;background:linear-gradient(#d9a44a,#a8701f 60%,#7a4a10)'));
pas(1,'n0','n1',[p,...r],k=>{const a=k<.5?0:2100*io(.54,1,k),b=k<.5?2000*io(0,.46,k):2000;p.style.top=a+'px';p.style.height=Math.max(0,b-a)+'px';r[0].style.top=(a-100)+'px';r[1].style.top=(b-30)+'px'},.75)}
// 1. Roma: o ano comecava em marco
titulo(n1,'Em Roma, o ano<br><em>começava em março.</em>',T[1]+.35,0,{tam:100});
{const t=n1.add(`<svg viewBox="0 0 952 420" style="position:absolute;left:64px;top:560px;width:952px"><path d="M476 0L940 130H12Z" fill="#8a1cf0"/><rect x="40" y="130" width="872" height="50" fill="#b89cf0"/>${[0,1,2,3,4].map(i=>`<rect x="${80+i*186}" y="180" width="70" height="200" fill="#d9c8ff"/><rect x="${66+i*186}" y="180" width="98" height="28" rx="8" fill="#b89cf0"/>`).join('')}<rect x="20" y="380" width="912" height="40" rx="10" fill="#8a1cf0"/></svg>`);surge(t,T[1]+.35,{y:200},.6);
const c=bloco(n1,[154,1040,772,480],'#fff',`<div style="height:140px;background:#12b8a8;${txt(70,'#fff')};line-height:136px;text-align:center">1º mês do ano</div><div style="${txt(180)};line-height:340px;text-align:center">MARÇO</div>`);surge(c,w(1,9)-.1,{y:400,rotation:-6},.55);tremor(w(1,11),.5)}
// PASSAGEM 2: colunas romanas sobem
{const C=Array.from({length:6},(_,i)=>peca(20,`left:${i*180}px;top:0;width:181px;height:2100px;background:repeating-linear-gradient(90deg,#efe6ff 0 30px,#cbbcf0 30px 45px)`,'<i style="position:absolute;left:0;right:0;top:0;height:90px;background:#8a1cf0"></i><i style="position:absolute;left:10px;right:10px;top:90px;height:50px;background:#ffd23f"></i>'));
pas(2,'n1','n2',C,k=>C.forEach((e,i)=>{const o=Math.abs(i-2.5)*.025,y=k<.5?lerp(2000,-130,io(o,o+.38,k)):lerp(-130,-2150,io(.54+o,.9+o,k));e.style.transform=`translateY(${y}px)`}),.75)}
// 2. setembro era o setimo (Quintilis e Sextilis eram os nomes de julho e agosto)
titulo(n2,'Setembro era <em>o sétimo.</em>',T[2]+.35,0,{tam:144});
{const L=['Março','Abril','Maio','Junho','Quintilis <small style="font-size:36px;opacity:.6">(hoje julho)</small>','Sextilis <small style="font-size:36px;opacity:.6">(hoje agosto)</small>','Setembro'].map((s,i)=>{const e=bloco(n2,[64,540+i*138,952,120],'#fff',`<div style="display:flex;align-items:center;gap:36px;height:100%;padding:0 24px"><b style="flex:none;width:86px;height:86px;border-radius:26px;background:${CO[i%5]};${txt(52,'#fff')};line-height:84px;text-align:center">${i+1}</b><p style="${txt(60)};white-space:nowrap">${s}</p></div>`,'border-radius:40px');surge(e,T[2]+.35+i*.2,{x:-400,y:0},.4);return e});
tl.to(L[6].firstChild,{background:'#ffd23f',duration:.25},w(2,5));tl.fromTo(L[6],{scale:1.09},{scale:1.02,duration:.4,immediateRender:false},w(2,5)+.02);tremor(w(2,11),.5)}
// PASSAGEM 3: a roda dos meses gira e cresce
{const P=a=>`${(1200*Math.sin(a*Math.PI/6)).toFixed(0)} ${(-1200*Math.cos(a*Math.PI/6)).toFixed(0)}`,r=peca(20,'left:-660px;top:-240px;width:2400px;height:2400px',`<svg viewBox="-1200 -1200 2400 2400" style="width:2400px;height:2400px">${Array.from({length:12},(_,i)=>`<path d="M0 0L${P(i)}A1200 1200 0 0 1 ${P(i+1)}Z" fill="${CO[i%4]}"/><text transform="rotate(${i*30+15}) translate(0 -370)" text-anchor="middle" font-family="PJ" font-weight="800" font-size="90" fill="#fff">${'JAN FEV MAR ABR MAI JUN JUL AGO SET OUT NOV DEZ'.split(' ')[i]}</text>`).join('')}<circle r="130" fill="#fff"/></svg>`);
pas(3,'n2','n3',[r],k=>{const s=k<.5?io(0,.47,k):1-io(.53,1,k);r.style.transform=`rotate(${k*300}deg) scale(${s})`},.75)}
// 3. outubro, novembro, dezembro
titulo(n3,'Os nomes <em>são números.</em>',T[3]+.4,0,{tam:140});
{[['Outubro','octo = oito','8º',0,'#2f6bff'],['Novembro','novem = nove','9º',4,'#12b8a8'],['Dezembro','decem = dez','10º',9,'#ff2f5e']].forEach(([a,b,n,j,c],i)=>{const e=bloco(n3,[64,620+i*300,952,260],'#fff',`<div style="display:flex;align-items:center;gap:40px;height:100%;padding:0 34px"><b style="flex:none;width:200px;height:200px;border-radius:50px;background:${c};${txt(96,'#fff')};line-height:196px;text-align:center">${n}</b><div><p style="${txt(98)};white-space:nowrap">${a}</p><p style="${txt(48,'#6a58a8')};margin-top:18px">latim: ${b}</p></div></div>`);surge(e,j?w(3,j)-.15:T[3]+.45,{x:i%2?500:-500,y:0},.45);tremor(w(3,j)+.3,.3)})}
// PASSAGEM 4: uma sanfona se abre
{const S8=Array.from({length:8},(_,i)=>peca(20,`left:${i*135}px;top:0;width:136px;height:1920px;background:linear-gradient(90deg,${i%2?'#7a12d8,#b45cff':'#ff5f9a,#d81f6a'})`));
pas(4,'n3','n4',S8,k=>{const a=k<.5?io(0,.47,k):1,b=k<.5?0:io(.53,1,k);S8.forEach((e,i)=>{e.style.left=(i*135*a*(1-b)+1090*b)+'px';e.style.transform=`scaleX(${a*(1-b)})`;e.style.transformOrigin='0 0'})},.75)}
// 4. janeiro e fevereiro entram
titulo(n4,'Depois vieram <em>mais dois.</em>',T[4]+.35,0,{tam:138});
{const N='MAR ABR MAI JUN QUI SEX SET OUT NOV DEZ JAN FEV'.split(' ');N.forEach((s,i)=>{const nv=i>9,e=bloco(n4,[64+(i%3)*328,620+Math.floor(i/3)*200,296,170],nv?'#ff2f5e':'#fff',`<div style="${txt(84,nv?'#fff':'#14104f')};line-height:170px;text-align:center">${s}</div>`,'border-radius:40px');if(nv){const t=w(4,i==10?1:3)-.15;surge(e,t,{y:500,scale:2},.45);tremor(t+.35,.5)}else surge(e,T[4]+.35+i*.05,{scale:.3},.35)});
const c=pilula(n4,1420,'10 meses','#14104f','#fff',66);surge(c,T[4]+.9,{y:120},.4);EXT.push(t=>c.textContent=(t<w(4,1)+.2?10:t<w(4,3)+.2?11:12)+' meses')}
// PASSAGEM 5: fileiras de bandeirinhas descem
{const F=Array.from({length:9},(_,i)=>peca(20+8-i,`left:0;top:${i*240-40}px;width:1080px;height:420px`,`<svg viewBox="0 0 1080 420" style="width:1080px;height:420px"><rect width="1080" height="250" fill="${CO[i%5]}"/>${Array.from({length:6},(_,k)=>`<path d="M${k*180} 249H${k*180+180}L${k*180+90} 410Z" fill="${CO[i%5]}"/>`).join('')}<path d="M0 14H1080" stroke="#fff" stroke-width="12"/></svg>`));
pas(5,'n4','n5',F,k=>F.forEach((e,i)=>{const o=(8-i)*.018,y=k<.5?-2300*(1-io(o,o+.33,k)):2300*io(.53+o,.83+o,k);e.style.transform=`translateY(${y}px)`}),.75)}
// 5. o numero muda, o nome fica
titulo(n5,'O lugar mudou,<br><em>o nome ficou.</em>',T[5]+.35,0,{tam:120});
{const i1=pilula(n5,560,'Ano começando em março','#fff','#14104f',54);surge(i1,T[5]+.35,{y:-100},.4);tl.to(i1,{opacity:0,duration:.2},w(5,8)-.3);const i2=pilula(n5,560,'Ano começando em janeiro','#ffd23f','#14104f',54);surge(i2,w(5,8)-.15,{y:-100},.4);
const c=mesC(n5,[154,750,772,740],'DEZEMBRO','10º','#ff2f5e'),nu=c.querySelector('.nu');nu.style.fontSize='330px';surge(c,T[5]+.45,{y:300},.5);const a=w(5,8);tl.to(nu,{rotationX:90,duration:.18,ease:'power2.in'},a);tl.to(nu,{rotationX:0,duration:.25,ease:'back.out(2)'},a+.2);EXT.push(t=>nu.textContent=t<a+.19?'10º':'12º');tremor(a+.4,.6);
const s=selo(n5,470,1420,'mesmo nome!','#8a1cf0',68);gsap.set(s,{opacity:0});tl.fromTo(s,{opacity:0,scale:2.4},{opacity:1,scale:1,rotation:-6,duration:.35,immediateRender:false},w(5,11))}
// PASSAGEM 6: uma lousa desliza por cima
{const l=peca(20,'left:-60px;top:-40px;width:1200px;height:2000px;background:#14704f;border:40px solid #c58a4a;border-radius:40px',`<div style="position:absolute;left:0;right:0;top:760px;text-align:center;font:700 200px/1.1 Mao,cursive;color:#fff;transform:rotate(-6deg)">Quiz!</div>`);
pas(6,'n5','n6',[l],k=>{const x=k<.5?1250*(1-io(0,.46,k)):-1280*io(.54,1,k);l.style.transform=`translateX(${x}px)`},.75)}
// 6. quiz ao vivo
titulo(n6,'Desafie a turma <em>no quiz ao vivo.</em>',T[6]+.4,0,{tam:116});
{const f=fone(n6,['quiz1','quiz2'],{x:228,y:540,scale:1.45});tl.fromTo(f.e,{y:2000,rotation:-8},{y:540,rotation:0,duration:.9,ease:'power4.out',immediateRender:false},T[6]+.3);tl.set(f.e,{y:2000},0);f.brota('quiz2',[195,620],w(6,9));
[['LU','#12b8a8',40,760],['AN','#ff4f86',870,900],['JP','#ffb000',30,1180],['BI','#2f6bff',880,1300]].forEach(([s,c,x,y],i)=>{const e=n6.add(`<div style="position:absolute;left:${x}px;top:${y}px;width:170px;height:170px;border-radius:50%;background:${c};border:9px solid #fff;color:#fff;font:800 66px/150px PJ;text-align:center;box-shadow:0 26px 50px #1a005090;z-index:5">${s}</div>`);surge(e,w(6,10)+i*.18,{scale:.1,y:0,x:x<500?-200:200},.5)})}
// PASSAGEM 7: uma pipa gigante cruza a tela
{const p=peca(20,'left:-1060px;top:-640px;width:3200px;height:3200px','<svg viewBox="0 0 3200 3200" style="width:3200px;height:3200px"><path d="M1600 0L3200 1600H1600Z" fill="#ff4f86"/><path d="M3200 1600L1600 3200V1600Z" fill="#2f6bff"/><path d="M1600 3200L0 1600H1600Z" fill="#ffb000"/><path d="M0 1600L1600 0V1600Z" fill="#12b8a8"/><path d="M1600 0V3200M0 1600H3200" stroke="#fff" stroke-width="30"/></svg>');
pas(7,'n6','n7',[p],k=>{const s=k<.5?io(0,.47,k):1,x=k<.5?0:2300*io(.53,1,k);p.style.transform=`translate(${x}px,${-x}px) rotate(${-90*(1-s)+(x/60)}deg) scale(${s*1.08})`},.75)}
// 7. pergunta final
titulo(n7,'Você já <em>sabia disso?</em>',T[7]+.35,0,{tam:150});
{fim(n7,'lg7',7);[['Já sabia 😎','#12b8a8'],['Nem imaginava 😮','#ff4f86']].forEach(([q,c],i)=>{const e=bloco(n7,[64,1020+i*160,952,136],c,`<div style="${txt(60,'#fff')};line-height:136px;text-align:center">${q}</div>`);surge(e,T[7]+.8+i*.25,{x:i?500:-500,y:0},.45)});comenta(n7,[64,1370,952,146],'Você já sabia disso?','Nem imaginava 😮',w(7,5)-.1)}
fecha([['n0',0],['n1',T[1]+.6],['n2',T[2]+.6],['n3',T[3]+.6],['n4',T[4]+.6],['n5',T[5]+.6],['n6',T[6]+.6],['n7',T[7]+.6]]);
