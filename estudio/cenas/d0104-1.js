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
// painel que atravessa a tela: cobre tudo na metade
const passaY=(k,de=1950,ate=-2500,meio=-200)=>k<.5?lerp(de,meio,io(0,.47,k)):lerp(meio,ate,io(.53,1,k));
// 0. gancho
titulo(n0,'Travou na<br><em>1ª questão?</em>',0,0,{tam:150});
{const q=bloco(n0,[64,580,952,760],'#fffdf7',`<div style="height:130px;background:#14104f;${txt(60,'#fff')};line-height:122px;text-align:center">PROVA</div><div style="${txt(74)};padding:60px 60px 0">1) Essa eu nunca<br>vi na vida…</div><div style="${txt(300,'#ff2f6a')};text-align:center;margin-top:10px">?</div>`);tl.fromTo(q,{scale:.9},{scale:1,duration:.5,ease:'back.out(2.5)'},.05);
EXT.push(t=>q.style.translate=t>w(0,0)&&t<w(0,0)+1.3?Math.sin(t*45)*10+'px 0':'0 0');
carimba(selo(n0,300,1390,'não briga com ela!','#ff2f5e',56),w(0,6),-6)}
// PASSAGEM 1: uma prova gigante sobe
{const p=peca(20,'left:-20px;top:0;width:1120px;height:2400px;background:#fffdf7 repeating-linear-gradient(transparent 0 106px,#b9cdf5 106px 114px);border-top:160px solid #2f6bff',`<div style="position:absolute;left:150px;top:0;width:12px;height:100%;background:#ff4f86"></div><div style="position:absolute;right:90px;top:120px;${txt(240,'#ff2f5e')};transform:rotate(-12deg)">10!</div>`);
pas(1,'n0','n1',[p],k=>p.style.transform=`translateY(${passaY(k)}px) rotate(${(k-.5)*-10}deg) scale(1.04)`)}
// 1. olha a prova inteira
titulo(n1,'Primeiro, olhe<br><em>a prova inteira.</em>',T[1]+.35,0,{tam:116});
{const f=bloco(n1,[64,560,952,900],'#fffdf7',Array.from({length:8},(_,i)=>`<div style="position:absolute;left:44px;top:${40+i*106}px;${txt(58,'#8a1cf0')}">${i+1}</div><i style="position:absolute;left:150px;top:${56+i*106}px;height:22px;width:${[700,620,680,560,720,600,660,540][i]}px;border-radius:11px;background:#c7c0e0"></i>`).join(''));surge(f,T[1]+.4,{y:300},.5);
const luz=caixa(n1,'',[80,585,920,100],'','border-radius:30px;background:#ffd23f80;border:8px solid #ffb000');const o=bola(n1,840,620,190,'#14104f','👀',90);gsap.set([luz,o],{opacity:0});tl.to([luz,o],{opacity:1,duration:.2},w(1,4));const a=w(1,4),z=w(1,11)+.4;EXT.push(t=>{const y=io(a,z,t)*742;luz.style.translate='0 '+y+'px';o.style.translate='0 '+y+'px'})}
// PASSAGEM 2: óculos gigantes se aproximam
{const L=[0,1].map(i=>peca(20,`left:${i?510:-30}px;top:660px;width:600px;height:600px;border-radius:50%;background:#7fe3ff;border:34px solid #14104f`,'<i style="position:absolute;left:110px;top:80px;width:60px;height:200px;border-radius:30px;background:#ffffffb0;transform:rotate(40deg)"></i>'));
pas(2,'n1','n2',L,k=>L.forEach((e,i)=>{const f=k<.5?io(0,.47,k):1-io(.53,1,k);e.style.transform=`translateX(${(i?1:-1)*900*(1-sm(0,.5,f))}px) scale(${.6+f**2*5})`}))}
// 2. o que ja sabe primeiro
titulo(n2,'Comece pelo<br><em>que você sabe.</em>',T[2]+.35,0,{tam:122});
{[['Questão 1','essa eu sei!',1],['Questão 2','depois',0],['Questão 3','essa eu sei!',1],['Questão 4','depois',0],['Questão 5','essa eu sei!',1]].forEach(([q,r,ok],i)=>{const e=bloco(n2,[64,560+i*190,952,164],'#fff',`<div style="${txt(62)};line-height:164px;padding-left:44px">${q}</div><div style="position:absolute;right:40px;top:0;${txt(52,ok?'#12a66a':'#9a8fc0')};line-height:164px">${r}${ok?' ✔':' ⏳'}</div>`);surge(e,T[2]+.4+i*.07,{x:i%2?500:-500,y:0},.45);if(ok){const a=w(2,4)+i*.3;tl.to(e.firstChild,{background:'#c9f7dd',duration:.25},a);tl.fromTo(e,{scale:1.06},{scale:1,duration:.3,immediateRender:false},a)}})}
// PASSAGEM 3: uma seta gigante
{const s=peca(20,'left:0;top:-40px;width:2000px;height:2000px;background:#ff4f86;clip-path:polygon(0 0,75% 0,100% 50%,75% 100%,0 100%,18% 50%)',`<div style="position:absolute;left:640px;top:820px;${txt(240,'#fff')};white-space:nowrap">PULA ➜</div>`);
pas(3,'n2','n3',[s],k=>{const x=k<.5?lerp(-2050,-420,io(0,.47,k)):lerp(-420,1100,io(.53,1,k));s.style.transform=`translateX(${x}px)`})}
// 3. marca e segue
titulo(n3,'Empacou?<br><em>Marca e segue.</em>',T[3]+.35,0,{tam:132});
{const a=bloco(n3,[64,600,952,380],'#fffdf7',`<div style="${txt(80)};padding:60px 60px 0">Questão 4</div><div style="${txt(56,'#9a8fc0')};padding:30px 60px">volto nela depois…</div>`);surge(a,T[3]+.45,{y:250},.5);carimba(selo(n3,760,660,'★','#ffb000',120),w(3,4),-10);
const p=pilula(n3,1030,'⬇ segue em frente','#14104f','#fff',68,150);surge(p,w(3,6),{x:-600,y:0},.45);
const b=bloco(n3,[64,1230,952,300],'#c9f7dd',`<div style="${txt(80)};padding:46px 60px 0">Questão 5</div><div style="${txt(56,'#12a66a')};padding:24px 60px">essa dá! ✔</div>`);surge(b,w(3,8),{x:600,y:0},.45)}
// PASSAGEM 4: numeros de relogio tomam a tela
{const L=Array.from({length:12},(_,i)=>peca(20+i,`left:${(i%3)*360}px;top:${Math.floor(i/3)*480+60}px;width:360px;height:360px;border-radius:50%;background:${CO[i%5]};border:10px solid #fff;${txt(150,'#fff')};line-height:340px;text-align:center`,String(i+1)));
pas(4,'n3','n4',L,k=>L.forEach((e,i)=>{const o=i*.012,s=k<.5?io(o,o+.33,k):1-io(.53+o,.83+o,k);e.style.transform=`scale(${s*1.9}) rotate(${(1-s)*200}deg)`}))}
// 4. olho no relogio
titulo(n4,'Olho no<br><em>relógio.</em>',T[4]+.35,0,{tam:150});
{const r=n4.add(`<svg viewBox="-110 -110 220 220" style="position:absolute;left:190px;top:580px;width:700px;overflow:visible"><circle r="104" fill="#14104f"/><circle r="92" fill="#fff"/><path class="fat" fill="#ffd23f"/>${Array.from({length:12},(_,i)=>`<path d="M0 -84V-72" stroke="#14104f" stroke-width="5" stroke-linecap="round" transform="rotate(${i*30})"/>`).join('')}<path class="p" d="M0 8V-70" stroke="#ff2f5e" stroke-width="8" stroke-linecap="round"/><circle r="9" fill="#14104f"/></svg>`);surge(r,T[4]+.4,{scale:.3},.5);const p=$('.p',r),f=$('.fat',r),a=w(4,2),z=T[5]-.5;EXT.push(t=>{const g=cl((t-a)/(z-a))*240,q=g*Math.PI/180;p.setAttribute('transform','rotate('+g+')');f.setAttribute('d',g>0?`M0 0V-70A70 70 0 ${g>180?1:0} 1 ${(70*Math.sin(q)).toFixed(2)} ${(-70*Math.cos(q)).toFixed(2)}Z`:'')});
const c=pilula(n4,1370,'não gaste tudo em uma só','#ff2f5e','#fff',60,150);surge(c,w(4,7),{y:200},.45)}
// PASSAGEM 5: o gabarito se preenche
{const L=Array.from({length:28},(_,i)=>peca(20,`left:${(i%4)*270}px;top:${Math.floor(i/4)*275}px;width:272px;height:277px;background:${['#12b8a8','#2f6bff'][(i+Math.floor(i/4))%2]};${txt(140,'#fff')};line-height:270px;text-align:center`,'✔'));
pas(5,'n4','n5',L,k=>L.forEach((e,i)=>{const o=(i%4+Math.floor(i/4))*.017,s=k<.5?io(o,o+.28,k):1-io(.53+o,.8+o,k);e.style.transform=`scale(${s*1.01})`}))}
// 5. confere antes de entregar
titulo(n5,'Confira antes<br><em>de entregar.</em>',T[5]+.35,0,{tam:132});
{const f=bloco(n5,[64,600,952,760],'#fffdf7',`<div style="${txt(54,'#8a1cf0')};text-align:center;margin-top:36px;letter-spacing:.08em">GABARITO</div>`+[1,2,3,4,5].map(n=>`<div style="position:absolute;left:60px;top:${40+n*118}px;width:840px;height:96px;${txt(62)};line-height:96px">${n}${'ABCD'.split('').map((l,j)=>`<i class="q${n}${j}" style="position:absolute;left:${130+j*180}px;top:0;width:96px;height:96px;border-radius:50%;border:8px solid #14104f;box-sizing:border-box;font:800 44px/80px PJ;font-style:normal;text-align:center">${l}</i>`).join('')}</div>`).join(''));surge(f,T[5]+.4,{y:300},.5);
[[1,1],[2,3],[3,0],[5,2]].forEach(([n,j])=>tl.set($('.q'+n+j,f),{background:'#14104f',color:'#fff'},0));const al=caixa(n5,'',[84,1094,912,124],'','border-radius:40px;border:10px solid #ff2f5e');gsap.set(al,{opacity:0});tl.to(al,{opacity:1,duration:.15},w(5,4));tl.to(al,{opacity:0,duration:.2},w(5,7)+.5);tl.to($('.q41',f),{background:'#12a66a',color:'#fff',duration:.15},w(5,7)+.4);
const p=pilula(n5,1420,'nenhuma em branco ✔','#12a66a','#fff',62,140);surge(p,w(5,7)+.5,{y:150},.4)}
// PASSAGEM 6: uma maca gigante rola
{const m=peca(20,'left:-660px;top:-240px;width:2400px;height:2400px','<svg viewBox="-100 -100 200 200" style="width:2400px;height:2400px;overflow:visible"><circle r="100" fill="#ff2f5e"/><path d="M0 -96C0 -115 8 -125 18 -130" stroke="#7a4a1a" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M8 -112C30 -135 52 -120 52 -120C40 -98 20 -98 8 -112Z" fill="#1fd38a"/><path d="M-70 -30C-62 -55 -45 -68 -30 -72" stroke="#ffffff90" stroke-width="10" fill="none" stroke-linecap="round"/></svg>');
pas(6,'n5','n6',[m],k=>{const x=k<.5?lerp(-2300,0,io(0,.47,k)):lerp(0,2300,io(.53,1,k));m.style.transform=`translateX(${x}px) rotate(${x/9}deg)`})}
// 6. duvidas no Turmou
titulo(n6,'Dúvida antes<br><em>da prova?</em>',T[6]+.4,0,{tam:132});
{const f=fone(n6,['duvidas'],{x:228,y:540,scale:1.45});tl.fromTo(f.e,{y:2000,rotation:-8},{y:540,rotation:0,duration:.9,ease:'power4.out',immediateRender:false},T[6]+.3);tl.set(f.e,{y:2000},0)}
// PASSAGEM 7: apontador: lascas de lapis em espiral
{const m=circ('#ffb000',Array.from({length:12},(_,i)=>`<path d="M0 0L26 -97A100 100 0 0 1 60 -80Z" fill="${i%2?'#ffd23f':'#ff8a2a'}" transform="rotate(${i*30})"/>`).join('')+'<circle r="26" fill="#ffe3bd"/><circle r="9" fill="#14104f"/>');
pas(7,'n6','n7',[m],k=>{m.style.transform=`scale(${13*cresce(k)}) rotate(${-k*420}deg)`})}
// 7. pergunta final
titulo(n7,'Fácil primeiro<br><em>ou na ordem?</em>',T[7]+.35,0,{tam:120});
{fim(n7,'lg7',7);[['Começo pela fácil 😎','#12b8a8'],['Vou na ordem 🫡','#ff4f86']].forEach(([s,c],i)=>{const e=pilula(n7,1010+i*165,s,c,'#fff',58,140);surge(e,[w(7,4),w(7,7)][i],{x:i?500:-500,y:0},.5)});comenta(n7,[64,1370,952,146],'Qual dos dois é você?','Pela mais fácil!',w(7,9)-.1)}
fecha([['n0',0],['n1',T[1]+.6],['n2',T[2]+.6],['n3',T[3]+.6],['n4',T[4]+.6],['n5',T[5]+.6],['n6',T[6]+.6],['n7',T[7]+.6]]);
