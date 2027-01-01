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
titulo(n0,'Cidade famosa<br><em>é a capital?</em>',0,0,{tam:132});
{[['Toronto','🇨🇦'],['Istambul','🇹🇷'],['Casablanca','🇲🇦']].forEach(([s,f],i)=>{const e=bloco(n0,[64,560+i*270,952,232],'#fff',`<div style="${txt(100)};line-height:232px;padding-left:60px;white-space:nowrap">${s}</div><div style="position:absolute;right:60px;top:0;${txt(120,CO[i*2%5])};line-height:232px">?</div>`);tl.fromTo(e,{x:i%2?60:-60,scale:.94},{x:0,scale:1,duration:.5,ease:'back.out(2)',immediateRender:false},.05+i*.12);tl.to(e,{scale:1.05,duration:.18,yoyo:true,repeat:1},w(0,3)+i*.25)});carimba(selo(n0,330,1390,'Nem sempre!','#ff2f5e',76),w(0,11),-6)}
// pergunta com duas opcoes e contagem
const pergunta=(m,i,opc,ta,tb)=>{opc.forEach((s,k)=>{const e=bloco(m,[64,600+k*310,952,272],'#fff',`<div style="position:absolute;left:44px;top:66px;width:140px;height:140px;border-radius:50%;background:${['#ff4f86','#2f6bff'][k]};${txt(80,'#fff')};line-height:140px;text-align:center">${'AB'[k]}</div><div style="${txt(106)};line-height:272px;padding-left:230px;white-space:nowrap">${s}</div>`);surge(e,k?tb:ta,{x:k?600:-600,y:0},.45)});
const z=bola(m,390,1240,300,'#ffb000','?',160),a=S[i].at(-1)[2]+.05,b=T[i+1]-.45;surge(z,T[i]+.5,{scale:.3},.4);EXT.push(t=>{const k=cl((t-a)/(b-a),0,.999);z.textContent=t<a?'?':3-Math.floor(k*3);z.style.scale=t>a&&t<b?1+.18*(1-(k*3%1)):1})};
// resposta: capital certa em verde e a cidade famosa abaixo
const resposta=(m,cap,pais,outra,rot,ta,tb)=>{const c=bloco(m,[64,600,952,520],'#12a66a',`<div style="${txt(54,'#fff')};text-align:center;margin-top:60px;letter-spacing:.08em">CAPITAL ${pais}</div><div style="${txt(190,'#fff')};text-align:center;margin-top:50px;white-space:nowrap">${cap}</div><div style="width:130px;height:130px;margin:30px auto 0;color:#fff">${VI}</div>`);surge(c,ta,{scale:.3},.5);tremor(ta+.35,.5);const o=bloco(m,[64,1200,952,300],'#fff',`<div style="${txt(106)};text-align:center;margin-top:46px">${outra}</div><div style="${txt(54,'#ff2f6a')};text-align:center;margin-top:18px">${rot}</div>`);surge(o,tb,{y:350},.5)};
// PASSAGEM 1: um globo gira e toma a tela
{const g=circ('#2f6bff','<path d="M-70 -55C-40 -80 10 -70 5 -40S-30 -20 -20 10S-55 40 -75 10S-85 -40 -70 -55ZM30 0C60 -20 95 0 80 40S40 80 30 55S10 20 30 0ZM35 -75C55 -70 75 -50 60 -45S30 -55 35 -75Z" fill="#1fd38a"/>');
pas(1,'n0','n1',[g],k=>{g.style.transform=`scale(${12*cresce(k)}) rotate(${k*240}deg)`})}
// 1. Canada
titulo(n1,'Capital do<br><em>Canadá?</em>',T[1]+.35,0,{tam:150});pergunta(n1,1,['Toronto','Ottawa'],w(1,7)-.15,w(1,9)-.1);
// PASSAGEM 2: um alfinete de mapa cai e a cabeca enche a tela
{const p=peca(20,'left:240px;top:660px;width:600px;height:600px','<svg viewBox="-100 -100 200 200" style="width:600px;height:600px;overflow:visible"><path d="M-82 45L0 190L82 45Z" fill="#ff2f5e"/><circle r="100" fill="#ff2f5e"/><circle r="34" fill="#fff"/></svg>');
pas(2,'n1','n2',[p],k=>{const y=k<.5?lerp(-1500,0,sm(0,.2,k)):lerp(0,1700,io(.8,1,k)),s=k<.5?1+14*io(.18,.47,k):1+14*(1-io(.53,.84,k));p.style.transform=`translateY(${y}px) scale(${s})`},.8);tremor(T[2]-.55,.6)}
// 2. Ottawa
titulo(n2,'É <em>Ottawa!</em>',T[2]+.35,0,{tam:180});resposta(n2,'Ottawa','DO CANADÁ','Toronto','é a maior cidade',T[2]+.45,w(2,2));
// PASSAGEM 3: um mapa se desdobra em quatro partes
{const L=[0,1,2,3].map(i=>peca(20,`left:${i*270}px;top:0;width:272px;height:1920px;background:${i%2?'#e9d9a6':'#fff1c4'};transform-origin:${i%2?'100%':'0'} 50%`,`<svg viewBox="${i*270} 0 270 1920" style="width:272px;height:1920px"><path d="M-40 300C300 500 200 900 560 1000S800 1500 1130 1600" fill="none" stroke="#ff4f86" stroke-width="22" stroke-dasharray="50 34"/><path d="M0 1350C250 1200 500 1500 700 1300S950 1000 1080 1100" fill="none" stroke="#2f6bff" stroke-width="60"/><circle cx="330" cy="620" r="130" fill="#7fe0a8"/><circle cx="820" cy="520" r="180" fill="#7fe0a8"/></svg>`));
pas(3,'n2','n3',L,k=>L.forEach((e,i)=>{const o=i*.05,s=k<.5?io(o,o+.3,k):1-io(.53+o,.8+o,k);e.style.transformOrigin=(k<.5?'0':'100%')+' 50%';e.style.transform=`scaleX(${s})`}))}
// 3. Turquia
titulo(n3,'Capital da<br><em>Turquia?</em>',T[3]+.35,0,{tam:150});pergunta(n3,3,['Istambul','Ancara'],w(3,6)-.15,w(3,8)-.1);
// PASSAGEM 4: um balao de ar quente sobe
{const b=peca(20,'left:0;top:0;width:1080px;height:1920px','<svg viewBox="0 0 1080 1920" style="width:1080px;height:1920px;overflow:visible"><ellipse cx="540" cy="900" rx="1000" ry="1250" fill="#ff4f86"/><ellipse cx="540" cy="900" rx="650" ry="1250" fill="#ffb000"/><ellipse cx="540" cy="900" rx="300" ry="1250" fill="#12b8a8"/><path d="M200 2080L430 2500M880 2080L650 2500" stroke="#14104f" stroke-width="24"/><rect x="390" y="2480" width="300" height="240" rx="40" fill="#a8632a"/></svg>');
pas(4,'n3','n4',[b],k=>{const y=k<.5?lerp(2300,0,io(0,.47,k)):lerp(0,-3100,io(.53,1,k));b.style.transform=`translateY(${y}px)`},.8)}
// 4. Ancara
titulo(n4,'É <em>Ancara!</em>',T[4]+.35,0,{tam:180});resposta(n4,'Ancara','DA TURQUIA','Istambul','é enorme, mas não é a capital',T[4]+.45,w(4,2));
// PASSAGEM 5: uma mala se fecha
{const M=s=>peca(20,`left:0;width:1080px;height:962px;top:${s?958:0}px;background:#c97a2e;border:26px solid #8a4a14;border-radius:90px`,`<i style="position:absolute;left:200px;top:-26px;width:80px;height:962px;background:#ffd23f"></i><i style="position:absolute;right:200px;top:-26px;width:80px;height:962px;background:#ffd23f"></i><i style="position:absolute;left:390px;${s?'top:20px':'bottom:20px'};width:250px;height:110px;border-radius:30px;background:#fff1c4"></i>`),A=M(0),B=M(1);
pas(5,'n4','n5',[A,B],k=>{const f=k<.5?io(0,.46,k):1-io(.55,1,k);A.style.transform=`translateY(${-990*(1-f)}px) rotate(${-14*(1-f)}deg)`;B.style.transform=`translateY(${990*(1-f)}px) rotate(${14*(1-f)}deg)`});tremor(T[5]-.15,.6)}
// 5. Marrocos
titulo(n5,'Capital do<br><em>Marrocos?</em>',T[5]+.35,0,{tam:150});pergunta(n5,5,['Casablanca','Rabat'],w(5,6)-.15,w(5,8)-.1);
// PASSAGEM 6: uma bussola gira
{const c=circ('#fff','<circle r="88" fill="#14104f"/><path d="M0 -76L18 0H-18Z" fill="#ff4f86"/><path d="M0 76L18 0H-18Z" fill="#fff"/><circle r="9" fill="#ffd23f"/>');
pas(6,'n5','n6',[c],k=>{c.style.transform=`scale(${13*cresce(k)}) rotate(${io(0,1,k)*540}deg)`})}
// 6. Rabat
titulo(n6,'É <em>Rabat!</em>',T[6]+.35,0,{tam:180});resposta(n6,'Rabat','DO MARROCOS','Casablanca','é a maior cidade',T[6]+.45,w(6,2));
// PASSAGEM 7: um bilhete de viagem rasga ao meio
{const M=s=>peca(20,`top:0;height:1920px;width:600px;left:${s?480:0}px;background:#ffd23f;clip-path:polygon(${s?'60px 0,100% 0,100% 100%,60px 100%,120px 90%,30px 80%,120px 70%,30px 60%,120px 50%,30px 40%,120px 30%,30px 20%,120px 10%':'0 0,540px 0,600px 10%,510px 20%,600px 30%,510px 40%,600px 50%,510px 60%,600px 70%,510px 80%,600px 90%,540px 100%,0 100%'})`,`<div style="position:absolute;left:${s?190:70}px;top:820px;${txt(130)};white-space:nowrap">${s?'✈️':'VIAGEM'}</div>`),A=M(0),B=M(1);
pas(7,'n6','n7',[A,B],k=>{const e=io(0,.46,k),s=io(.55,1,k),y=-1950*(1-e);A.style.transform=`translate(${-700*s}px,${y}px) rotate(${-12*s}deg)`;B.style.transform=`translate(${700*s}px,${y}px) rotate(${12*s}deg)`})}
// 7. comenta
titulo(n7,'Quantas você<br><em>acertou?</em>',T[7]+.35,0,{tam:138});
{fim(n7,'lg7',7);[['As 3, mandei bem 😎','#12b8a8'],['Aprendi hoje 😅','#ff4f86']].forEach(([s,c],i)=>{const e=pilula(n7,1010+i*165,s,c,'#fff',60,140);surge(e,T[7]+.9+i*.3,{x:i?500:-500,y:0},.5)});comenta(n7,[64,1370,952,146],'Quantas: 0, 1, 2 ou 3?','Acertei 2!',w(7,4)-.2)}
fecha([['n0',0],['n1',T[1]+.6],['n2',T[2]+.6],['n3',T[3]+.6],['n4',T[4]+.6],['n5',T[5]+.6],['n6',T[6]+.6],['n7',T[7]+.6]]);
