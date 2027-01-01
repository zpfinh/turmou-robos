impacto(.02,.4);[0,1,2,3].forEach(k=>popS(.15+k*.1,64+k*4,.2));popS(w(0,8),79,.2);
for(let i=1;i<8;i++)woosh(T[i]-.7,1.3,.3);
[T[1]+.45,w(1,6),w(1,7)+.1].forEach((t,k)=>popS(t,64+k*5,.24));popS(w(2,1),72,.2);[w(2,6),w(2,6)+.4,w(2,8)].forEach((t,k)=>popS(t,70+k*4,.2));
popS(T[3]+.5,62,.2);ding(w(3,7),81,.1);popS(w(4,2),69,.2);impacto(w(4,3)+.55,.2);impacto(w(4,7)+.3,.25);popS(w(4,5),74,.2);
nota(fx,w(5,4),1.9,x=>Math.sin(Math.PI*x/1.9)**2*S(220*x),.07,0,.4);popS(w(5,5),67,.2);popS(w(5,10),74,.22);impacto(T[6]-.15,.3);
[0,1,2,3].forEach(k=>popS(w(6,9)+k*.16,70+k*3,.2));popS(w(7,4),72,.2);popS(w(7,6),76,.2);for(let k=0;k<14;k++)tec(w(7,8)+.95+k*.055);
