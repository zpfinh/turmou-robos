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
const balao=(m,x,y,a,h,s,c,co,dir,fs=62)=>m.add(`<div style="position:absolute;left:${x}px;top:${y}px;width:${a}px;height:${h}px;border-radius:${dir?'70px 70px 16px 70px':'70px 70px 70px 16px'};background:${c};${txt(fs,co)};display:flex;align-items:center;justify-content:center;text-align:center;white-space:nowrap;box-shadow:0 30px 70px -14px #1a0050b0">${s}</div>`);
const avatar=(m,x,y,d,s,c)=>m.add(`<div style="position:absolute;left:${x}px;top:${y}px;width:${d}px;height:${d}px;border-radius:50%;background:${c};border:10px solid #fff;color:#fff;font:800 ${d*.38}px/${d-20}px PJ;text-align:center;box-shadow:0 26px 50px #1a005090">${s}</div>`);
// 0. gancho: a turma reunida e voce sozinho
titulo(n0,'Turma nova,<br><em>ninguém conhecido?</em>',0,0,{tam:104});
{const c=bloco(n0,[64,520,952,620],'#fff','');[['LU','#12b8a8',120,570],['AN','#ff4f86',380,540],['JP','#ffb000',640,590],['BI','#2f6bff',250,800],['DU','#8a1cf0',540,820]].forEach(([s,k,x,y],i)=>{const e=avatar(n0,x,y,240,s,k);tl.fromTo(e,{scale:.7},{scale:1,duration:.45,ease:'back.out(2.5)'},.1+i*.12);const q=w(0,3)+i*.12;tl.to(e,{y:-30,duration:.18,yoyo:true,repeat:1},q)});
const eu=avatar(n0,400,1200,280,'EU','#14104f');tl.fromTo(eu,{scale:.8},{scale:1,duration:.5,ease:'back.out(2.5)'},.4);carimba(selo(n0,604,1180,'?!','#ff2f5e',100),w(0,5),8);const p=pilula(n0,1490,'guarda estas ideias','#ffd23f','#14104f',54,88);surge(p,w(0,8)-.1,{y:120},.4)}
// PASSAGEM 1: portas de armario batem e abrem
{const P=[0,1,2,3].map(i=>peca(20,`left:${i*270}px;top:0;width:272px;height:1920px;background:${['#2f6bff','#12b8a8','#2f6bff','#12b8a8'][i]};box-shadow:inset 0 0 0 12px #ffffff40`,`<div style="margin:200px auto 0;width:150px">${'<i style="display:block;height:22px;border-radius:11px;background:#14104f60;margin-bottom:30px"></i>'.repeat(4)}</div><div style="position:absolute;left:190px;top:940px;width:40px;height:150px;border-radius:20px;background:#ffd23f"></div>`));
pas(1,'n0','n1',P,k=>P.forEach((e,i)=>{const o=i*.04,s=k<.5?io(o,o+.3,k):1-io(.55+o,.85+o,k);e.style.transformOrigin=(i<2?'0':'100%')+' 50%';e.style.transform=`scaleX(${s*1.02})`;e.style.left=(i*270)+'px';e.style.transformOrigin='0 50%'}),.75)}
// 1. vergonha e de muita gente
titulo(n1,'Outros também<br><em>têm vergonha.</em>',T[1]+.35,0,{tam:122});
{[['AN','#ff4f86',64,610,0],['LU','#12b8a8',806,870,1],['BI','#2f6bff',64,1130,0]].forEach(([s,c,x,y,d],i)=>{const t=T[1]+.45+i*.3,a=avatar(n1,x,y+20,210,s,c);surge(a,t,{scale:.2,y:0},.4);const b=balao(n1,d?110:306,y,660,210,['falo ou não falo?','e se for mico?','será que respondem?'][i],'#fff','#14104f',d,58);surge(b,t+.25,{x:d?-300:300,y:0},.45)});carimba(selo(n1,250,1400,'não é só você','#8a1cf0',68),w(1,6))}
// PASSAGEM 2: um aviaozinho de papel gigante atravessa, deixando um rastro que cobre a tela
{const f=peca(20,'left:0;top:0;width:1080px;height:1920px;background:#ffd23f'),a=peca(21,'left:0;top:660px;width:600px;height:500px','<svg viewBox="0 0 600 500" style="width:600px;height:500px;overflow:visible"><path d="M600 250L0 0L130 250L0 500Z" fill="#fff" stroke="#14104f" stroke-width="12" stroke-linejoin="round"/><path d="M600 250H130L0 0" fill="none" stroke="#14104f" stroke-width="12"/></svg>');
pas(2,'n1','n2',[f,a],k=>{const x=k<.5?lerp(-620,1180,io(0,.47,k)):lerp(-620,1180,io(.53,1,k));a.style.transform=`translate(${x}px,${Math.sin(k*12)*60}px)`;f.style.clipPath=k<.5?`inset(0 ${1080-cl(x+200,0,1080)}px 0 0)`:`inset(0 0 0 ${cl(x+200,0,1080)}px)`},.75)}
// 2. pergunta facil
titulo(n2,'1. Faz uma<br><em>pergunta fácil.</em>',T[2]+.35,0,{tam:128});
{const a=balao(n2,64,620,800,250,'Qual é a próxima<br>aula?','#fff','#14104f',0,72);surge(a,w(2,2)-.1,{x:-400,y:0},.5);const e=avatar(n2,64,910,190,'EU','#8a1cf0');surge(e,T[2]+.5,{scale:.2,y:0},.4);const b=balao(n2,316,1140,700,190,'Acho que é História!','#ffd23f','#14104f',1,60);surge(b,w(2,8),{x:400,y:0},.45);const f=avatar(n2,826,1360,190,'BI','#2f6bff');surge(f,w(2,8),{scale:.2,y:0},.4)}
// PASSAGEM 3: uma mochila sobe e engole a tela
{const m=peca(20,'left:-160px;top:0;width:1400px;height:2600px','<svg viewBox="0 0 1400 2600" style="width:1400px;height:2600px"><path d="M520 170C520 -20 880 -20 880 170" fill="none" stroke="#14104f" stroke-width="80"/><rect x="0" y="130" width="1400" height="2340" rx="420" fill="#ff4f86"/><rect x="180" y="1200" width="1040" height="900" rx="200" fill="#c22b6a"/><path d="M180 1430H1220" stroke="#ffd23f" stroke-width="40" stroke-dasharray="50 24"/><rect x="640" y="1420" width="120" height="220" rx="50" fill="#ffd23f"/></svg>');
pas(3,'n2','n3',[m],k=>{const y=k<.5?lerp(1950,-380,io(0,.47,k)):lerp(-380,-2700,io(.53,1,k));m.style.transform=`translateY(${y}px) rotate(${Math.sin(k*8)*4}deg)`},.75)}
// 3. repete o nome
titulo(n3,'2. Repete<br><em>o nome.</em>',T[3]+.35,0,{tam:150});
{const c=bloco(n3,[190,610,700,430],'#fff',`<div style="height:130px;background:#2f6bff;${txt(62,'#fff')};line-height:126px;text-align:center">Meu nome é</div><div style="${txt(150)};line-height:290px;text-align:center">Caio</div>`);gsap.set(c,{rotation:-3});surge(c,T[3]+.45,{scale:.4,fica:-3},.55);const b=balao(n3,160,1130,860,210,'“Prazer, Caio!”','#ffd23f','#14104f',1,82);surge(b,w(3,4),{x:400,y:0},.45);carimba(selo(n3,200,1400,'Caio, Caio ✔','#12a66a',66),w(3,8))}
// PASSAGEM 4: uma etiqueta gigante gira e cola na tela
{const e=peca(20,'left:-260px;top:-160px;width:1600px;height:2240px;border-radius:90px;background:#2f6bff;border:40px solid #fff;box-shadow:0 0 90px #0008',`<div style="margin-top:880px;text-align:center;${txt(330,'#fff')}">OLÁ!</div>`);
pas(4,'n3','n4',[e],k=>{const s=k<.5?io(0,.47,k):1-io(.53,1,k);e.style.transform=`scale(${s}) rotate(${k<.5?-90*(1-s):90*(1-s)}deg)`},.75)}
// 4. aceita um convite
titulo(n4,'3. Aceita<br><em>um convite.</em>',T[4]+.35,0,{tam:140});
{const a=balao(n4,64,610,880,210,'Quer sentar com a gente?','#14104f','#fff',0,62);surge(a,T[4]+.55,{x:-400,y:0},.45);const m=bloco(n4,[190,940,700,330],'#ffb000',`<div style="${txt(150,'#fff')};line-height:326px;text-align:center">Bora!</div>`,'border-radius:165px');surge(m,w(4,3),{scale:.3},.5);tremor(w(4,3)+.25,.4);[['LU','#12b8a8'],['AN','#ff4f86'],['EU','#8a1cf0'],['JP','#2f6bff']].forEach(([s,c],i)=>{const e=avatar(n4,72+i*244,1340,204,s,c);surge(e,i==2?w(4,8):T[4]+.7+i*.12,{scale:.2,y:80},.45)})}
// PASSAGEM 5: uma bola de papel amassado cresce e toma a tela
{const b=peca(20,'left:240px;top:660px;width:600px;height:600px','<svg viewBox="-100 -100 200 200" style="width:600px;height:600px;overflow:visible"><path d="M-95 -30L-70 -75L-20 -98L40 -90L85 -55L98 5L80 62L35 96L-30 92L-78 60L-98 15Z" fill="#fbfaf4" stroke="#8a7fc0" stroke-width="3"/><path d="M-70 -75L-20 -30L40 -90M-20 -30L-98 15M-20 -30L30 20L98 5M30 20L35 96M30 20L-30 92L-78 60M85 -55L30 20" fill="none" stroke="#b9aee6" stroke-width="3"/></svg>');
pas(5,'n4','n5',[b],k=>{const s=k<.5?4.8*io(0,.47,k):4.8*(1-io(.53,1,k));b.style.transform=`rotate(${k*540}deg) scale(${s})`},.75)}
// 5. leva tempo
titulo(n5,'Amizade leva<br><em>um tempo.</em>',T[5]+.4,0,{tam:136});
{[['Dia 1','um oi','🌱','#ff4f86'],['Dia 2','uma conversa','🌿','#ffb000'],['Depois','uma dupla no trabalho','🌳','#12b8a8']].forEach(([d,s,i,c],k)=>{const e=linha(n5,620+k*270,i,`<small style="display:block;font-size:44px;color:#6a58a8">${d}</small>${s}`,c,230,60);surge(e,[T[5]+.5,w(5,5),w(5,7)][k],{x:k%2?500:-500,y:0},.45)});const p=pilula(n5,1420,'sem pressa 😉','#ffd23f','#14104f',60,130);surge(p,w(5,9),{y:160},.4)}
// PASSAGEM 6: degraus... um sinal da escola toca e suas ondas enchem a tela
{const A=['#8a1cf0','#2f6bff','#12b8a8'].map((c,i)=>peca(20+i,`inset:0;background:${c}`)),s=peca(24,'left:340px;top:700px;width:400px;height:440px','<svg viewBox="0 0 200 220" style="width:400px;height:440px;overflow:visible"><path d="M100 20C55 20 45 60 45 105C45 145 20 155 20 170H180C180 155 155 145 155 105C155 60 145 20 100 20Z" fill="#ffd23f" stroke="#14104f" stroke-width="10" stroke-linejoin="round"/><circle cx="100" cy="190" r="20" fill="#14104f"/></svg>');
pas(6,'n5','n6',[...A,s],k=>{A.forEach((e,i)=>{const r=k<.5?1300*io(i*.06,.35+i*.06,k):1300*(1-io(.53+(2-i)*.05,.88+(2-i)*.05,k));e.style.clipPath=`circle(${r}px at 540px 920px)`});s.style.transformOrigin='50% 0';s.style.transform=`scale(${k<.5?io(0,.15,k):1-io(.75,.95,k)}) rotate(${Math.sin(k*55)*18}deg)`},.75)}
// 6. codigo da escola no Turmou
titulo(n6,'Entra com o<br><em>código da escola.</em>',T[6]+.4,0,{tam:118});
{const L=['codigo0','codigo1','codigo2','codigo3','codigo4','codigo5','codigo6','codigo7','codigo8','codigo9','codigo10','feed-topo'];const f=fone(n6,L,{x:228,y:540,scale:1.45});tl.fromTo(f.e,{y:2000,rotation:-8},{y:540,rotation:0,duration:.9,ease:'power4.out',immediateRender:false},T[6]+.3);tl.set(f.e,{y:2000},0);const a=w(6,3),z=w(6,9);L.slice(1,11).forEach((n,i)=>f.mostra(n,a+(z-a)*i/10));f.brota('feed-topo',[195,520],w(6,11))}
// PASSAGEM 7: carteiras deslizam em fileiras
{const C=Array.from({length:10},(_,i)=>peca(20,`left:${(i%2)*540}px;top:${Math.floor(i/2)*384}px;width:542px;height:386px`,`<div style="height:100%;border-radius:40px;background:${CO[(Math.floor(i/2)+i%2)%5]};box-shadow:inset 0 0 0 14px #ffffff50"><div style="margin:0 60px;padding-top:90px"><div style="height:120px;border-radius:30px;background:#fff"></div></div></div>`));
pas(7,'n6','n7',C,k=>C.forEach((e,i)=>{const o=Math.floor(i/2)*.035,d=i%2?1:-1,x=k<.5?d*600*(1-io(o,o+.3,k)):-d*1200*io(.53+o,.82+o,k);e.style.transform=`translateX(${x}px)`}),.75)}
// 7. pergunta final
titulo(n7,'Já foi o<br><em>aluno novo?</em>',T[7]+.35,0,{tam:150});
{fim(n7,'lg7',7);[['Já fui! 🙋','#12b8a8'],['Ainda não 👀','#ff4f86']].forEach(([q,c],i)=>{const e=bloco(n7,[64,1020+i*165,952,140],c,`<div style="${txt(60,'#fff')};line-height:136px;text-align:center">${q}</div>`,'border-radius:70px');surge(e,T[7]+.7+i*.25,{x:i?500:-500,y:0},.45)});comenta(n7,[64,1370,952,146],'Como foi o seu primeiro dia?','Fiz amizade no recreio 😄',w(7,7)-.3)}
fecha([['n0',0],['n1',T[1]+.6],['n2',T[2]+.6],['n3',T[3]+.6],['n4',T[4]+.6],['n5',T[5]+.6],['n6',T[6]+.6],['n7',T[7]+.6]]);
