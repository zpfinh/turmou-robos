// Confere os posts criados pela tarefa diária e traz para a agenda só o que é novo e válido.
// uso: node confere-agenda.mjs <pasta do ramo com novos.json e estudio/entrega>
import fs from 'node:fs';
const HORA={12:'reel',17:'foto',19:'reel'},DIA=864e5;
export function confere(novos,agenda,feitos,agora,tamanho){
 if(!Array.isArray(novos)||!novos.length||novos.length>3)throw Error('novos.json precisa ter de 1 a 3 posts.');
 const saida=[];
 for(const n of novos){const e=m=>{throw Error(`${n?.id}: ${m}`)};
  const m=/^(20\d\d-\d\d-\d\d)T(12|17|19):00:00-03:00$/.exec(n.quando||'');if(!m)e('horário inválido');
  const falta=Date.parse(n.quando)-agora;if(falta<10*6e4||falta>3*DIA)e('fora do prazo (de 10 minutos a 3 dias)');
  if(n.tipo!==HORA[+m[2]])e('tipo não combina com o horário');
  if(!/^20\d\d-\d\d-\d\d-[123]$/.test(n.id)||!n.id.startsWith(m[1]))e('id inválido');
  if(!(n.tipo==='reel'?/^[a-z0-9-]+\.mp4$/:/^[a-z0-9-]+\.jpg$/).test(n.arquivo||''))e('nome de arquivo inválido');
  const todos=[...agenda,...saida];
  if(todos.some(a=>a.id===n.id||Date.parse(a.quando)===Date.parse(n.quando))||feitos.some(f=>f.id===n.id))e('horário já ocupado');
  if(todos.some(a=>a.arquivo===n.arquivo||a.legenda.trim()===String(n.legenda).trim()))e('repetido');
  const L=n.legenda;if(typeof L!=='string'||L.length<60||L.length>2200||!/#turmou\b/.test(L)||(L.match(/#/g)||[]).length>8)e('legenda fora do padrão');
  if(n.tipo==='foto'&&!(n.alt?.length>=20))e('falta a descrição da foto');
  const t=tamanho(n.arquivo);if(!(t>(n.tipo==='reel'?1e6:3e4)&&t<(n.tipo==='reel'?9e7:8e6)))e('arquivo ausente ou de tamanho estranho');
  saida.push({id:n.id,quando:n.quando,tipo:n.tipo,arquivo:n.arquivo,aprovado:true,ia:n.tipo==='reel',...(n.tipo==='foto'?{alt:n.alt}:{}),legenda:L})}
 return saida}
if(process.argv[1]?.endsWith('confere-agenda.mjs')){const R=process.argv[2],le=f=>JSON.parse(fs.readFileSync(f)),E=R+'/estudio/entrega/';const agenda=le('agenda.json');
 const ok=confere(le(R+'/estudio/novos.json'),agenda,le('publicados.json'),Date.now(),a=>fs.existsSync(E+a)?fs.statSync(E+a).size:0);
 for(const n of ok)fs.copyFileSync(E+n.arquivo,'midia/'+n.arquivo);fs.writeFileSync('agenda.json',JSON.stringify([...agenda,...ok],null,1)+'\n');console.log('AGENDADO '+ok.map(n=>n.id+' '+n.arquivo).join(', '))}
