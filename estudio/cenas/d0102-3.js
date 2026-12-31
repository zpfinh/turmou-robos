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
const num=(m,x,y,a,h,s,cor,co='#fff',fs=250)=>bloco(m,[x,y,a,h],cor,`<div style="${txt(fs,co)};line-height:${h-8}px;text-align:center;white-space:nowrap">${s}</div>`);
const vazio=(m,x,y,a,h,s='')=>m.add(`<div style="position:absolute;left:${x}px;top:${y}px;width:${a}px;height:${h}px;border-radius:52px;border:10px dashed #ffd23f;background:#ffffff18;${txt(150,'#ffd23f')};line-height:${h-24}px;text-align:center">${s}</div>`);
// 0. gancho
titulo(n0,'Multiplica por 11<br><em>de cabeça?</em>',0,0,{tam:124});
{const a=num(n0,64,640,952,420,'23 × 11','#fff','#14104f',230);tl.fromTo(a,{scale:.88},{scale:1,duration:.5,ease:'back.out(2.5)'},.1);const b=num(n0,290,1120,500,320,'= ?','#ffb000','#fff',210);tl.fromTo(b,{scale:.8},{scale:1,duration:.5,ease:'back.out(2.5)'},.35);tl.to(b,{scale:1.1,duration:.2,yoyo:true,repeat:1},w(0,5));carimba(selo(n0,370,1450,'olha o truque','#ff2f5e',60),w(0,7),-5)}
// PASSAGEM 1: teclas de calculadora caem
{const K=Array.from({length:20},(_,i)=>peca(20,`left:${(i%4)*270}px;top:${Math.floor(i/4)*384}px;width:272px;height:386px`,`<div style="height:100%;border-radius:50px;border:10px solid #fff;background:${i%4==3?'#ffb000':CO[[2,3,4,0,1][Math.floor(i/4)]]};${txt(170,'#fff')};line-height:366px;text-align:center">${'789÷456×123−0,=+CAMR'[i]}</div>`));
pas(1,'n0','n1',K,k=>K.forEach((e,i)=>{const o=(4-Math.floor(i/4))*.03+(i%4)*.015,y=k<.5?-2300*(1-io(o,o+.28,k)):2200*io(.53+o,.8+o,k);e.style.transform=`translateY(${y}px)`}),.75)}
// 1. separa
titulo(n1,'Separa os<br><em>dois números.</em>',T[1]+.35,0,{tam:130});
{const c=pilula(n1,510,'número de dois algarismos','#14104f','#fff',56,110);surge(c,T[1]+.45,{y:100},.4);const a=num(n1,290,680,230,400,'2','#ff4f86'),b=num(n1,540,680,230,400,'3','#2f6bff');surge(a,T[1]+.45,{scale:.4},.5);surge(b,T[1]+.55,{scale:.4},.5);const t=w(1,3);tl.to(a,{x:-226,duration:.6,ease:'back.out(1.6)'},t);tl.to(b,{x:226,duration:.6,ease:'back.out(1.6)'},t);const v=n1.add(`<div style="position:absolute;left:325px;top:680px;width:430px;height:400px;border-radius:52px;border:12px dashed #8a1cf0;${txt(200,'#8a1cf0')};line-height:370px;text-align:center">_</div>`);v.textContent='';surge(v,w(1,8),{scale:.3},.45);const p=pilula(n1,1220,'23 × 11','#fff','#14104f',130,230);surge(p,T[1]+.8,{y:200},.45)}
// PASSAGEM 2: contas de abaco deslizam
{const L=Array.from({length:8},(_,i)=>peca(20,`left:0;top:${i*240}px;width:1080px;height:242px;background:#14104f`,`<div style="position:absolute;left:0;top:112px;width:1080px;height:18px;background:#ffd23f"></div>${[0,1,2,3,4].map(j=>`<i style="position:absolute;left:${j*216-6}px;top:6px;width:228px;height:230px;border-radius:50%;background:${CO[(i+j)%5]}"></i>`).join('')}`));
pas(2,'n1','n2',L,k=>L.forEach((e,i)=>{const o=i*.022,d=i%2?1:-1,x=k<.5?d*1100*(1-io(o,o+.3,k)):-d*1100*io(.53+o,.82+o,k);e.style.transform=`translateX(${x}px)`}),.75)}
// 2. soma e coloca no meio
titulo(n2,'Soma e põe<br><em>no meio.</em>',T[2]+.35,0,{tam:140});
{const s=num(n2,110,560,860,260,'2 + 3 = 5','#fff','#14104f',150);surge(s,w(2,2)-.1,{scale:.5},.5);const a=num(n2,64,960,296,420,'2','#ff4f86'),b=num(n2,720,960,296,420,'3','#2f6bff'),v=vazio(n2,392,960,296,420,'?');[a,v,b].forEach((e,i)=>surge(e,T[2]+.45+i*.12,{y:300},.45));const m=num(n2,392,960,296,420,'5','#ffb000');gsap.set(m,{opacity:0});const t=w(2,9)-.1;tl.fromTo(m,{opacity:0,y:-380,scale:.6},{opacity:1,y:0,scale:1,duration:.6,ease:'back.out(1.6)',immediateRender:false},t);tl.set(v,{opacity:0},t+.4);tremor(t+.4,.5)}
// PASSAGEM 3: um compasso desenha um circulo que enche a tela
{const c=peca(20,'inset:0;background:#ffd23f'),h=peca(21,'left:540px;top:960px;width:0;height:0','<div style="position:absolute;left:0;top:-14px;width:480px;height:28px;border-radius:14px;background:#14104f"></div><div style="position:absolute;left:440px;top:-40px;width:80px;height:80px;border-radius:50%;background:#ff4f86;border:10px solid #fff"></div><div style="position:absolute;left:-40px;top:-40px;width:80px;height:80px;border-radius:50%;background:#14104f"></div>');
pas(3,'n2','n3',[c,h],k=>{const a=k<.5?io(0,.47,k):io(.53,1,k),P=['540px 960px'];const de=k<.5?0:a*360,ate=k<.5?a*360:360;for(let q=de;q<=ate+.01;q+=6)P.push(`${(540+1300*Math.sin(q*Math.PI/180)).toFixed(0)}px ${(960-1300*Math.cos(q*Math.PI/180)).toFixed(0)}px`);P.push(`${(540+1300*Math.sin(ate*Math.PI/180)).toFixed(0)}px ${(960-1300*Math.cos(ate*Math.PI/180)).toFixed(0)}px`);c.style.clipPath=`polygon(${P.join(',')})`;h.style.transform=`rotate(${a*360-90}deg)`},.75)}
// 3. pronto
titulo(n3,'Pronto:<br><em>253!</em>',T[3]+.35,0,{tam:170});
{const c=num(n3,64,640,952,230,'23 × 11 =','#fff','#14104f',140);surge(c,T[3]+.4,{y:200},.45);['2','5','3'].forEach((s,k)=>{const e=num(n3,64+k*328,940,296,440,s,['#ff4f86','#ffb000','#2f6bff'][k]);surge(e,T[3]+.9+k*.5,{scale:.2},.4)});carimba(selo(n3,250,1420,'2 + 3 no meio','#12a66a',64),T[3]+2.6)}
// PASSAGEM 4: um dado gigante rola
{const d=peca(20,'left:0;top:0;width:2300px;height:2300px;border-radius:300px;background:#fff;border:36px solid #ff4f86',[[25,25],[75,25],[50,50],[25,75],[75,75]].map(([x,y])=>`<i style="position:absolute;left:${x}%;top:${y}%;width:300px;height:300px;margin:-150px 0 0 -150px;border-radius:50%;background:#14104f"></i>`).join(''));
pas(4,'n3','n4',[d],k=>{const x=k<.5?lerp(-2500,-610,io(0,.47,k)):lerp(-610,1300,io(.53,1,k));d.style.transform=`translate(${x}px,-190px) rotate(${k<.5?-180*(1-io(0,.47,k)):180*io(.53,1,k)}deg)`},.75)}
// 4. sua vez: contagem
titulo(n4,'Sua vez!',T[4]+.35,0,{tam:190});
{const c=num(n4,64,520,952,380,'45 × 11','#14104f','#fff',220);surge(c,T[4]+.4,{scale:.4},.5);const v=num(n4,240,980,600,260,'= ?','#ff4f86','#fff',170);surge(v,w(4,2),{y:200},.45);const z=n4.add(`<div style="position:absolute;left:390px;top:1290px;width:300px;height:270px;border-radius:135px;background:#ffd23f;border:12px solid #fff;${txt(160)};line-height:240px;text-align:center;box-shadow:0 26px 60px -10px #1a005090"></div>`),a=S[4].at(-1)[2]+.05,b=T[5]-.3;gsap.set(z,{opacity:0});tl.to(z,{opacity:1,duration:.15},a-.1);EXT.push(t=>{const k=cl((t-a)/(b-a),0,.999);z.textContent=3-Math.floor(k*3);z.style.scale=t>a&&t<b?1+.15*(1-(k*3%1)):1})}
// PASSAGEM 5: um esquadro atravessa a tela
{const e=['#12b8a8','#2f6bff'].map((c,i)=>peca(20+i,`left:0;top:0;width:1080px;height:1920px;background:${c}`));
pas(5,'n4','n5',e,k=>e.forEach((p,i)=>{const o=i*.06,a=k<.5?io(o,o+.4,k):1,b=k<.5?0:io(.53+o,.93+o,k),X=v=>(v*3100).toFixed(0);p.style.clipPath=k<.5?`polygon(0 0,${X(a)}px 0,0 ${X(a)}px)`:`polygon(${X(b)}px 0,3100px 0,0 3100px,0 ${X(b)}px)`}),.75)}
// 5. resposta
titulo(n5,'Deu<br><em>495!</em>',T[5]+.35,0,{tam:190});
{['4','9','5'].forEach((s,k)=>{const e=num(n5,64+k*328,660,296,460,s,['#ff4f86','#ffb000','#2f6bff'][k]);surge(e,[w(5,1),w(5,1)+.35,w(5,1)+.7][k],{scale:.2},.4)});const p=num(n5,110,1220,860,260,'4 + 5 = 9','#fff','#14104f',140);surge(p,w(5,7)-.1,{y:250},.45)}
// PASSAGEM 6: um sinal de vezes gigante gira e toma a tela
{const v=peca(20,'left:240px;top:660px;width:600px;height:600px','<svg viewBox="-100 -100 200 200" style="width:600px;height:600px;overflow:visible"><g transform="rotate(45)"><path d="M-30 -100H30V-30H100V30H30V100H-30V30H-100V-30H-30Z" fill="#ffd23f"/></g></svg>');
pas(6,'n5','n6',[v],k=>{const s=k<.5?11*io(0,.47,k)**1.6:11*(1-io(.53,1,k))**1.6;v.style.transform=`rotate(${k*360}deg) scale(${s})`},.75)}
// 6. quando a soma passa de nove
titulo(n6,'Passou de 9?<br><em>Sobe o 1.</em>',T[6]+.4,0,{tam:138});
{const c=num(n6,110,520,860,220,'57 × 11','#fff','#14104f',140);surge(c,w(6,2)-.1,{y:200},.45);const s=pilula(n6,790,'5 + 7 = 12','#14104f','#fff',90,170);surge(s,w(6,6)-.1,{y:150},.45);const d=['5','2','7'].map((q,k)=>{const e=num(n6,64+k*328,1060,296,420,q,['#ff4f86','#ffb000','#2f6bff'][k]);surge(e,k==1?w(6,11):T[6]+1+k*.1,{y:300},.45);return e});const u=n6.add(`<div style="position:absolute;left:250px;top:970px;padding:10px 34px 16px;border-radius:40px;background:#ffd23f;border:8px solid #fff;${txt(76)};white-space:nowrap;z-index:6">+1</div>`),t=w(6,13);carimba(u,t,-8);const six=num(n6,64,1060,296,420,'6','#12a66a');gsap.set(six,{opacity:0});tl.fromTo(six,{opacity:0,scale:1.5},{opacity:1,scale:1,duration:.35,ease:'back.out(2)',immediateRender:false},w(6,15));tremor(w(6,15)+.2,.5)}
// PASSAGEM 7: um trem passa
{const tr=peca(20,'left:0;top:0;width:3600px;height:1920px','<svg viewBox="0 0 3600 1920" style="width:3600px;height:1920px"><rect x="0" y="0" width="1150" height="1920" rx="90" fill="#ff4f86"/><rect x="1180" y="0" width="1150" height="1920" rx="90" fill="#ffb000"/><path d="M2360 0H3200Q3600 400 3600 960V1920H2360Z" fill="#2f6bff"/><g fill="#fff">'+[90,620,1270,1800,2450,2900].map(x=>`<rect x="${x}" y="360" width="430" height="520" rx="60"/>`).join('')+'</g><path d="M0 1500H3600" stroke="#ffd23f" stroke-width="90"/></svg>');
pas(7,'n6','n7',[tr],k=>{const x=k<.5?lerp(-3650,-1220,io(0,.47,k)):lerp(-1220,1150,io(.53,1,k));tr.style.transform=`translateX(${x}px)`},.75)}
// 7. desafio final
titulo(n7,'Quanto é<br><em>84 × 11?</em>',T[7]+.35,0,{tam:170});
{fim(n7,'lg7',7);const c=num(n7,64,1040,952,270,'84 × 11 = ?','#14104f','#fff',130);surge(c,T[7]+.6,{y:250},.45);comenta(n7,[64,1370,952,146],'Comenta a sua resposta','Acho que é…',w(7,9)-.4)}
fecha([['n0',0],['n1',T[1]+.6],['n2',T[2]+.6],['n3',T[3]+.6],['n4',T[4]+.6],['n5',T[5]+.6],['n6',T[6]+.6],['n7',T[7]+.6]]);
