#!/usr/bin/env bash
# uso: bash faz.sh voz ID | previa ID | reel ID | foto NOME
set -e; cd "$(dirname "$0")"; m=$1; id=$2; N=${PARTES:-4}
case $m in
voz) node voz.js $id;;
previa) node pagina.js $id; node foto.js $id previa-$id $(node -e "const d=require('./base').dados('$id'),T=d.T,o=[0,.8];T.forEach((a,i)=>{const z=T[i+1]||d.D;if(i)o.push(a-.35,a,a+.35);o.push(a+1.2,(a+z)/2+.3,z-.9)});console.log(o.filter(t=>t<d.D).map(t=>t.toFixed(2)).join(' '))"); cp temp/previa-$id.jpg saida/;;
reel) node pagina.js $id; node som.js $id; ps=(); for k in $(seq 0 $((N-1))); do node render.js $id $k $N & ps+=($!); done; for p in "${ps[@]}"; do wait $p; done
 node -e "const{FF}=require('./amb'),fs=require('fs'),{execFileSync:x}=require('child_process');process.chdir('temp');const id='$id';fs.writeFileSync(id+'.txt',Array.from({length:$N},(_,k)=>'file '+id+'-'+k+'.mp4').join('\n'));x(FF,['-v','error','-y','-f','concat','-i',id+'.txt','-i',id+'.wav','-c:v','copy','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart','../saida/'+id+'.mp4']);x(FF,['-v','error','-y','-i','../saida/'+id+'.mp4','-vf','fps=1,scale=170:-1,tile=11x5','-frames:v','1','../saida/folha-'+id+'.jpg'])"; ls -la saida/$id.mp4;;
foto) node fotos/$id.js; ls -la saida/$id.jpg;;
*) echo "uso: voz|previa|reel|foto"; exit 1;; esac
