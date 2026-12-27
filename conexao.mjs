// Só leitura: nenhuma chamada aqui publica ou altera algo.
import fs from 'node:fs';
const t=(process.env.IG_TOKEN||'').trim(),R={em:new Date().toISOString(),tipo:t.slice(0,2)==='EA'?'Facebook':t.slice(0,2)==='IG'?'Instagram':'outro',temIdSalvo:!!process.env.IG_USER_ID};
const limpa=s=>t?String(s).split(t).join('***'):String(s);
const le=async c=>{const r=await fetch('https://graph.facebook.com/v27.0'+c,{headers:{Authorization:`Bearer ${t}`},signal:AbortSignal.timeout(15000)});const j=await r.json().catch(()=>({}));if(!r.ok||j.error)throw Error(limpa(`${r.status}: ${j.error?.message||'sem detalhe'}`));return j};
const tenta=async(n,f)=>{try{R[n]=await f()}catch(x){R[n]='ERRO '+limpa(x.message)}};
let id=process.env.IG_USER_ID?.trim();
await Promise.all([
 tenta('contaPeloIdSalvo',async()=>id?(await le(`/${id}?fields=username`)).username:'sem IG_USER_ID'),
 tenta('permissoes',async()=>(await le('/me/permissions')).data.map(p=>p.permission+':'+p.status)),
 tenta('validade',async()=>{const d=(await le('/debug_token?input_token='+encodeURIComponent(t))).data;return{valida:d.is_valid,tipo:d.type,expira:d.expires_at?new Date(d.expires_at*1000).toISOString():'nunca',acessoAteh:d.data_access_expires_at?new Date(d.data_access_expires_at*1000).toISOString():null,escopos:d.scopes}}),
 tenta('contasLigadas',async()=>(await le('/me/accounts?fields=instagram_business_account{id,username}')).data.map(p=>p.instagram_business_account||'página sem Instagram'))]);
if(!id&&Array.isArray(R.contasLigadas))id=R.contasLigadas.find(c=>c.username==='turmou_escola')?.id;
if(id)await tenta('limitePublicar',async()=>(await le(`/${id}/content_publishing_limit?fields=quota_usage,config`)).data?.[0]);
fs.writeFileSync('resultado.json',JSON.stringify(R,null,1)+'\n');
