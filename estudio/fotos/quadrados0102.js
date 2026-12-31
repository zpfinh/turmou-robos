const fs=require('fs'),{abre,A:U,R:RAIZ}=require('../amb');const css=fs.readFileSync('estilo.css','utf8').replace(/@U/g,U);
// grade 4 x 4: ao todo 30 quadrados (16 + 9 + 4 + 1)
const C=['#ff4f86','#ffb000','#12b8a8','#2f6bff'],L=800,q=L/4;
const casas=Array.from({length:16},(_,k)=>`<rect x="${(k%4)*q}" y="${(k>>2)*q}" width="${q}" height="${q}" fill="${C[((k%4)+(k>>2))%4]}"/>`).join('');
const linhas=Array.from({length:5},(_,i)=>`<path d="M${i*q} 0V${L}M0 ${i*q}H${L}" stroke="#14104f" stroke-width="16" stroke-linecap="round"/>`).join('');
fs.writeFileSync('temp/quadrados0102.html',`<!doctype html><meta charset="utf-8"><style>${css}
#s{height:1350px;background:radial-gradient(circle at 100% 0,#e02bd8,transparent 46%),radial-gradient(circle at 0 100%,#2f6bff,transparent 50%),#3a15a0}
h1{position:absolute;left:0;right:0;top:52px;text-align:center;font:800 96px/1.06 PJ;letter-spacing:-.055em;color:#fff}h1 b{color:#ffd23f}
h2{position:absolute;left:0;right:0;top:282px;text-align:center;font:700 40px PJ;color:#fff}
.g{position:absolute;left:100px;top:356px;width:880px;height:830px;border-radius:52px;background:#fffdf7;display:flex;align-items:center;justify-content:center;box-shadow:0 40px 90px -16px #07002ac0}
.g svg{width:760px;height:760px;overflow:visible}
.pe{position:absolute;left:36px;right:36px;top:1222px;height:106px;border-radius:53px;background:#fff;display:flex;align-items:center;justify-content:space-between;padding:0 48px 0 34px;font:800 40px PJ;letter-spacing:-.04em;color:#14104f}.pe .logo{position:static;width:300px;height:auto;margin-top:-16px}
</style><div id="s"><h1>Quantos <b>quadrados</b><br>você vê?</h1><h2>Dica: são mais de 16. Conta os grandes também!</h2><div class="g"><svg viewBox="0 0 ${L} ${L}">${casas}${linhas}</svg></div><div class="pe"><span id="L"></span>Comenta o número!</div></div><script src="${U}logo.js"></script><script>document.body.insertAdjacentHTML('beforeend',DEFS);L.outerHTML=LOGO</script>`);
(async()=>{const b=await abre();const p=await b.newPage({viewport:{width:1080,height:1350}});await p.goto(RAIZ+'temp/quadrados0102.html');await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:'saida/quadrados0102.jpg',type:'jpeg',quality:94});await b.close()})();
