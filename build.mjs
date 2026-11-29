import {build} from 'esbuild';
import {readFile,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {LOCALES,MESSAGES,GUIDES} from './web/i18n.js';

const keys=Object.keys(MESSAGES['zh-CN']).sort();
const placeholders=value=>[...value.matchAll(/\{(\w+)\}/g)].map(match=>match[1]).sort().join(',');
for(const [locale] of LOCALES){
  if(JSON.stringify(Object.keys(MESSAGES[locale]).sort())!==JSON.stringify(keys))throw new Error('Incomplete translation keys: '+locale);
  for(const key of keys){
    const value=MESSAGES[locale][key];
    if(typeof value!=='string'||!value||placeholders(value)!==placeholders(MESSAGES['zh-CN'][key]))throw new Error('Invalid translation: '+locale+'/'+key);
  }
  for(const platform of ['android','ios','pc']){
    const steps=GUIDES[locale]?.[platform];
    if(steps?.length!==3||steps.some(pair=>pair.length!==2||pair.some(value=>typeof value!=='string'||!value)))throw new Error('Incomplete guide: '+locale+'/'+platform);
  }
}
await build({entryPoints:['web/app.js'],bundle:true,format:'esm',outfile:'dist/app.js'});
const [html,css,js,notices]=(await Promise.all(['dist/index.html','dist/style.css','dist/app.js','THIRD_PARTY_NOTICES.txt'].map(path=>readFile(path,'utf8')))).map(value=>value.replace(/\r\n?/g,'\n'));
for(const match of html.matchAll(/data-i18n(?:-aria|-placeholder)?="([^"]+)"/g))if(!keys.includes(match[1]))throw new Error('Unknown HTML translation: '+match[1]);
if(/<\/script/i.test(js)||/<\/style/i.test(css)||notices.includes('-->'))throw new Error('Unsafe inline delimiter');
const script='\n'+js+'\n',style='\n'+css+'\n';
const hash=value=>createHash('sha256').update(value,'utf8').digest('base64');
const policy="default-src 'none'; script-src 'sha256-"+hash(script)+"'; style-src 'sha256-"+hash(style)+"'; img-src data:; connect-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'";
const offline=html.replace(/(<meta http-equiv="Content-Security-Policy" content=")[^"]*(">)/,(_,start,end)=>start+policy+end)
  .replace('<link rel="stylesheet" href="./style.css">',()=>'<style>'+style+'</style>')
  .replace('<script type="module" src="./app.js"></script>',()=>'<script type="module">'+script+'</script>')
  .replace(/<a class="offline-download" id="offline-download"[^>]*>[^<]*<\/a>/,'<span class="offline-edition" data-i18n="offlineReady">离线版 · 已包含全部转换代码</span>')
  .replace('data-i18n="offlineNote"','data-i18n="offlineLocalNote"')
  .replace('</body>','<!-- Third-party notices\n'+notices+'\n-->\n</body>');
if(offline===html||offline.includes('src="./app.js"')||offline.includes('href="./style.css"')||offline.includes('href="./smc-save-bridge-offline.html"'))throw new Error('Offline assets were not embedded');
await writeFile('dist/smc-save-bridge-offline.html',offline,'utf8');
console.log('Built five-language online and offline editions; translation keys, placeholders and guides are complete.');
