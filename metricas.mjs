// Só leitura: números dos posts. Não publica nem mostra chaves.
import fs from 'node:fs';
const API='https://graph.facebook.com/v27.0',tk=process.env.IG_TOKEN,ig=process.env.IG_USER_ID;
const pega=async p=>{const r=await fetch(API+p,{headers:{Authorization:'Bearer '+tk}});const j=await r.json();return j.error?{erro:String(j.error.message).split(tk).join('***').slice(0,160),codigo:j.error.code}:j};
const conta=await pega(`/${ig}?fields=username,followers_count,follows_count,media_count`);
const m=await pega(`/${ig}/media?fields=id,caption,media_type,media_product_type,timestamp,like_count,comments_count&limit=40`);
const um=async x=>{const reel=x.media_product_type==='REELS',L=(reel?'views,reach,likes,comments,shares,saved,total_interactions,ig_reels_avg_watch_time,ig_reels_video_view_total_time':'views,reach,likes,comments,shares,saved,total_interactions,profile_visits,follows');const i=await pega(`/${x.id}/insights?metric=${L}`);return{id:x.id,em:x.timestamp,tipo:x.media_product_type,titulo:(x.caption||'').split('\n')[0],likes:x.like_count,coment:x.comments_count,ins:i.erro?i:Object.fromEntries((i.data||[]).map(d=>[d.name,d.values?.[0]?.value]))}};
const posts=m.erro?m:await Promise.all((m.data||[]).map(um));
const dia=await pega(`/${ig}/insights?metric=reach,views,profile_views,accounts_engaged&period=day&metric_type=total_value`);
const seg=await pega(`/${ig}/insights?metric=reach&period=day&metric_type=total_value&breakdown=follow_type`);
fs.writeFileSync('metricas.json',JSON.stringify({em:new Date().toISOString(),conta,posts,dia:dia.erro?dia:dia.data,seg:seg.erro?seg:seg.data},null,1)+'\n');
