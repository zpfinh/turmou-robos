// Roda o codigo real do robo com as midias do main, mas barra qualquer envio.
import fs from 'node:fs';import {publica,linkTemporario} from './postar.mjs';
const t=process.env.IG_TOKEN.trim(),id=process.env.IG_USER_ID.trim(),R={em:new Date().toISOString(),testes:[]};
const busca=async(u,q)=>{if(q?.method!=='GET')throw Error('BARRADO: chegou na hora de postar');return fetch(u,q)};
for(const[i,arq]of[['2026-12-28-1','seg-1.mp4'],['2026-12-28-2','seg-2.jpg'],['2026-12-28-3','seg-3.mp4']]){const x={id:i};R.testes.push(x);const item=JSON.parse(fs.readFileSync('agenda.json')).find(a=>a.id===i);try{x.fim=await publica(item,{token:t,igId:id,busca,link:async()=>{const u=await linkTemporario(arq,{repo:process.env.GITHUB_REPOSITORY,sha:'main',chave:process.env.GH_CHAVE});const h=await fetch(u,{method:'HEAD'});x.arquivo=h.status+' '+h.headers.get('content-type')+' '+h.headers.get('content-length');return u}})}catch(e){x.fim=String(e.message).split(t).join('***')}}
// validade da chave: grava so datas e a mensagem de erro, nunca a chave
try{const r=await fetch('https://graph.facebook.com/v27.0/debug_token?input_token='+encodeURIComponent(t),{headers:{Authorization:'Bearer '+t}});const j=await r.json();const d=j.data||{};const dia=n=>n?new Date(n*1000).toISOString():n;R.chave={http:r.status,valida:d.is_valid,tipo:d.type,vence:dia(d.expires_at),dados_ate:dia(d.data_access_expires_at),erro:(d.error?.message||j.error?.message||'').split(t).join('***')}}catch(e){R.chave={erro:'falha ao consultar'}}
fs.writeFileSync('resultado.json',JSON.stringify(R,null,1)+'\n');
// ensaio 2d
// ensaio 2d v2
// ensaio com gancho
// testar a chave 28/12
