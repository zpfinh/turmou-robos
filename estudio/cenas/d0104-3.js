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
titulo(n0,'3 pegadinhas:<br><em>você cai?</em>',0,0,{tam:138});
{[['🏃','A corrida'],['📅','Os meses'],['✏️','A caneta']].forEach(([i,s],k)=>{const e=bloco(n0,[64,560+k*270,952,232],'#fff',`<div style="${txt(110)};line-height:232px;padding-left:50px">${i}</div><div style="position:absolute;left:250px;top:0;${txt(90)};line-height:232px;white-space:nowrap">${s}</div><div style="position:absolute;right:50px;top:0;${txt(120,CO[k*2%5])};line-height:232px">?</div>`);tl.fromTo(e,{x:k%2?60:-60,scale:.94},{x:0,scale:1,duration:.5,ease:'back.out(2)',immediateRender:false},.05+k*.12);tl.to(e,{scale:1.05,duration:.18,yoyo:true,repeat:1},w(0,2)+k*.25)});carimba(selo(n0,290,1390,'responde rápido! ⏱️','#ff2f5e',60),w(0,2),-6)}
// contagem antes da resposta
const conta=(m,i,y)=>{const z=bola(m,415,y,250,'#ffb000','?',140),a=S[i].at(-1)[2]+.05,b=T[i+1]-.4;surge(z,T[i]+.5,{scale:.3},.4);EXT.push(t=>{const k=cl((t-a)/(b-a),0,.999);z.textContent=t<a?'?':3-Math.floor(k*3);z.style.scale=t>a&&t<b?1+.18*(1-(k*3%1)):1})};
const resp=(m,rot,grande,ta,fs=200)=>{const c=bloco(m,[64,560,952,600],'#12a66a',`<div style="${txt(54,'#fff')};text-align:center;margin-top:60px;letter-spacing:.08em">${rot}</div><div style="${txt(fs,'#fff')};text-align:center;margin-top:50px;white-space:nowrap">${grande}</div><div style="width:130px;height:130px;margin:30px auto 0;color:#fff">${VI}</div>`);surge(c,ta,{scale:.3},.5);tremor(ta+.35,.5)};
const painelY=(k)=>k<.5?lerp(1950,-200,io(0,.47,k)):lerp(-200,-2500,io(.53,1,k));
// PASSAGEM 1: uma pista de corrida desliza
{const p=peca(20,'left:0;top:0;width:1600px;height:1920px;background:#d9572b repeating-linear-gradient(transparent 0 300px,#fff 300px 320px)',[200,840,1480].map((y,i)=>`<div style="position:absolute;left:${[500,800,350][i]}px;top:${y}px;font:200px/1 'Noto Color Emoji';transform:scaleX(-1)">🏃</div>`).join(''));
pas(1,'n0','n1',[p],k=>{const x=k<.5?lerp(1100,-260,io(0,.47,k)):lerp(-260,-1650,io(.53,1,k));p.style.transform=`translateX(${x}px)`})}
// 1. corrida
titulo(n1,'Você passa<br><em>o 2º lugar.</em>',T[1]+.35,0,{tam:138});
{const C=[['1º','#ffb000'],['2º','#8a1cf0'],['3º','#12b8a8']];C.forEach(([s,c],i)=>{const e=bloco(n1,[64,600+i*190,952,164],'#fff',`<div style="position:absolute;left:28px;top:22px;width:120px;height:120px;border-radius:50%;background:${c};${txt(60,'#fff')};line-height:120px;text-align:center">${s}</div>`);surge(e,T[1]+.4+i*.08,{x:-500,y:0},.45)});
const eu=n1.add(`<div style="position:absolute;left:250px;top:998px;width:400px;height:128px;border-radius:64px;background:#ff2f5e;${txt(70,'#fff')};line-height:122px;text-align:center;z-index:4">VOCÊ 🏃</div>`);surge(eu,T[1]+.6,{x:600,y:0},.4);tl.to(eu,{x:360,duration:.4},w(1,3));tl.to(eu,{y:-190,duration:.5,ease:'back.out(1.6)'},w(1,5));
const q=pilula(n1,1180,'E agora: qual lugar?','#14104f','#fff',60,130);surge(q,w(1,8),{scale:.5},.4);conta(n1,1,1325)}
// PASSAGEM 2: uma interrogacao gigante gira
{const m=circ('#8a1cf0','<text y="48" text-anchor="middle" font-family="PJ" font-weight="800" font-size="140" fill="#ffd23f">?</text>');
pas(2,'n1','n2',[m],k=>{m.style.transform=`scale(${13*cresce(k)}) rotate(${io(0,1,k)*360}deg)`})}
// 2. segundo
titulo(n2,'Fica em<br><em>2º lugar!</em>',T[2]+.35,0,{tam:160});resp(n2,'SUA POSIÇÃO','2º',T[2]+.45,240);
{const a=pilula(n2,1200,'você pegou o lugar do 2º','#fff','#14104f',58,150),b=pilula(n2,1390,'o 1º continua na frente 👀','#ffd23f','#14104f',58,150);surge(a,w(2,2),{x:-600,y:0},.5);surge(b,w(2,5),{x:600,y:0},.5)}
// PASSAGEM 3: faixas de arco-iris atravessam
{const F=['#ff2f5e','#ff8a2a','#ffd23f','#1fd38a','#2f9bff','#5a3bff','#a02be0'],g=peca(20,'left:0;top:0;width:1080px;height:2400px',F.map((c,i)=>`<i style="position:absolute;left:-300px;top:${i*343}px;width:1700px;height:348px;background:${c};transform:skewY(-9deg)"></i>`).join(''));
pas(3,'n2','n3',[g],k=>{const y=k<.5?lerp(2200,-240,io(0,.47,k)):lerp(-240,-2700,io(.53,1,k));g.style.transform=`translateY(${y}px)`})}
// 3. meses
titulo(n3,'Quantos meses<br><em>têm 28 dias?</em>',T[3]+.35,0,{tam:128});
const MS=['JAN','FEV','MAR','ABR','MAI','JUN','JUL','AGO','SET','OUT','NOV','DEZ'];
const grade=(m,y)=>MS.map((s,i)=>bloco(m,[64+(i%4)*244,y+Math.floor(i/4)*170,220,146],'#fff',`<div style="${txt(68)};line-height:146px;text-align:center">${s}</div>`));
grade(n3,600).forEach((e,i)=>surge(e,T[3]+.4+i*.05,{scale:.3,y:0},.35));conta(n3,3,1180);
// PASSAGEM 4: chuva de moedas
{const L=Array.from({length:32},(_,i)=>peca(20+i%4,`left:${(i%4)*270-45}px;top:${Math.floor(i/4)*250-60}px;width:360px;height:360px;border-radius:50%;background:#ffc21a;border:20px solid #ffe27a;box-shadow:0 10px 24px #7a4a0080;${txt(150,'#a86a00')};line-height:320px;text-align:center`,'$'));
pas(4,'n3','n4',L,k=>L.forEach((e,i)=>{const o=(7-Math.floor(i/4))*.018+(i%4)*.006,y=k<.5?-2300*(1-io(o,o+.32,k)):2300*io(.53+o,.83+o,k);e.style.transform=`translateY(${y}px)`}))}
// 4. todos os doze
titulo(n4,'Todos<br><em>os 12!</em>',T[4]+.35,0,{tam:170});
{grade(n4,600).forEach((e,i)=>{surge(e,T[4]+.4+i*.04,{scale:.3,y:0},.3);const a=w(4,3)+i*.12;tl.to(e.firstChild,{background:'#12a66a',duration:.2},a);tl.to(e.firstChild.firstChild,{color:'#fff',duration:.2},a)});const p=pilula(n4,1200,'todo mês chega ao dia 28 ✔','#ffd23f','#14104f',62,160);surge(p,w(4,5),{y:200},.45)}
// PASSAGEM 5: uma fechadura fecha e abre
{const m=peca(20,'left:0;top:0;width:1080px;height:1920px');pas(5,'n4','n5',[m],k=>{const r=k<.5?1200*(1-io(0,.47,k)):1200*io(.53,1,k);m.style.background=r>1?`radial-gradient(circle at 540px 960px,transparent ${r}px,#ffd23f ${r+2}px,#ffd23f ${r+40}px,#14104f ${r+42}px)`:'#14104f'})}
// 5. caderno e caneta
titulo(n5,'Quanto custa<br><em>a caneta?</em>',T[5]+.35,0,{tam:138});
{const a=bloco(n5,[64,600,952,200],'#fff',`<div style="${txt(80)};line-height:200px;text-align:center">📓 + 🖊️ = <span style="color:#8a1cf0">R$ 11</span></div>`),b=bloco(n5,[64,840,952,200],'#fff',`<div style="${txt(70)};line-height:200px;text-align:center">📓 = 🖊️ <span style="color:#ff2f6a">+ R$ 10</span></div>`);surge(a,w(5,1),{x:-600,y:0},.45);surge(b,w(5,7),{x:600,y:0},.45);const q=pilula(n5,1090,'🖊️ = ?','#14104f','#fff',90,170);surge(q,w(5,15),{scale:.4},.4);conta(n5,5,1290)}
// PASSAGEM 6: um trofeu gigante sobe
{const m=peca(20,'left:0;top:0;width:1080px;height:2400px;border-radius:540px 540px 0 0;background:#ffd23f','<div style="position:absolute;left:0;right:0;top:620px;text-align:center;font:600px/1 \'Noto Color Emoji\'">🏆</div>');
pas(6,'n5','n6',[m],k=>{const y=k<.5?lerp(1950,-240,io(0,.47,k)):lerp(-240,-2500,io(.53,1,k));m.style.transform=`translateY(${y}px)`})}
// 6. cinquenta centavos
titulo(n6,'Só<br><em>50 centavos!</em>',T[6]+.35,0,{tam:150});resp(n6,'A CANETA CUSTA','R$ 0,50',T[6]+.45,180);
{const a=pilula(n6,1200,'📓 caderno: R$ 10,50','#fff','#14104f',62,150),b=pilula(n6,1390,'10,50 + 0,50 = 11 ✔','#ffd23f','#14104f',66,150);surge(a,w(6,3),{x:-600,y:0},.5);surge(b,w(6,10),{x:600,y:0},.5)}
// PASSAGEM 7: fatias de pizza fecham o circulo
{const m=peca(20,'left:0;top:0;width:1080px;height:1920px');const C=['#ff4f86','#ffb000'];pas(7,'n6','n7',[m],k=>{const n=Math.round(8*io(0,.47,k)*100)/100,s=8*io(.53,1,k),g=[];for(let i=0;i<8;i++){const a=i*45,on=cl(n-i),off=cl(s-i);g.push(`transparent ${a}deg ${a+45*off}deg,${C[i%2]} ${a+45*off}deg ${a+45*Math.max(on,off)}deg,transparent ${a+45*Math.max(on,off)}deg ${a+45}deg`)}m.style.background=`conic-gradient(${g.join(',')})`})}
// 7. comenta
titulo(n7,'Quantas você<br><em>acertou?</em>',T[7]+.35,0,{tam:138});
{fim(n7,'lg7',7);[['As 3, sou fera 😎','#12b8a8'],['Caí em todas 😅','#ff4f86']].forEach(([s,c],i)=>{const e=pilula(n7,1010+i*165,s,c,'#fff',60,140);surge(e,T[7]+.9+i*.3,{x:i?500:-500,y:0},.5)});comenta(n7,[64,1370,952,146],'Quantas: 0, 1, 2 ou 3?','Acertei 2!',w(7,4)-.1)}
fecha([['n0',0],['n1',T[1]+.6],['n2',T[2]+.6],['n3',T[3]+.6],['n4',T[4]+.6],['n5',T[5]+.6],['n6',T[6]+.6],['n7',T[7]+.6]]);
