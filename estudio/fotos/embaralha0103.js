const fs=require('fs'),{abre,A:U,R:RAIZ}=require('../amb');const css=fs.readFileSync('estilo.css','utf8').replace(/@U/g,U);
const P=[['DERCANO','#ff4f86'],['LACHIMO','#8a1cf0'],['CIRREOE','#12a68a'],['VOPAR','#2f6bff'],['RIASTOHI','#e8590c'],['TECABIOLIB','#c21fa0']];
const linha=([p,c],k)=>`<div class="ln"><b style="background:${c}">${k+1}</b><div class="pc">${[...p].map((l,i)=>`<i style="border-color:${c};transform:rotate(${[-4,3,-2,4,-3][(i+k)%5]}deg)">${l}</i>`).join('')}</div><u></u></div>`;
fs.writeFileSync('temp/embaralha0103.html',`<!doctype html><meta charset="utf-8"><style>${css}
#s{height:1350px;background:radial-gradient(circle at 100% 0,#ff8a4a,transparent 42%),radial-gradient(circle at 0 100%,#ff4f86,transparent 38%),#ffc629}
h1{position:absolute;left:54px;right:54px;top:44px;font:800 96px/1.04 PJ;letter-spacing:-.055em;color:#14104f;text-align:center}h1 b{color:#fff;-webkit-text-stroke:0;text-shadow:0 6px 0 #14104f}
.sub{position:absolute;left:0;right:0;top:262px;text-align:center;font:800 38px PJ;letter-spacing:-.02em;color:#14104f}
.bx{position:absolute;left:36px;right:36px;top:332px;height:880px;display:flex;flex-direction:column;gap:14px}
.ln{position:relative;flex:1;background:#fffdf7;border-radius:32px;box-shadow:0 16px 34px -10px #7a3a00a0}
.ln>b{position:absolute;left:20px;top:24px;width:68px;height:68px;border-radius:50%;color:#fff;font:800 38px/68px PJ;text-align:center}
.pc{position:absolute;left:112px;top:18px;display:flex;gap:8px}.pc i{width:76px;height:82px;border:6px solid;border-radius:18px;background:#fff;font:800 52px/68px PJ;font-style:normal;text-align:center;color:#14104f}
.ln u{position:absolute;left:114px;right:34px;bottom:6px;height:0;border-bottom:5px dotted #14104f55;text-decoration:none;font:700 24px PJ;color:#14104f90;line-height:0}
.pe{position:absolute;left:36px;right:36px;top:1230px;height:100px;border-radius:50px;background:#14104f;color:#fff;font:800 40px/98px PJ;letter-spacing:-.03em;text-align:center}
</style><div id="s"><h1>Desembaralhe<br><b>as palavras da escola!</b></h1><div class="sub">Sem acento. Quantas você consegue em 1 minuto?</div><div class="bx">${P.map(linha).join('')}</div><div class="pe">Comenta de 1 a 6 👇  @turmou_escola</div></div>`);
(async()=>{const b=await abre();const p=await b.newPage({viewport:{width:1080,height:1350}});await p.goto(RAIZ+'temp/embaralha0103.html');await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:'saida/embaralha0103.jpg',type:'jpeg',quality:94});await b.close()})();
