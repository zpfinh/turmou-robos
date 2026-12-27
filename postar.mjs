// Publica no Instagram o próximo item aprovado da agenda. O acesso fica nos segredos IG_TOKEN (chave do Facebook) e IG_USER_ID do GitHub.
import fs from 'node:fs';
const API='https://graph.facebook.com/v27.0',ATRASO_MAX=6*3600e3;
export function escolhe(agenda,feitos,agora){return agenda.filter(i=>i.aprovado===true&&!feitos.some(f=>f.id===i.id)).filter(i=>{const d=agora-Date.parse(i.quando);return d>=0&&d<=ATRASO_MAX}).sort((a,b)=>Date.parse(a.quando)-Date.parse(b.quando))[0]||null}
// repositório privado: pede ao GitHub um link temporário só deste arquivo (nunca escrever o link no registro)
export async function linkTemporario(arquivo,{repo,sha,chave,busca=fetch}){if(!/^[\w.-]+$/.test(arquivo))throw Error('Nome de arquivo inválido.');const r=await busca(`https://api.github.com/repos/${repo}/contents/midia/${arquivo}?ref=${sha}`,{headers:{Authorization:`Bearer ${chave}`,Accept:'application/vnd.github.object+json'}});const j=await r.json().catch(()=>({}));if(!r.ok||!j.download_url)throw Error(`O GitHub não liberou o arquivo (${r.status}).`);return j.download_url}
export async function publica(item,{token,conta:id,link,busca=fetch,espera=ms=>new Promise(r=>setTimeout(r,ms))}){
 if(!id)throw Error('Falta o IG_USER_ID.');
 const chama=async(cam,corpo)=>{const r=await busca(API+cam,{method:corpo?'POST':'GET',headers:{Authorization:`Bearer ${token}`,...(corpo?{'Content-Type':'application/json'}:{})},body:corpo?JSON.stringify(corpo):undefined});const j=await r.json().catch(()=>({}));if(!r.ok||j.error)throw Error(`Instagram recusou (${r.status}): ${j.error?.message||'sem detalhe'}`);return j};
 const conta={user_id:id,username:(await chama(`/${id}?fields=username`)).username};
 if(conta.username!=='turmou_escola')throw Error('O acesso é de outra conta, não de turmou_escola. Nada foi publicado.');
 // se já saiu numa tentativa anterior, não publica de novo
 const ult=await chama(`/${conta.user_id}/media?fields=id,caption,timestamp&limit=25`);const igual=(ult.data||[]).find(m=>(m.caption||'').trim()===item.legenda.trim());if(igual)return{id:igual.id,repetido:true};
 const url=await link(item.arquivo);const corpo={caption:item.legenda};
 if(item.tipo==='reel')Object.assign(corpo,{media_type:'REELS',video_url:url,share_to_feed:true,thumb_offset:1000});else Object.assign(corpo,{image_url:url,alt_text:item.alt});
 if(item.ia)corpo.is_ai_generated=true;
 const caixa=await chama(`/${conta.user_id}/media`,corpo);
 for(let k=0;;k++){const s=(await chama(`/${caixa.id}?fields=status_code`)).status_code;if(s==='FINISHED')break;if(s==='ERROR'||s==='EXPIRED')throw Error('O Instagram não aceitou o arquivo: '+s);if(k>=30)throw Error('O Instagram demorou demais para preparar o arquivo.');await espera(10000)}
 return{id:(await chama(`/${conta.user_id}/media_publish`,{creation_id:caixa.id})).id,repetido:false}}
if(process.argv[1]?.endsWith('postar.mjs')){const agenda=JSON.parse(fs.readFileSync('agenda.json')),feitos=JSON.parse(fs.readFileSync('publicados.json'));const item=escolhe(agenda,feitos,Date.now());
 if(!item)console.log('Nada para publicar agora.');else{if(!process.env.IG_TOKEN)throw Error('Falta o segredo IG_TOKEN.');const r=await publica(item,{token:process.env.IG_TOKEN.trim(),conta:process.env.IG_USER_ID?.trim(),link:a=>linkTemporario(a,{repo:process.env.GITHUB_REPOSITORY,sha:process.env.GITHUB_SHA,chave:process.env.GH_CHAVE})});feitos.push({id:item.id,post:r.id,em:new Date().toISOString()});fs.writeFileSync('publicados.json',JSON.stringify(feitos,null,1)+'\n');console.log((r.repetido?'Já estava publicado: ':'Publicado: ')+item.id)}}
