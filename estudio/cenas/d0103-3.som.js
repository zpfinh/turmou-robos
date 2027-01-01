impacto(.02,.4);[0,1,2].forEach(k=>popS(.08+k*.12,66+k*4,.22));impacto(w(0,11)+.3,.35);
for(let i=1;i<8;i++)woosh(T[i]-.7,1.3,.3);
[[1,7,9],[3,6,8],[5,6,8]].forEach(([i,a,b])=>{popS(w(i,a),67,.2);popS(w(i,b),72,.2);const x=d.S[i].at(-1)[2]+.05,y=T[i+1]-.45;[0,1,2].forEach(k=>{tec(x+k*(y-x)/3);popS(x+k*(y-x)/3,72+k*2,.2)})});
[2,4,6].forEach(i=>{ding(T[i]+.65,84,.12);popS(w(i,2),62,.2)});popS(T[7]+.9,70,.2);popS(T[7]+1.2,74,.2);for(let k=0;k<10;k++)tec(w(7,4)+.85+k*.055);
