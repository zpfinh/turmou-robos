const selo=(m,x,y,s,c,fs=80)=>m.add(`<div style="position:absolute;left:${x}px;top:${y}px;padding:16px 40px 20px;border-radius:36px;background:${c};${txt(fs,"#fff")};white-space:nowrap;border:8px solid #fff;box-shadow:0 26px 50px -10px #1a005090;z-index:6">${s}</div>`);
const carimba=(e,t,r=-6)=>{gsap.set(e,{opacity:0});tl.fromTo(e,{opacity:0,scale:2.4,rotation:25},{opacity:1,scale:1,rotation:r,duration:.4,ease:"back.out(1.8)",immediateRender:false},t);tremor(t+.3,.5)};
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
const n0=mundo('n0','v'),n1=mundo('n1','c'),n2=mundo('n2','e'),n3=mundo('n3','r'),n4=mundo('n4','c');
const fogo=(t,x,y)=>est(t,x,y,46,900);
// 0. gancho: o 6 vira 7
titulo(n0,'Feliz<br><em>ano novo!</em>',0,0,{tam:200});
{const cs=['2','0','2',''].map((d,k)=>bloco(n0,[64+k*244,760,220,360],'#fff',k<3?`<div style="${txt(270)};line-height:350px;text-align:center">${d}</div>`:`<div class="rola" style="${txt(270,'#ff2f5e')};line-height:360px;text-align:center"><div>6</div><div>7</div></div>`));
const r=cs[3].querySelector('.rola');EXT.push(t=>r.style.transform=`translateY(${-360*io(.15,.7,t)}px)`);tremor(.65,.7);
cs.forEach((c,k)=>tl.fromTo(c,{y:0},{y:-46,duration:.2,yoyo:true,repeat:1,ease:'power2.out',immediateRender:false},w(0,10)+k*.14));
fogo(.5,300,620);fogo(.75,800,660);fogo(1.5,540,1250);fogo(w(0,10),250,640);fogo(w(0,13),840,640);fogo(w(0,15),540,1200);
const s=selo(n0,150,1270,'no mundo inteiro!','#ff2f5e',84);carimba(s,w(0,5)-.1,-4)}
// PASSAGEM 1: fogos abrindo
{const es=(R,r,n)=>Array.from({length:n*2},(_,i)=>{const a=i*Math.PI/n,q=i%2?r:R;return`${(q*Math.cos(a)).toFixed(0)},${(q*Math.sin(a)).toFixed(0)}`}).join(' '),ps=['#ffd23f','#ff4f86','#2f6bff'].map((c,k)=>peca(20+k,'left:-1260px;top:-840px;width:3600px;height:3600px',`<svg viewBox="-1800 -1800 3600 3600" style="width:3600px;height:3600px"><polygon points="${es(1800,1250,16)}" fill="${c}"/></svg>`));
pas(1,'n0','n1',ps,k=>ps.forEach((p,i)=>{const s=k<.5?io(i*.07,.3+i*.08,k):1-io(.53+(2-i)*.07,.82+(2-i)*.08,k);p.style.transform=`scale(${s}) rotate(${k*60*(i%2?-1:1)}deg)`}),.7)}
// 1. quatro relogios no mesmo instante
titulo(n1,'Quando vira aqui,<br><em>lá já é outra hora.</em>',T[1]+.3,0,{tam:106});
[['Brasília',0,'#8a1cf0','0h'],['Lisboa',3,'#12a897','3h'],['Tóquio',12,'#ff4f86','12h'],['Nova York',22,'#2f6bff','22h de 31/12']].forEach(([n,h,c,s],k)=>{const e=caixa(n1,'',[64+k%2*490,480+(k>>1)*530,462,500],`<svg viewBox="-170 -170 340 340" style="display:block;margin:0 auto;width:340px;height:340px"><circle r="165" fill="${c}"/><circle r="134" fill="#fff"/>${Array.from({length:12},(_,i)=>`<path d="M0 -122V-${i%3?112:98}" transform="rotate(${i*30})" stroke="#14104f" stroke-width="9" stroke-linecap="round"/>`).join('')}<path class="h" d="M0 0V-66" stroke="#14104f" stroke-width="18" stroke-linecap="round"/><path class="m" d="M0 0V-98" stroke="${c}" stroke-width="11" stroke-linecap="round"/><circle r="14" fill="#14104f"/></svg><div style="${txt(54)};text-align:center;margin-top:10px">${n}</div><div style="${txt(50,c)};text-align:center">${s}</div>`);const t=T[1]+.45+k*.3;surge(e,t,{scale:.5,y:160},.45);const H=e.querySelector('.h'),M=e.querySelector('.m');EXT.push(q=>{const z=io(t,t+1.1,q);H.setAttribute('transform',`rotate(${(h%12)*30*z})`);M.setAttribute('transform',`rotate(${360*z})`)})});
// PASSAGEM 2: serpentinas
{const ps=Array.from({length:6},(_,i)=>peca(20,`left:${i*180-60}px;top:0;width:300px;height:2700px`,`<svg viewBox="0 0 300 2700" style="width:300px;height:2700px"><path d="M30 0${Array.from({length:9},(_,j)=>`Q${j%2?0:60} ${j*300+150} 30 ${j*300+300}`).join('')}H270${Array.from({length:9},(_,j)=>`Q${j%2?300:240} ${2550-j*300} 270 ${2400-j*300}`).join('')}Z" fill="${[...CO,'#e02bd8'][i]}"/></svg>`));
pas(2,'n1','n2',ps,k=>ps.forEach((p,i)=>{const d=(i*5%6)*.02,y=k<.5?lerp(-2750,-390,io(d,.37+d,k)):lerp(-390,1950,io(.53+d,.88+d,k));p.style.transform=`translateY(${i%2?-780-y:y}px)`}),.7)}
// 2. kiribati
titulo(n2,'O Kiribati<br><em>virou antes.</em>',T[2]+.3,0,{tam:150});
{const c=bloco(n2,[64,520,952,640],'linear-gradient(#2a1480,#ff5f8a 62%)',`<svg viewBox="0 0 952 640" style="width:952px;height:640px"><circle class="so" cx="640" cy="470" r="120" fill="#ffd23f"/><path d="M0 450H952V640H0Z" fill="#12a8b8"/><path d="M0 530Q119 500 238 530T476 530T714 530T952 530V640H0Z" fill="#0a7f9c"/><ellipse cx="290" cy="480" rx="230" ry="50" fill="#ffdf9a"/><path d="M290 470Q280 330 340 220" stroke="#8a4a1c" stroke-width="28" fill="none" stroke-linecap="round"/><g fill="#15b877"><path d="M340 220Q230 130 140 220Q250 190 340 220Z"/><path d="M340 220Q270 70 170 90Q270 130 340 220Z"/><path d="M340 220Q390 70 500 100Q400 130 340 220Z"/><path d="M340 220Q460 130 540 240Q440 190 340 220Z"/></g></svg>`);surge(c,T[2]+.4,{y:300},.5);const so=c.querySelector('.so');EXT.push(t=>so.setAttribute('cy',lerp(560,250,io(T[2]+.6,w(2,9)+.3,t))));
const a=caixa(n2,'',[64,1200,952,300],`<div style="height:100%;border-radius:52px;background:#ffd23f;text-align:center;padding-top:26px"><div style="${txt(136)}">7h da manhã</div><div style="${txt(54,'#5a3a00')};margin-top:10px">de 31/12, em Brasília</div></div>`);surge(a,w(2,8)-.1,{scale:.7,y:200},.45);tremor(w(2,9),.5)}
// PASSAGEM 3: o planeta atravessa a tela
{const p=peca(20,'left:-760px;top:-340px;width:2600px;height:2600px','<svg viewBox="-1300 -1300 2600 2600" style="width:2600px;height:2600px"><circle r="1300" fill="#2f6bff"/><g fill="#14c48a"><path d="M-900 -500Q-500 -900 -200 -560T-340 40T-820 60Z"/><path d="M200 -820Q640 -880 820 -420T420 -160T120 -420Z"/><path d="M-260 420Q160 200 420 520T160 1020T-300 820Z"/></g></svg>');
pas(3,'n2','n3',[p],k=>{const x=k<.5?lerp(-2500,0,io(0,.47,k)):lerp(0,2500,io(.53,1,k));p.style.transform=`translateX(${x}px) rotate(${x*.045}deg)`},.7)}
// 3. 26 horas
titulo(n3,'A virada leva<br><em>26 horas!</em>',T[3]+.3,0,{tam:140});
{const b=n3.add(`<div style="position:absolute;left:0;width:1080px;top:520px;text-align:center;${txt(430,'#fff')};line-height:1;letter-spacing:-.06em"><span class="n">0</span><span style="font-size:200px">h</span></div>`),n=b.querySelector('.n');surge(b,T[3]+.4,{scale:.6},.45);const a=w(3,1),z=w(3,10)+.1,f=q=>cl((q-a)/(z-a));EXT.push(t=>n.textContent=Math.round(26*f(t)));tremor(z,.8);fogo(z,300,700);fogo(z+.3,800,700);
const br=caixa(n3,'',[84,1050,912,70],'<div style="height:70px;border-radius:35px;background:#ffffff40;overflow:hidden"><div class="e" style="height:70px;border-radius:35px;background:#ffd23f"></div></div>');surge(br,T[3]+.5,{},.4);const e=br.querySelector('.e');EXT.push(t=>e.style.width=Math.max(8,100*f(t))+'%');
[['1º','Kiribati',84,'#12b8a8',w(3,1)],['Último','Ilha Baker',556,'#ff2f5e',w(3,3)]].forEach(([s,l,x,c,t])=>surge(bloco(n3,[x,1180,440,270],'#fff',`<div style="background:${c};${txt(60,'#fff')};padding:14px 0 20px;text-align:center">${s}</div><div style="${txt(72)};text-align:center;padding-top:38px">${l}</div>`),t-.1,{y:200},.45))}
// PASSAGEM 4: o sol nasce
{const ray=Array.from({length:16},(_,i)=>`<path d="M-120 0L0 -1500L120 0Z" transform="rotate(${i*22.5})"/>`).join(''),p=peca(20,'left:-960px;top:-540px;width:3000px;height:3000px',`<svg viewBox="-1500 -1500 3000 3000" style="width:3000px;height:3000px"><g fill="#ff8a3a">${ray}</g><circle r="1180" fill="#ffb000"/></svg>`);
pas(4,'n3','n4',[p],k=>{const y=k<.5?lerp(2500,0,io(0,.47,k)):lerp(0,-2500,io(.53,1,k));p.style.transform=`translateY(${y}px) rotate(${k*50}deg)`},.7)}
// 4. fim
fim(n4,'lg4',4);titulo(n4,'Um ótimo<br><em>2027!</em>',T[4]+.3,0,{tam:170});comenta(n4,[64,1180,952,146],'Comenta aqui','Feliz 2027! 💜',w(4,7)-.3);
[[250,700],[830,700],[540,1080]].forEach(([x,y],k)=>fogo(T[4]+1.5+k*.5,x,y));
fecha([['n0',0],['n1',T[1]+.6],['n2',T[2]+.6],['n3',T[3]+.6],['n4',T[4]+.6]]);
