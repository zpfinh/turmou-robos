// Lista as execuções do robô (só leitura, não posta nada).
import fs from 'node:fs';
const r=await fetch(`https://api.github.com/repos/${process.env.GITHUB_REPOSITORY}/actions/runs?per_page=60`,{headers:{Authorization:`Bearer ${process.env.GH_CHAVE}`,Accept:'application/vnd.github+json'}});const j=await r.json();
fs.writeFileSync('execucoes.json',JSON.stringify({http:r.status,em:new Date().toISOString(),total:j.total_count,lista:(j.workflow_runs||[]).map(x=>[x.created_at,x.event,x.name,x.head_branch,x.status,x.conclusion].join(' | '))},null,1)+'\n');
// 1
