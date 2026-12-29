// logo redesenhado em vetor; coordenadas medidas sobre a imagem de referencia (largura 1500)
const ray=(x1,y1,x2,y2,r1,r2,f,c)=>{const a=Math.atan2(y2-y1,x2-x1),s=Math.sin(a),k=Math.cos(a);return `<path class="ray ${c}" fill="${f}" d="M${x1+s*r1} ${y1-k*r1}A${r1} ${r1} 0 1 0 ${x1-s*r1} ${y1+k*r1}L${x2-s*r2} ${y2+k*r2}A${r2} ${r2} 0 0 0 ${x2+s*r2} ${y2-k*r2}Z"/>`};
const U=(x,g,c)=>`<g class="lt ${c}" fill="url(#${g})"><rect x="${x}" y="220" width="40" height="60" rx="13"/><rect x="${x+86}" y="220" width="40" height="60" rx="13"/><path fill="none" stroke="url(#${g})" stroke-width="40" d="M${x+20} 250V299A43 43 0 0 0 ${x+106} 299V250"/></g>`;
const pessoa=(cx,cy,f,c)=>`<g class="pes ${c}" fill="url(#${f})"><circle cx="${cx}" cy="${cy}" r="27.5"/><path d="M${cx-54} 440V${cy+78}A54 54 0 0 1 ${cx+54} ${cy+78}V440Z"/></g>`;
const LG=(id,a,b,x1,x2,y2=360)=>`<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${x1}" y1="215" x2="${x2}" y2="${y2}"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
window.DEFS=`<svg width="0" height="0" style="position:absolute"><defs>
<linearGradient id="gb" gradientUnits="userSpaceOnUse" x1="122" y1="400" x2="446" y2="230"><stop stop-color="#23066b"/><stop offset=".35" stop-color="#5a12d6"/><stop offset=".7" stop-color="#7a22f5"/><stop offset="1" stop-color="#2a4bff"/></linearGradient>
<radialGradient id="gb2" gradientUnits="userSpaceOnUse" cx="355" cy="190" r="125"><stop stop-color="#ec1bff"/><stop offset="1" stop-color="#ec1bff" stop-opacity="0"/></radialGradient>
<radialGradient id="gb3" gradientUnits="userSpaceOnUse" cx="450" cy="395" r="130"><stop stop-color="#0fb4ff"/><stop offset="1" stop-color="#0fb4ff" stop-opacity="0"/></radialGradient>
${LG('gT','#e010ff','#4a08b0',485,570)}${LG('gU','#5a14f0','#26045f',700,650)}${LG('gR','#1408ff','#2c0a80',790,800)}${LG('gM','#0a3dff','#10c4ff',890,960)}${LG('gO','#0ee0f5','#12a89c',1080,1150)}${LG('gV','#10cdb0','#0a8a7c',1230,1270)}
${LG('p1','#12d8c4','#0f9c90',200,200,434)}${LG('p2','#ffb60a','#ffa200',286,286,434)}${LG('p3','#ff4f86','#ff1a78',371,371,434)}
<clipPath id="cb"><rect x="122" y="188" width="324" height="246" rx="84"/></clipPath></defs></svg>`;
window.LOGO=`<svg class="logo" viewBox="100 60 1240 390" overflow="visible">
<g class="marca">${ray(208,118,235,154,14.5,6.5,'#0a63ff','r1')}${ray(303,96,301,146,16.5,8,'#ffae00','r2')}${ray(392,121,367,154,14.5,6.5,'#8a0cf5','r3')}
<g class="badge"><g clip-path="url(#cb)"><rect x="122" y="188" width="324" height="246" fill="url(#gb)"/><rect x="122" y="188" width="324" height="246" fill="url(#gb2)"/><rect x="122" y="188" width="324" height="246" fill="url(#gb3)"/>
<g class="te" fill="#fff"><rect x="189" y="229" width="195" height="47" rx="23.5"/><path class="stem" d="M243 275Q257 277 257 293V440H316V293Q316 277 330 275Z"/></g></g></g>
<g clip-path="url(#cbp)">${pessoa(203,343,'p1','a')}${pessoa(371,343,'p3','c')}${pessoa(286,354,'p2','b')}</g></g>
<g class="nome"><g class="lt" fill="url(#gT)"><rect x="481" y="220" width="122" height="36" rx="13"/><rect x="521" y="222" width="41" height="138" rx="13"/></g>${U(607,'gU','')}
<g class="lt" fill="url(#gR)"><rect x="746" y="220" width="40" height="140" rx="13"/><path fill="none" stroke="url(#gR)" stroke-width="36" stroke-linecap="round" d="M764 238H812A30 30 0 0 1 812 298H775"/><path fill="none" stroke="url(#gR)" stroke-width="38" stroke-linecap="round" d="M812 300L841 341"/></g>
<g class="lt" fill="url(#gM)"><rect x="873" y="220" width="38" height="140" rx="13"/><rect x="984" y="220" width="38" height="140" rx="13"/><path fill="none" stroke="url(#gM)" stroke-width="35" stroke-linejoin="round" stroke-linecap="round" d="M900 246L948 317L996 246"/></g>
<g class="lt oo"><circle cx="1110" cy="287" r="76" fill="url(#gO)"/><path class="cor" fill="#fff" d="M1109 326C1092 312 1069 297 1069 277C1069 264 1079 256 1090 256C1098 256 1105 260 1109 267C1113 260 1120 256 1128 256C1139 256 1149 264 1149 277C1149 297 1126 312 1109 326Z"/></g>${U(1194,'gV','')}</g>
<g class="tag" font-family="PJ" font-weight="800" font-size="47" fill="#14104f"><text class="tw" x="508" y="426" textLength="222" lengthAdjust="spacingAndGlyphs">Conecta<tspan fill="#7c1fd0">.</tspan></text><text class="tw" x="744" y="426" textLength="244" lengthAdjust="spacingAndGlyphs">Colabora.</text><text class="tw" x="1001" y="426" textLength="310" lengthAdjust="spacingAndGlyphs">Transforma.</text></g></svg>`;
// pessoas ficam recortadas so embaixo, para poderem entrar pelo alto
window.DEFS=window.DEFS.replace('</defs>','<clipPath id="cbp"><path d="M-900 -900H1500V350H446A84 84 0 0 1 362 434H206A84 84 0 0 1 122 350H-900Z"/></clipPath></defs>');
