impacto(.5,.5);popS(.65,76,.25);[.75,1.5,w(0,10),w(0,13),w(0,15)].forEach(t=>{impacto(t,.16);ruido(fx,t+.05,.5,x=>Math.exp(-7*x),.12,.5,0,.3)});popS(w(0,5),60,.24);
impacto(T[1]-.6,.3);[0,1,2,3].forEach(k=>popS(T[1]+.45+k*.3,66+k*4,.2));for(let k=0;k<12;k++)tec(T[1]+.6+k*.14);
woosh(T[2]-.7,1.2,.3);popS(w(2,8),64,.24);ding(w(2,9),81,.1);
woosh(T[3]-.7,1.3,.3);for(let q=w(3,1);q<w(3,10);q+=.13)tec(q);popS(w(3,1),66,.2);popS(w(3,3),70,.2);impacto(w(3,10)+.1,.35);ding(w(3,10)+.15,84,.1);
woosh(T[4]-.7,1.3,.3);ding(T[4]+1.4,79,.12);for(let k=0;k<13;k++)tec(w(4,7)+.75+k*.055);
