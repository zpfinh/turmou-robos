impacto(.02,.4);[0,1,2].forEach(k=>popS(.08+k*.12,66+k*4,.22));impacto(w(0,2)+.3,.3);
for(let i=1;i<8;i++)woosh(T[i]-.7,1.3,.3);
popS(w(1,3),67,.2);woosh(w(1,5),.5,.25);popS(w(1,8),72,.2);
[1,3,5].forEach(i=>{const x=d.S[i].at(-1)[2]+.05,y=T[i+1]-.4;[0,1,2].forEach(k=>{tec(x+k*(y-x)/3);popS(x+k*(y-x)/3,72+k*2,.2)})});
[2,4,6].forEach(i=>ding(T[i]+.65,84,.12));popS(w(2,2),62,.2);popS(w(2,5),69,.2);
for(let k=0;k<12;k++){popS(T[3]+.45+k*.05,64+k,.07);tec(w(4,3)+k*.12)}popS(w(4,5),74,.2);
popS(w(5,1),64,.2);popS(w(5,7),69,.2);popS(w(5,15),76,.2);popS(w(6,3),67,.2);popS(w(6,10),74,.2);popS(T[7]+.9,70,.2);popS(T[7]+1.2,74,.2);for(let k=0;k<10;k++)tec(w(7,4)+.95+k*.055);
