// caminhos do estudio: funciona no Windows e no Linux
const path=require('path'),fs=require('fs'),{pathToFileURL}=require('url');process.chdir(__dirname);for(const p of['temp','voz','saida'])fs.mkdirSync(p,{recursive:true});
const FF=process.env.FFMPEG||(()=>{try{return require('ffmpeg-static')}catch{return'ffmpeg'}})();
const abre=()=>{const{chromium}=require('playwright-core');const o={args:['--allow-file-access-from-files']};if(process.env.CHROME)o.executablePath=process.env.CHROME;else o.channel=process.platform=='win32'?'msedge':'chrome';return chromium.launch(o)};
module.exports={FF,abre,A:pathToFileURL(path.join(__dirname,'ativos')).href+'/',R:pathToFileURL(__dirname).href+'/'};
