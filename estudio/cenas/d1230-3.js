const lerp=(a,b,k)=>a+(b-a)*k,fase=(k,a,d)=>cl((k-a)/d),vis=(e,on)=>e.style.visibility=on?'visible':'hidden';
const plano=(z,cor,h='')=>{const e=document.createElement('div');e.style.cssText='position:absolute;inset:0;z-index:'+z+';background:'+cor+';visibility:hidden;overflow:hidden';e.innerHTML=h;box.append(e);return e};
const peca=(z,st,h='')=>{const e=document.createElement('div');e.style.cssText='position:absolute;z-index:'+z+';visibility:hidden;'+st;e.innerHTML=h;box.append(e);return e};
const CO=['#ff4f86','#ffb000','#12b8a8','#2f6bff','#8a1cf0'];
// passagem: os elementos cobrem tudo na metade (k=.5) e descobrem a proxima cena
const pas=(i,a,b,els,f,d=.7)=>{const t0=T[i]-d,t1=T[i]+.6;EXT.push(t=>{const k=(t-t0)/(t1-t0),on=k>0&&k<1;els.forEach(e=>vis(e,on));if(on)f(k)});troca(t0,t1,a,b,(k,x,y)=>{y.style.visibility=k>.5?'visible':'hidden'})};
const bloco=(m,r,cor,h,st='')=>caixa(m,'',r,`<div style="height:100%;border-radius:52px;background:${cor};box-shadow:0 36px 80px -16px #12004db0;overflow:hidden;${st}">${h}</div>`);
const txt=(s,c='#14104f')=>`font:800 ${s}px/1.12 PJ;letter-spacing:-.045em;color:${c}`;
const fim=(m,id,i,itens)=>{logo(m,id,{left:'90px',top:'560px',width:'900px'});montaLogo('#'+id,T[i]+.6,.45);const a=m.add('<div class="arr" style="top:900px">@turmou_escola</div>');surge(a,T[i]+1.6,{y:40},.5)};

const n0=mundo('n0','r'),n1=mundo('n1','c'),n2=mundo('n2','e'),n3=mundo('n3','v'),n4=mundo('n4','c'),n5=mundo('n5','r'),n6=mundo('n6','e'),n7=mundo('n7','c');
const gente=(m,y,t,esc=1)=>['AN','LU','BI','JP','CA','RA'].map((s,i)=>{const e=m.add(`<div style="position:absolute;left:${84+(i%3)*336}px;top:${y+Math.floor(i/3)*310}px;width:240px;height:240px;border-radius:50%;background:${CO[i%5]};border:11px solid #fff;color:#fff;font:800 90px/218px PJ;text-align:center;box-shadow:0 30px 60px -10px #1a005090">${s}</div>`);t?surge(e,t+i*.07,{scale:.3,y:60},.45):tl.fromTo(e,{scale:.84},{scale:1,duration:.5,ease:'back.out(2.5)'},.1+i*.07);return e});
const balao=(m,x,y,s,cor='#fff',co='#14104f',fs=80)=>m.add(`<div style="position:absolute;left:${x}px;top:${y}px;padding:12px 34px 18px;border-radius:50px 50px 50px 10px;background:${cor};${txt(fs,co)};white-space:nowrap;box-shadow:0 20px 40px -8px #1a005080;z-index:4">${s}</div>`);
// 0. gancho: a duvida presa
titulo(n0,'Ficou com dúvida <em>e não perguntou?</em>',0,0,{tam:124});
{const g=gente(n0,830,0);gsap.set(g[4],{zIndex:3});const q=balao(n0,340,620,'?','#ffd23f','#14104f',170);q.style.padding='10px 150px 24px';surge(q,.3,{scale:.2},.5);
tl.to(q,{scale:1.12,duration:.2,yoyo:true,repeat:1},w(0,5));tl.to(q,{y:520,x:-10,scale:.3,opacity:0,duration:.7,ease:'power3.in'},w(0,7));tl.to(g[4],{scale:.82,duration:.3},w(0,7)+.6);
const p=n0.add('<div style="position:absolute;left:64px;top:1440px;width:952px;height:110px;border-radius:55px;background:#fff;'+txt(52)+';line-height:104px;text-align:center">“Depois eu vejo…”</div>');surge(p,w(0,9),{y:160},.5)}
// PASSAGEM 1: lapis gigantes sobem
{const L=Array.from({length:6},(_,i)=>peca(20+i,`left:${i*180}px;top:0;width:182px;height:2600px`,`<svg viewBox="0 0 182 2600" style="width:182px;height:2600px"><path d="M91 0L182 260H0Z" fill="#ffe3bd"/><path d="M91 0L122 90H60Z" fill="#14104f"/><rect y="258" width="182" height="2342" fill="${CO[i%5]}"/><rect x="60" y="258" width="62" height="2342" fill="#ffffff30"/></svg>`));
pas(1,'n0','n1',L,k=>L.forEach((e,i)=>{const o=(i%3)*.04+i*.008,y=k<.52?lerp(1940,-280,io(o,o+.38,k)):lerp(-280,-2650,io(.52+o,.86+o,k));e.style.transform=`translateY(${y}px)`}))}
// 1. todo mundo entendeu?
titulo(n1,'“Todo mundo <em>entendeu?”</em>',T[1]+.35,0,{tam:128});
{const q=bloco(n1,[64,540,952,240],'#14533c','<div style="font:700 76px/240px Mao,cursive;color:#fff;text-align:center">Alguma dúvida?</div>','border:18px solid #c58a4a');surge(q,T[1]+.35,{y:-200},.5);const g=gente(n1,900,T[1]+.5);const s=g.map((_,i)=>{const b=balao(n1,150+(i%3)*336,830+Math.floor(i/3)*310,'sim','#14104f','#fff',48);surge(b,w(1,8)+i*.09,{scale:.3,y:30},.35);return b});
g.forEach((e,i)=>{for(let k=0;k<3;k++)tl.to(e,{y:34,duration:.17,yoyo:true,repeat:1,ease:'sine.inOut'},w(1,9)+k*.36+i*.03)})}
// PASSAGEM 2: portas de elevador
{const P=[0,1].map(i=>peca(20,`left:${i*540}px;top:0;width:541px;height:1920px;background:linear-gradient(${i?270:90}deg,#8f86c8,#e4e0ff 60%,#b3aadd);box-shadow:inset 0 0 0 16px #5d549a`,`<i style="position:absolute;${i?'left':'right'}:40px;top:820px;width:34px;height:280px;border-radius:17px;background:#5d549a"></i>`));
pas(2,'n1','n2',P,k=>{const f=k<.5?io(0,.46,k):1-io(.54,1,k);P[0].style.transform=`translateX(${-545*(1-f)}px)`;P[1].style.transform=`translateX(${545*(1-f)}px)`});tremor(T[2]-.05,.4)}
// 2. muita gente tambem travou
titulo(n2,'Outros também <em>podem ter travado.</em>',T[2]+.35,0,{tam:116});
{const g=gente(n2,820,T[2]+.4);[0,1,2,3,4,5].forEach((i,k)=>{const b=balao(n2,230+(i%3)*336,750+Math.floor(i/3)*310,'?','#ffd23f','#14104f',84);surge(b,w(2,5)+[0,.5,.25,.9,.7,1.1][i],{scale:.1,y:60},.4)});
const f=n2.add('<div style="position:absolute;left:64px;top:1410px;width:952px;height:130px;border-radius:65px;background:#fff;'+txt(54)+';line-height:124px;text-align:center">Alguém precisa começar</div>');surge(f,w(2,8),{y:160},.5)}
// PASSAGEM 3: uma lupa cresce e o vidro vira a proxima cena
{const l=peca(20,'left:240px;top:660px;width:600px;height:600px','<svg viewBox="0 0 600 600" style="width:600px;height:600px;overflow:visible"><path d="M450 450L640 640" stroke="#ffb000" stroke-width="100" stroke-linecap="round"/><circle cx="300" cy="300" r="260" fill="#ffd23f" stroke="#fff" stroke-width="56"/></svg>');
pas(3,'n2','n3',[l],k=>{const s=k<.5?6*io(0,.5,k):6*(1-io(.5,1,k));l.style.transform=`rotate(${-40*(1-sm(0,.5,k))+40*sm(.5,1,k)}deg) scale(${s})`})}
// 3. anota na hora
titulo(n3,'Anote a dúvida<br><em>na hora.</em>',T[3]+.4,0,{tam:136});
{const f=folha(n3,[64,620,952,900],{tam:60,tit:'Minhas dúvidas',linhas:['Por que o sinal muda','quando passa o número','para o outro lado?','','(do jeito que veio!)'],des:''});surge(f,T[3]+.35,{y:300,rotation:5},.6);const s=$$('.txt s',f);s.forEach((e,i)=>{gsap.set(e,{display:'inline-block',clipPath:'inset(0 100% 0 0)'});tl.to(e,{clipPath:'inset(-10% 0% -10% 0)',duration:.6,ease:'none'},w(3,i<3?2:7)+(i<3?i*.55:0))})}
// PASSAGEM 4: pecas de quebra-cabeca se encaixam
{const Q=Array.from({length:12},(_,i)=>{const x=(i%3)*360,y=Math.floor(i/3)*480,c=CO[((i%3)+Math.floor(i/3)*2)%5];return peca(20+i,`left:${x}px;top:${y}px;width:362px;height:482px;background:${c};border-radius:14px`,`<i style="position:absolute;left:131px;top:-44px;width:100px;height:100px;border-radius:50%;background:${c}"></i><i style="position:absolute;left:316px;top:190px;width:100px;height:100px;border-radius:50%;background:${c}"></i>`)});
pas(4,'n3','n4',Q,k=>Q.forEach((e,i)=>{const o=((i*5)%12)*.015,a=io(o,o+.3,k),b=io(.54+o,.82+o,k),d=i%2?1:-1;e.style.transform=`translate(${d*1300*(1-a)-d*1300*b}px,${((i%4)-1.5)*120*(1-a+b)}px) rotate(${d*30*(1-a+b)}deg)`}))}
// 4. onde travou
titulo(n4,'Mostre onde <em>você travou.</em>',T[4]+.35,0,{tam:136});
{[['2x + 6 = 10','#14104f'],['2x = 10 − 6','#14104f'],['2x = 4','#14104f'],['x = ?','#14104f']].forEach(([s],i)=>{const e=bloco(n4,[64,600+i*220,952,188],'#fff',`<div class="in" style="display:flex;align-items:center;height:100%;padding:0 48px;${txt(84)};white-space:nowrap">${s}${i==1?'<b class="tr" style="margin-left:auto;font:800 46px PJ;background:#ff2f5e;color:#fff;border-radius:40px;padding:18px 30px">travei aqui</b>':''}</div>`);surge(e,T[4]+.4+i*.22,{x:i%2?400:-400,y:0},.45);if(i==1){const t=e.querySelector('.tr'),z=w(4,6)-.2;gsap.set(t,{opacity:0});tl.fromTo(t,{opacity:0,scale:2.4},{opacity:1,scale:1,duration:.3,immediateRender:false},z);tl.to(e.firstChild,{background:'#ffe23a',scale:1.05,duration:.35},z);tremor(z+.3,.5)}})}
// PASSAGEM 5: degraus sobem em escada
{const E=Array.from({length:8},(_,i)=>peca(20,`left:0;top:${i*240}px;width:1080px;height:242px;background:${['#8a1cf0','#2f6bff','#12b8a8','#ffb000'][i%4]};box-shadow:inset 0 14px 0 #ffffff50`));
pas(5,'n4','n5',E,k=>E.forEach((e,i)=>{const o=(7-i)*.025,a=io(o,o+.3,k),b=io(.54+o,.8+o,k);e.style.transform=`translateX(${-1090*(1-a)+1090*b}px)`}))}
// 5. do seu jeito
titulo(n5,'Pergunte <em>do seu jeito.</em>',T[5]+.4,0,{tam:150});
{[['No fim da aula','sem a sala toda olhando','#ff4f86',0],['Para um colega','que já entendeu','#2f6bff',5]].forEach(([a,b,c,j],i)=>{const e=bloco(n5,[64,660+i*420,952,360],'#fff',`<div style="height:100%;border-left:44px solid ${c};padding:80px 56px"><p style="${txt(92)}">${a}</p><p style="${txt(52,'#6a58a8')};margin-top:28px">${b}</p></div>`);surge(e,i?w(5,5):T[5]+.45,{x:i?500:-500,y:0},.5)});const o=n5.add('<div style="position:absolute;left:465px;top:965px;width:150px;height:150px;border-radius:50%;background:#ffd23f;'+txt(60)+';line-height:145px;text-align:center;z-index:5;box-shadow:0 20px 40px #1a005070">ou</div>');surge(o,w(5,5),{scale:.2,y:0},.45)}
// PASSAGEM 6: um leque se abre
{const R=Array.from({length:9},(_,i)=>peca(20+i,`left:-1700px;top:-400px;width:5000px;height:5000px`));R.forEach((e,i)=>{e.style.left='-1960px';e.style.top='-230px'});
pas(6,'n5','n6',R,k=>R.forEach((e,i)=>{const a0=i*10,a1=a0+10.6,g=k<.5?io(0,.48,k):1,h=k<.5?0:io(.52,1,k),p=q=>{const r=q*Math.PI/180;return`${(2500+2460*Math.sin(r)).toFixed(0)}px ${(2500-2460*Math.cos(r)).toFixed(0)}px`};const lo=Math.max(a0*g,90*h),hi=Math.max(a1*g,90*h);e.style.background=CO[i%5];e.style.clipPath=hi-lo<.2?'circle(0px)':`polygon(2500px 2500px,${p(lo)},${p((lo+hi)/2)},${p(hi)})`}))}
// 6. duvidas no Turmou
titulo(n6,'No Turmou tem <em>espaço de dúvidas.</em>',T[6]+.4,0,{tam:112});
{const f=fone(n6,['duvidas'],{x:228,y:540,scale:1.45});tl.fromTo(f.e,{y:2000,rotation:-8},{y:540,rotation:0,duration:.9,ease:'power4.out',immediateRender:false},T[6]+.3);tl.set(f.e,{y:2000},0);
[['Perguntar','#ff4f86',40,1330,10],['Responder','#12b8a8',640,1420,13]].forEach(([s,c,x,y,j])=>{const b=balao(n6,x,y,s,c,'#fff',60);surge(b,w(6,j)-.1,{scale:.2,y:80},.45)})}
// PASSAGEM 7: bolhas sobem e estouram
{const P=[[540,960,1300],[150,250,420],[930,300,420],[150,1650,420],[930,1650,420],[120,960,330],[960,960,330],[540,200,330],[540,1750,330]],N=P.map(([x,y,r],i)=>peca(29-i,`left:${x-r}px;top:${y-r}px;width:${2*r}px;height:${2*r}px;border-radius:50%;background:radial-gradient(circle at 32% 28%,#ffffffd0 0 6%,${CO[i%5]} 22%);border:8px solid #fff`));
pas(7,'n6','n7',N,k=>N.forEach((e,i)=>{const a=io(i*.02,.34+i*.02,k),b=io(.54+i*.025,.76+i*.025,k);e.style.transform=`translateY(${900*(1-a)}px) scale(${a*(1-b)})`}),.65)}
// 7. pergunta final
titulo(n7,'Qual matéria <em>te trava?</em>',T[7]+.35,0,{tam:150});
{fim(n7,'lg7',7);['Matemática','Física','Português','Química'].forEach((s,i)=>{const e=bloco(n7,[64+(i%2)*486,1020+(i>>1)*160,466,136],CO[i],`<div style="${txt(58,'#fff')};line-height:136px;text-align:center">${s}</div>`);surge(e,T[7]+.8+i*.2,{scale:.3,y:100},.45)});comenta(n7,[64,1370,952,146],'Qual matéria te trava?','Matemática, socorro 😅',w(7,8)-.1)}
fecha([['n0',0],['n1',T[1]+.6],['n2',T[2]+.6],['n3',T[3]+.6],['n4',T[4]+.6],['n5',T[5]+.6],['n6',T[6]+.6],['n7',T[7]+.6]]);
