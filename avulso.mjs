// Publica só o post de avulso.json, na hora marcada (espera na nuvem, sem depender do relógio do GitHub).
import fs from 'node:fs';import{publica,linkTemporario}from'./postar.mjs';
const item=JSON.parse(fs.readFileSync('avulso.json')),feitos=JSON.parse(fs.readFileSync('publicados.json')),falta=Date.parse(item.quando)-Date.now();
if(item.aprovado!==true||feitos.some(f=>f.id===item.id)||!(falta<=30*60e3&&falta>=-60*60e3))console.log('Nada para publicar.');
else{if(falta>0)await new Promise(r=>setTimeout(r,falta));
 const r=await publica(item,{token:process.env.IG_TOKEN,igId:process.env.IG_USER_ID,link:a=>linkTemporario(a,{repo:process.env.GITHUB_REPOSITORY,sha:process.env.GITHUB_SHA,chave:process.env.GH_CHAVE})});
 feitos.push({id:item.id,post:r.id,em:new Date().toISOString()});fs.writeFileSync('publicados.json',JSON.stringify(feitos,null,1)+'\n');console.log('Publicado: '+item.id)}
