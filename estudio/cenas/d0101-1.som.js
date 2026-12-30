impacto(.02,.4);popS(.3,72,.2);popS(w(0,7),60,.25);
ruido(fx,T[1]-.7,1.3,x=>Math.sin(Math.PI*x/1.3)**2,.3,.12,0,.3);for(let k=0;k<8;k++)tec(w(1,1)+k*.18);ding(w(1,5),81,.1);popS(w(1,7),55,.25);
woosh(T[2]-.7,1.3,.28);[0,1,2].forEach(k=>popS(T[2]+.45+k*.3,66+k*4,.2));ding(w(2,9),84,.1);
woosh(T[3]-.7,1.3,.3);[T[3]+.5,w(3,3),w(3,5),w(3,8)].forEach((t,k)=>popS(t,64+k*4,.22));
for(let k=0;k<10;k++)ruido(fx,T[4]-.7+k*.06,.07,x=>Math.exp(-30*x),.2,.6,k%2?.5:-.5);for(let k=0;k<21;k++)tec(w(4,1)+k*.07);[0,1,2].forEach(k=>popS(w(4,4)+k*.35,70+k*3,.2));
woosh(T[5]-.7,.8,.22);ding(T[5]-.15,79,.14);for(let k=0;k<6;k++)popS(T[5]+.45+k*.22,62+k*3,.17);ding(w(5,7),84,.08);
for(let k=0;k<14;k++)tec(T[6]-.7+k*.09);woosh(T[6]-.7,1.3,.25);[0,1,2,3].forEach(k=>popS(w(6,9)+k*.18,66+k*3,.2));
[0,.22,.4].forEach((o,k)=>popS(T[7]-.7+o,45+k*3,.3));woosh(T[7]-.3,.7,.3);[0,1,2].forEach(k=>popS(T[7]+.7+k*.2,69+k*4,.2));for(let k=0;k<19;k++)tec(w(7,6)+.95+k*.055);
