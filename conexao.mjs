// Roda o código real do robô, mas barra qualquer envio (POST) ao Instagram.
import fs from 'node:fs';import {publica,linkTemporario} from './postar.mjs';
const t=process.env.IG_TOKEN.trim(),id=process.env.IG_USER_ID.trim(),R={em:new Date().toISOString(),testes:[]};
const busca=async(u,q)=>{if(q?.method!=='GET')throw Error('BARRADO: chegou na hora de postar');const r=await fetch(u,q);R.testes.at(-1).leituras.push(r.status);return r};
for(const i of JSON.parse(fs.readFileSync('agenda.json'))){R.testes.push({id:i.id,leituras:[]});try{const r=await publica(i,{token:t,conta:id,busca,link:a=>linkTemporario(a,{repo:process.env.GITHUB_REPOSITORY,sha:process.env.GITHUB_SHA,chave:process.env.GH_CHAVE})});R.testes.at(-1).fim=r}catch(x){R.testes.at(-1).fim=String(x.message).split(t).join('***')}}
fs.writeFileSync('resultado.json',JSON.stringify(R,null,1)+'\n');
