// Só leitura: nenhuma chamada aqui publica ou altera algo no Instagram.
import fs from 'node:fs';
import {linkTemporario} from './postar.mjs';
const t=process.env.IG_TOKEN||'',R={em:new Date().toISOString(),chaveExiste:!!t,chaveTemEspacos:t!==t.trim()};
const limpa=s=>{s=String(s);return t?s.split(t).join('***').split(t.trim()||t).join('***'):s};
const le=async c=>{const r=await fetch('https://graph.instagram.com/v27.0'+c,{headers:{Authorization:`Bearer ${t.trim()}`}});const j=await r.json().catch(()=>({}));if(!r.ok||j.error)throw Error(limpa(`${r.status}: ${j.error?.message||'sem detalhe'}`));return j};
if(t.trim())try{const e=await le('/me?fields=user_id,username,account_type'),c=e.data?.[0]||e;R.conta=c.username;R.tipo=c.account_type;
 try{const l=await le(`/${c.user_id}/content_publishing_limit?fields=quota_usage,config`);R.podePublicar=true;R.limite=l.data?.[0]}catch(x){R.podePublicar=false;R.erroPublicar=limpa(x.message)}
 try{const m=await le(`/${c.user_id}/media?fields=id&limit=1`);R.lePosts=Array.isArray(m.data)}catch(x){R.lePosts=false;R.erroPosts=limpa(x.message)}
}catch(x){R.erroConta=limpa(x.message)}
R.arquivos={};for(const i of JSON.parse(fs.readFileSync('agenda.json')))try{const u=await linkTemporario(i.arquivo,{repo:process.env.GITHUB_REPOSITORY,sha:process.env.GITHUB_SHA,chave:process.env.GH_CHAVE});R.arquivos[i.arquivo]=(await fetch(u,{method:'HEAD'})).status}catch(x){R.arquivos[i.arquivo]='falhou'}
fs.writeFileSync('resultado.json',JSON.stringify(R,null,1)+'\n');
// teste 1798379955
{const s=t.trim();R.formato={tipo:/^IG/.test(s)?'chave do Instagram':/^EA/.test(s)?'chave do Facebook':/^[0-9a-f]{32}$/i.test(s)?'chave secreta do aplicativo':/^\d+$/.test(s)?'só números (ID)':/^gh[pousr]_|^github_/.test(s)?'chave do GitHub':'desconhecido',tamanho:s.length<20?'menos de 20':s.length<60?'20 a 59':s.length<120?'60 a 119':'120 ou mais',espacoNoMeio:/\s/.test(s),aspas:/["'“”]/.test(s),reticenciasOuAsteriscos:/…|\.\.\.|\*|•/.test(s),temIgual:s.includes('='),comecaComBearer:/^bearer/i.test(s)};
fs.writeFileSync('resultado.json',JSON.stringify(R,null,1)+'\n')}
