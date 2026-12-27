// Só leitura: confere um post publicado.
import fs from 'node:fs';
const t=process.env.IG_TOKEN.trim();let R;try{const r=await fetch('https://graph.facebook.com/v27.0/17985474962980950?fields=permalink,media_product_type,timestamp,username,caption',{headers:{Authorization:`Bearer ${t}`}});R=await r.json()}catch(x){R={erro:'falha de rede'}}
fs.writeFileSync('resultado.json',JSON.stringify(R,null,1).split(t).join('***')+'\n');
