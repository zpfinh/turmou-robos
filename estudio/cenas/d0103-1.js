const n0=mundo('n0','v'),n1=mundo('n1','c'),n2=mundo('n2','e'),n3=mundo('n3','r'),n4=mundo('n4','c'),n5=mundo('n5','e'),n6=mundo('n6','v'),n7=mundo('n7','c');
const lerp=(a,b,k)=>a+(b-a)*k,vis=(e,on)=>e.style.visibility=on?'visible':'hidden';
const peca=(z,st,h='')=>{const e=document.createElement('div');e.style.cssText='position:absolute;z-index:'+z+';visibility:hidden;'+st;e.innerHTML=h;box.append(e);return e};
const CO=['#ff4f86','#ffb000','#12b8a8','#2f6bff','#8a1cf0'];
// passagem: os elementos cobrem tudo na metade (k=.5) e descobrem a proxima cena
const pas=(i,a,b,els,f,d=.75)=>{const t0=T[i]-d,t1=T[i]+.6;EXT.push(t=>{const k=(t-t0)/(t1-t0),on=k>0&&k<1;els.forEach(e=>vis(e,on));if(on)f(k)});troca(t0,t1,a,b,(k,x,y)=>{y.style.visibility=k>.5?'visible':'hidden'})};
const txt=(s,c='#14104f')=>`font:800 ${s}px/1.12 PJ;letter-spacing:-.045em;color:${c}`;
const bloco=(m,r,cor,h,st='')=>caixa(m,'',r,`<div style="height:100%;border-radius:52px;background:${cor};box-shadow:0 36px 80px -16px #12004db0;overflow:hidden;${st}">${h}</div>`);
const num=(m,x,y,a,h,s,cor,co='#fff',fs=100)=>bloco(m,[x,y,a,h],cor,`<div style="${txt(fs,co)};line-height:${h-8}px;text-align:center;white-space:nowrap">${s}</div>`);
const pilula=(m,y,s,c="#fff",co="#14104f",fs=54,h=130)=>m.add(`<div style="position:absolute;left:64px;top:${y}px;width:952px;height:${h}px;border-radius:${h/2}px;background:${c};${txt(fs,co)};line-height:${h-6}px;text-align:center;white-space:nowrap;box-shadow:0 26px 60px -14px #12004d90">${s}</div>`);
const selo=(m,x,y,s,c,fs=80)=>m.add(`<div style="position:absolute;left:${x}px;top:${y}px;padding:16px 40px 20px;border-radius:36px;background:${c};${txt(fs,"#fff")};white-space:nowrap;border:8px solid #fff;box-shadow:0 26px 50px -10px #1a005090;z-index:6">${s}</div>`);
const carimba=(e,t,r=-6)=>{gsap.set(e,{opacity:0});tl.fromTo(e,{opacity:0,scale:2.4,rotation:25},{opacity:1,scale:1,rotation:r,duration:.4,ease:"back.out(1.8)",immediateRender:false},t);tremor(t+.3,.5)};
const bola=(m,x,y,d,c,h,fs=90)=>m.add(`<div style="position:absolute;left:${x}px;top:${y}px;width:${d}px;height:${d}px;border-radius:50%;background:${c};border:9px solid #fff;${txt(fs,'#fff')};line-height:${d-18}px;text-align:center;box-shadow:0 26px 50px #1a005090;z-index:5">${h}</div>`);
const fim=(m,id,i)=>{logo(m,id,{left:'90px',top:'560px',width:'900px'});montaLogo('#'+id,T[i]+.6,.45);const a=m.add('<div class="arr" style="top:900px">@turmou_escola</div>');surge(a,T[i]+1.6,{y:40},.5)};
const circ=(c,h='',s=600)=>peca(20,`left:${540-s/2}px;top:${960-s/2}px;width:${s}px;height:${s}px`,`<svg viewBox="-100 -100 200 200" style="width:${s}px;height:${s}px;overflow:visible"><circle r="100" fill="${c}"/>${h}</svg>`);
const cresce=(k)=>k<.5?io(0,.47,k)**1.5:(1-io(.53,1,k))**1.5;
// 0. gancho
titulo(n0,'Frio na barriga<br><em>pra apresentar?</em>',0,0,{tam:128});
{const q=bloco(n0,[64,560,952,620],'#fffdf7',`<div style="height:130px;background:#14104f;${txt(56,'#fff')};line-height:122px;text-align:center">Apresentação de trabalho</div><div style="${txt(120)};text-align:center;margin-top:90px">Agora é<br><span style="color:#ff2f6a">a sua vez!</span></div>`);tl.fromTo(q,{scale:.9},{scale:1,duration:.5,ease:'back.out(2.5)'},.05);
['😶','🙂','🤨','😀'].forEach((s,i)=>{const e=bola(n0,64+i*246,1260,214,CO[i],s,110);tl.fromTo(e,{scale:.6},{scale:1,duration:.4,ease:'back.out(3)',immediateRender:false},.1+i*.1);tl.to(e,{y:-30,duration:.18,yoyo:true,repeat:1},w(0,3)+i*.12)});
EXT.push(t=>{const a=w(0,6);q.style.translate=t>a&&t<a+1.2?Math.sin(t*50)*9+'px 0':'0 0'});carimba(selo(n0,610,1100,'socorro! 😳','#ff2f5e',60),w(0,8),-7)}
// PASSAGEM 1: balao de fala gigante infla
{const b=peca(20,'left:240px;top:660px;width:600px;height:600px','<svg viewBox="-100 -100 200 200" style="width:600px;height:600px;overflow:visible"><circle r="100" fill="#ffd23f"/><path d="M-70 60L-105 120L-20 92Z" fill="#ffd23f"/><g fill="#14104f"><circle cx="-18" r="5"/><circle r="5"/><circle cx="18" r="5"/></g></svg>');
pas(1,'n0','n1',[b],k=>{b.style.transform=`scale(${14*cresce(k)})`})}
// 1. tres passos
titulo(n1,'Três passos<br><em>pra ir com calma.</em>',T[1]+.35,0,{tam:112});
{[[64,1140,360,'1','#ff4f86'],[392,940,560,'2','#ffb000'],[720,740,760,'3','#12b8a8']].forEach(([x,y,h,s,c],i)=>{const e=bloco(n1,[x,y,296,h],c,`<div style="${txt(190,'#fff')};text-align:center;margin-top:50px">${s}</div>`);surge(e,[T[1]+.45,w(1,6),w(1,7)+.1][i],{y:700},.55)});const p=pilula(n1,560,'antes do dia','#14104f','#fff',60,130);surge(p,w(1,3),{scale:.5},.45)}
// PASSAGEM 2: fichas de anotacao voam e cobrem a tela
{const L=Array.from({length:12},(_,i)=>peca(20+i,`left:${(i%2)*500-20}px;top:${Math.floor(i/2)*315-20}px;width:620px;height:360px;border-radius:36px;background:#fffdf7 repeating-linear-gradient(transparent 0 66px,#b9cdf5 66px 70px);border-top:64px solid ${CO[i%5]};box-shadow:0 20px 50px #1a005080`));
pas(2,'n1','n2',L,k=>L.forEach((e,i)=>{const o=i*.014,d=i%2?1:-1,x=k<.5?d*1500*(1-io(o,o+.3,k)):-d*1500*io(.53+o,.82+o,k);e.style.transform=`translateX(${x}px) rotate(${x/60+(i%3-1)*3}deg)`}))}
// 2. treina em voz alta
titulo(n2,'Treina<br><em>em voz alta.</em>',T[2]+.35,0,{tam:150});
{const b=bloco(n2,[64,600,952,420],'#fff',`<div style="${txt(200)};text-align:center;margin-top:30px">🗣️</div><div style="${txt(62,'#8a1cf0')};text-align:center;margin-top:20px">falando de verdade</div>`);surge(b,w(2,1),{scale:.4},.5);
const barras=Array.from({length:17},(_,i)=>{const e=n2.add(`<i style="position:absolute;left:${70+i*56}px;top:1070px;width:36px;height:150px;border-radius:18px;background:${CO[i%5]}"></i>`);return e});EXT.push(t=>barras.forEach((e,i)=>e.style.transform=`scaleY(${.25+.75*Math.abs(Math.sin(t*7+i*1.3))*sm(w(2,1),w(2,1)+.3,t)})`));
['começo','meio','fim'].forEach((s,i)=>{const e=num(n2,64+i*328,1290,296,170,s,['#ff4f86','#ffb000','#12b8a8'][i],'#fff',70);surge(e,[w(2,6),w(2,6)+.4,w(2,8)][i],{y:200},.45)})}
// PASSAGEM 3: um microfone gigante sobe
{const m=peca(20,'left:0;top:0;width:1080px;height:2400px;border-radius:200px;background:#ff4f86','<svg viewBox="0 0 1080 2400" style="width:1080px;height:2400px"><rect x="340" y="420" width="400" height="760" rx="200" fill="#fff"/><path d="M340 620H740M340 750H740M340 880H740" stroke="#ff4f86" stroke-width="34"/><path d="M240 900C240 1500 840 1500 840 900M540 1350V1700M360 1700H720" fill="none" stroke="#ffd23f" stroke-width="80" stroke-linecap="round"/></svg>');
pas(3,'n2','n3',[m],k=>{const y=k<.5?lerp(1950,-240,io(0,.47,k)):lerp(-240,-2500,io(.53,1,k));m.style.transform=`translateY(${y}px)`})}
// 3. primeira frase
titulo(n3,'Primeira frase<br><em>na ponta da língua.</em>',T[3]+.35,0,{tam:104});
{const c=bloco(n3,[64,600,952,560],'#fffdf7',`<div style="${txt(44,'#8a1cf0')};padding:56px 60px 0;letter-spacing:.06em">SUA ABERTURA</div><div style="${txt(94)};line-height:1.25;padding:36px 60px">“Oi, pessoal!<br>Hoje a gente<br>vai falar de…”</div>`);surge(c,T[3]+.5,{y:300},.5);const s=pilula(n3,1250,'começa sem travar ✔','#ffd23f','#14104f',66,160);surge(s,w(3,7),{y:250},.5);tl.to(c,{scale:1.04,duration:.25,yoyo:true,repeat:1},w(3,4))}
// PASSAGEM 4: um clipe de papel gigante
{const c=peca(20,'left:0;top:0;width:1240px;height:1920px;background:#12b8a8;border-radius:90px','<svg viewBox="0 0 600 1500" style="position:absolute;left:330px;top:200px;width:580px"><path d="M430 420V1160A130 130 0 0 1 170 1160V300A190 190 0 0 1 550 300V1180A250 250 0 0 1 50 1180V480" fill="none" stroke="#fff" stroke-width="64" stroke-linecap="round"/></svg>');
pas(4,'n3','n4',[c],k=>{const x=k<.5?lerp(1150,-80,io(0,.47,k)):lerp(-80,-1350,io(.53,1,k));c.style.transform=`translateX(${x}px) rotate(${(x+80)/250}deg)`})}
// 4. poucas palavras
titulo(n4,'Poucas palavras<br><em>no papel.</em>',T[4]+.35,0,{tam:120});
{const a=bloco(n4,[64,600,456,740],'#fff',`<div style="padding:50px 40px">${Array.from({length:14},(_,i)=>`<i style="display:block;height:18px;border-radius:9px;background:#c7c0e0;margin-bottom:25px;width:${[100,94,98,88,96][i%5]}%"></i>`).join('')}</div>`),b=bloco(n4,[560,600,456,740],'#fff3a8',`<div style="${txt(70)};line-height:2.4;padding:40px 44px">• água<br>• ciclo<br>• chuva</div>`);surge(a,T[4]+.45,{x:-500,y:0},.5);surge(b,w(4,2),{x:500,y:0},.5);
const x=bola(n4,190,1250,200,'#ff2f5e',XI,90),v=bola(n4,690,1250,200,'#12a66a',VI,90);carimba(x,w(4,7),-8);carimba(v,w(4,3)+.3,8);const p=pilula(n4,1470,'ex.: tema “ciclo da água”','#14104f','#fff',50,100);surge(p,w(4,5),{scale:.6},.4)}
// PASSAGEM 5: fitas adesivas colam a tela
{const L=Array.from({length:8},(_,i)=>peca(20+i,`left:-200px;top:${i*260-100}px;width:1480px;height:330px;background:${['#ffd23f','#ffb000'][i%2]};transform-origin:${i%2?'100%':'0'} 50%;box-shadow:0 14px 30px #1a005060;border-left:14px dashed #ffffff90;border-right:14px dashed #ffffff90`));
pas(5,'n4','n5',L,k=>L.forEach((e,i)=>{const o=i*.022,s=k<.5?io(o,o+.28,k):1-io(.53+o,.8+o,k);e.style.transformOrigin=((i%2==0)==(k<.5)?'0':'100%')+' 50%';e.style.transform=`rotate(-7deg) scaleX(${s})`}))}
// 5. deu branco
titulo(n5,'Deu branco?<br><em>Respira.</em>',T[5]+.35,0,{tam:150});
{const r=bola(n5,240,580,600,'#2f6bff','',100);surge(r,T[5]+.4,{scale:.3},.5);const a=w(5,4);EXT.push(t=>{const k=cl((t-a)/1.9),s=.78+.22*Math.sin(Math.PI*k);r.style.scale=s;r.textContent=k<.5?'inspira…':'solta…'});
const o=pilula(n5,1230,'olha a anotação 👀','#fff','#14104f',70,160),c=pilula(n5,1420,'e continua ➜','#12a66a','#fff',70,150);surge(o,w(5,5),{x:-600,y:0},.5);surge(c,w(5,10)-.1,{x:600,y:0},.5)}
// PASSAGEM 6: duas palmas gigantes se encontram
{const H=(s)=>peca(20,`top:0;width:640px;height:1920px;${s?'right:0':'left:0'};background:${s?'#8a1cf0':'#2f6bff'}`,`<div style="position:absolute;${s?'left:10px':'right:10px'};top:640px;font:480px/1 'Noto Color Emoji';transform:${s?'rotate(-18deg)':'scaleX(-1) rotate(-18deg)'}">✋</div>`),A=H(0),B=H(1);
pas(6,'n5','n6',[A,B],k=>{const f=k<.5?io(0,.46,k):1-io(.55,1,k);A.style.transform=`translateX(${-660*(1-f)}px)`;B.style.transform=`translateX(${660*(1-f)}px)`});tremor(T[6]-.15,.6)}
// 6. grupo no Turmou
titulo(n6,'Ensaia<br><em>com a turma.</em>',T[6]+.4,0,{tam:140});
{const f=fone(n6,['grupos','grupo'],{x:228,y:540,scale:1.45});tl.fromTo(f.e,{y:2000,rotation:10},{y:540,rotation:0,duration:.9,ease:'power4.out',immediateRender:false},T[6]+.3);tl.set(f.e,{y:2000},0);f.brota('grupo',[195,420],w(6,5));
[['LU','#12b8a8',40,760],['AN','#ff4f86',870,900],['JP','#ffb000',30,1180],['BI','#2f6bff',880,1300]].forEach(([s,c,x,y],i)=>{const e=bola(n6,x,y,170,c,s,66);surge(e,w(6,9)+i*.16,{scale:.1,y:0,x:x<500?-200:200},.5)})}
// PASSAGEM 7: uma medalha gigante
{const m=circ('#ffb000','<circle r="76" fill="#ffd23f"/><path d="M0 -52L15 -17L52 -15L23 9L33 46L0 25L-33 46L-23 9L-52 -15L-15 -17Z" fill="#fff"/>');
pas(7,'n6','n7',[m],k=>{m.style.transform=`scale(${13*cresce(k)}) rotate(${k*200}deg)`})}
// 7. pergunta final
titulo(n7,'Primeiro ou<br><em>por último?</em>',T[7]+.35,0,{tam:138});
{fim(n7,'lg7',7);[['Primeiro, pra acabar logo 😅','#12b8a8'],['Por último, sem pressa 😌','#ff4f86']].forEach(([s,c],i)=>{const e=pilula(n7,1010+i*165,s,c,'#fff',56,140);surge(e,[w(7,4),w(7,6)][i],{x:i?500:-500,y:0},.5)});comenta(n7,[64,1370,952,146],'Qual dos dois é você?','Primeiro, sempre!',w(7,8)-.1)}
fecha([['n0',0],['n1',T[1]+.6],['n2',T[2]+.6],['n3',T[3]+.6],['n4',T[4]+.6],['n5',T[5]+.6],['n6',T[6]+.6],['n7',T[7]+.6]]);
