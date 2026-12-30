const fs=require('fs'),{abre,A:U,R:RAIZ}=require('../amb');const css=fs.readFileSync('estilo.css','utf8').replace(/@U/g,U);
// grade 10 x 11: letras de fundo sorteadas com semente fixa, palavras escondidas na horizontal e na vertical
const N=10,M=11,G=Array.from({length:M},()=>Array(N).fill(''));
const P=[['FOCO',0,1,1,0],['AMIZADE',2,0,1,0],['CORAGEM',1,9,0,1],['SORTE',4,3,1,0],['CALMA',3,0,0,1],['FERIAS',6,2,1,0],['SONO',8,5,1,0],['LIVROS',9,3,1,0],['NOTA',10,1,1,0],['PAZ',8,1,1,0]];
for(const[p,l,c,dx,dy]of P)[...p].forEach((ch,i)=>{const y=l+dy*i,x=c+dx*i;if(y>=M||x>=N||(G[y][x]&&G[y][x]!==ch))throw Error('nao coube '+p+' '+y+','+x);G[y][x]=ch});
let s=11;const R=()=>(s=(s*16807)%2147483647)/2147483647,F='BCDFGHJKLMNPQRSTVXZAEIOU';
for(const l of G)for(let i=0;i<N;i++)if(!l[i])l[i]=F[R()*F.length|0];
console.log(G.map(l=>l.join(' ')).join('\n'));
fs.writeFileSync('temp/caca0101.html',`<!doctype html><meta charset="utf-8"><style>${css}
#s{height:1350px;background:radial-gradient(circle at 100% 0,#12dcc0,transparent 40%),radial-gradient(circle at 0 30%,#ff4f86,transparent 36%),radial-gradient(circle at 100% 100%,#8a1cf0,transparent 50%),#2a1480}
h1{position:absolute;left:0;right:0;top:44px;text-align:center;font:800 92px/1.04 PJ;letter-spacing:-.055em;color:#fff}h1 b{color:#ffd23f}
h2{position:absolute;left:0;right:0;top:254px;text-align:center;font:700 40px PJ;color:#fff}
.g{position:absolute;left:40px;top:328px;width:1000px;height:868px;padding:22px 30px;border-radius:52px;background:#fffdf7;display:grid;grid-template-columns:repeat(10,1fr);grid-template-rows:repeat(11,1fr);box-shadow:0 40px 90px -16px #07002ac0}
.g i{font:800 52px/1 PJ;font-style:normal;color:#14104f;display:flex;align-items:center;justify-content:center}
.pe{position:absolute;left:36px;right:36px;top:1222px;height:106px;border-radius:53px;background:#fff;display:flex;align-items:center;justify-content:space-between;padding:0 48px 0 34px;font:800 40px PJ;letter-spacing:-.04em;color:#14104f}.pe .logo{position:static;width:300px;height:auto;margin-top:-16px}
</style><div id="s"><h1>As 3 primeiras palavras<br>são o seu <b>2027</b></h1><h2>Olhe a grade e anote as que aparecerem primeiro</h2><div class="g">${G.flat().map(c=>`<i>${c}</i>`).join('')}</div><div class="pe"><span id="L"></span>Quais você achou?</div></div><script src="${U}logo.js"></script><script>document.body.insertAdjacentHTML('beforeend',DEFS);L.outerHTML=LOGO</script>`);
(async()=>{const b=await abre();const p=await b.newPage({viewport:{width:1080,height:1350}});await p.goto(RAIZ+'temp/caca0101.html');await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:'saida/caca0101.jpg',type:'jpeg',quality:94});await b.close()})();
