const fs=require('fs'),{abre,A:U,R:RAIZ}=require('../amb');const css=fs.readFileSync('estilo.css','utf8').replace(/@U/g,U);
const Q=[['😴','Estudei na<br>véspera'],['🎒','Esqueci o<br>material'],['🖊️','Pedi caneta<br>emprestada'],['😳','“Era para<br>hoje?!”'],
['✍️','Copiei a lousa<br>correndo'],['😶','Deu branco<br>na prova'],['🤭','Ri na hora<br>errada'],['🤝','Fiz amizade<br>nova'],
['📓','Jurei manter<br>o caderno<br>em dia'],['⏰','Contei os<br>minutos para<br>o sinal'],['😲','Tirei nota<br>melhor do que<br>esperava'],['🥱','Quase cochilei<br>na aula'],
['🙈','Chamei a prof<br>de “mãe”'],['🧢','Perdi a tampa<br>da caneta'],['🙋','Perguntei<br>mesmo com<br>vergonha'],['💡','Finalmente<br>entendi a<br>matéria']];
const C=['#ffd9e8','#fff1a8','#c4f4e6','#c8ecff','#e3d4ff'];
fs.writeFileSync('temp/bingo1231.html',`<!doctype html><meta charset="utf-8"><style>${css}
#s{height:1350px;background:radial-gradient(circle at 0 0,#ff4f86,transparent 42%),radial-gradient(circle at 100% 14%,#ffb000,transparent 34%),radial-gradient(circle at 100% 100%,#2f6bff,transparent 52%),#4a17c9}
h1{position:absolute;left:0;right:0;top:44px;text-align:center;font:800 112px/1 PJ;letter-spacing:-.055em;color:#fff}h1 b{color:#ffd23f}
h2{position:absolute;left:0;right:0;top:178px;text-align:center;font:700 40px PJ;color:#fff}
.g{position:absolute;left:28px;top:260px;width:1024px;display:grid;grid-template-columns:repeat(4,1fr);grid-auto-rows:226px;gap:12px}
.c{border-radius:34px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;box-shadow:0 16px 34px -12px #12004db0;color:#14104f;text-align:center}
.c em{font:normal 64px/1.1 "Noto Color Emoji","Segoe UI Emoji"}.c p{font:800 30px/1.12 PJ;letter-spacing:-.03em;white-space:nowrap}
.pe{position:absolute;left:36px;right:36px;top:1222px;height:106px;border-radius:53px;background:#fff;display:flex;align-items:center;justify-content:space-between;padding:0 48px 0 34px;font:800 40px PJ;letter-spacing:-.04em;color:#14104f}.pe .logo{position:static;width:300px;height:auto;margin-top:-16px}
</style><div id="s"><h1>Bingo do <b>ano escolar</b></h1><h2>Marque o que aconteceu com você este ano</h2><div class="g">${Q.map(([e,t],i)=>`<div class="c" style="background:${C[(i+(i>>2))%5]}"><em>${e}</em><p>${t}</p></div>`).join('')}</div><div class="pe"><span id="L"></span>Quantos você marcou?</div></div><script src="${U}logo.js"></script><script>document.body.insertAdjacentHTML('beforeend',DEFS);L.outerHTML=LOGO</script>`);
(async()=>{const b=await abre();const p=await b.newPage({viewport:{width:1080,height:1350}});await p.goto(RAIZ+'temp/bingo1231.html');await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:'saida/bingo1231.jpg',type:'jpeg',quality:94});await b.close()})();
