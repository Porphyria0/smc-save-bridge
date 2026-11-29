import { LIMITS, bytes, readBackup, fingerprint, maskedUsername, exportJSON, exportNightfall } from './core.js';
import { LOCALES, GUIDES, detectLocale, translate, errorKey } from './i18n.js';
import { readCommunityPreference, saveCommunityPreference } from './preferences.js';
const $ = id => document.getElementById(id);
let locale=detectLocale(navigator.languages,new URLSearchParams(location.search).get('lang'));
let records=[],selected=-1,target='android',generation=0,busy=false,downloadData=null,demoMode=false;
let statusState={key:'empty',values:{},error:false},hideCommunity=readCommunityPreference(),pendingConversion=false;
const t=(key,values)=>translate(locale,key,values);
const platformKey={android:'android',ios:'ios',pc:'pc'};
const kindKey={'通用账号 JSON':'kindGeneric','旧版账号 JSON':'kindLegacy','Nightfall 账号快照':'kindNightfall','ZIP 内账号 JSON':'kindZip'};
const guideLinks={android:['https://smc.horsecock.art/android','guideLinkAndroid'],ios:['https://smc.horsecock.art/','guideLinkIOS'],pc:['https://irfanfahmi.com/smc/accounts/','guideLinkPC']};
function renderStatus() {
  $('status').textContent=locale==='zh-CN'&&statusState.raw?statusState.raw:t(statusState.key,statusState.values);
  $('status').classList.toggle('error',statusState.error);
}
function status(key,values={},error=false) {statusState={key,values,error};renderStatus();}
function statusError(error,fallback='convertFailed') {
  statusState={key:error?.name==='SaveError'?errorKey(error):fallback,values:{},error:true,raw:error?.name==='SaveError'?error.message:null};renderStatus();
}
function savedTime(value) {
  const date=new Date(value);return Number.isNaN(date.valueOf())?value:new Intl.DateTimeFormat(locale,{dateStyle:'medium',timeStyle:'short'}).format(date);
}
function renderGuide() {
  $('guide-platform').textContent=t(platformKey[target]);$('guide').replaceChildren();
  GUIDES[locale][target].forEach(([title,body],i)=>{
    const card=document.createElement('article');card.className='guide-card';
    const step=document.createElement('div');step.className='guide-step';step.textContent=t('step',{count:String(i+1).padStart(2,'0')});
    const h=document.createElement('h3');h.textContent=title;const p=document.createElement('p');p.textContent=body;card.append(step,h,p);$('guide').append(card);
  });
  const link=document.createElement('a');link.className='guide-links';link.href=guideLinks[target][0];link.target='_blank';link.rel='noopener noreferrer';link.textContent=t(guideLinks[target][1]);$('guide').append(link);
}
function renderTarget() {
  const record=records[selected];$('nightfall-option').hidden=target!=='pc';if(target!=='pc')$('nightfall').checked=false;
  $('output-name').textContent=$('nightfall').checked?'smc-nightfall-account.zip':'smc_login.json';
  $('output-note').textContent=t(target==='pc'&&$('nightfall').checked?(record?.profiles?'nativeKeep':'nativeGenerate'):'keepIdentity');
  $('convert').disabled=!record||busy;$('read-json').disabled=busy;
  document.querySelectorAll('[data-target]').forEach(b=>{const active=b.dataset.target===target;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));b.disabled=busy;});
  $('account').disabled=busy;$('nightfall').disabled=busy||!record;renderGuide();
}
function renderChoices() {
  $('account').replaceChildren(new Option(t('chooseSnapshot'),''));
  records.forEach((r,i)=>$('account').append(new Option(maskedUsername(r.login.username)+' · '+(r.saved?savedTime(r.saved):t(kindKey[r.kind]||'kindGeneric')),String(i))));
  $('account').value=selected>=0?String(selected):'';$('account').hidden=$('pick-label').hidden=records.length<2;
}
async function renderIdentity(ticket=generation) {
  const record=records[selected];
  if(!record){if(records.length){$('identity').hidden=false;$('kind').textContent=t('snapshotCount',{count:records.length});$('username').textContent=t('selectAccount');$('fingerprint').textContent='—';$('source-note').textContent=t('selectNote');}return;}
  const fp=await fingerprint(record.login);if(ticket!==generation||record!==records[selected])return;
  $('identity').hidden=false;$('kind').textContent=t(demoMode?'demoKind':kindKey[record.kind]||'kindGeneric');
  $('username').textContent=maskedUsername(record.login.username);$('fingerprint').textContent=fp;
  $('source-note').textContent=record.saved?t('savedTime',{time:savedTime(record.saved)}):t('knownCredentials');
}
function renderResult() {
  $('result').replaceChildren();$('result').hidden=!downloadData;if(!downloadData)return;
  const a=document.createElement('a');a.href=downloadData.url;a.download=downloadData.filename;a.textContent=t('saveFile',{filename:downloadData.filename});
  const p=document.createElement('p');p.textContent=t('resultNote',{platform:t(platformKey[downloadData.target])});$('result').append(a,p);
}
function discardDownload() {if(downloadData)URL.revokeObjectURL(downloadData.url);downloadData=null;renderResult();}
function clearIdentity() {$('identity').hidden=true;$('account').replaceChildren();for(const id of ['kind','username','fingerprint','source-note'])$(id).textContent='';}
function closeCommunity(run=false) {
  const shouldConvert=run&&pendingConversion;pendingConversion=false;const dialog=$('community-dialog');
  if(typeof dialog.close==='function')dialog.close();else dialog.removeAttribute('open');if(shouldConvert)convertSelected();
}
function clear() {
  generation++;records=[];selected=-1;demoMode=false;clearIdentity();$('json').value='';$('file').value='';
  discardDownload();busy=false;pendingConversion=false;if($('community-dialog').open)closeCommunity();status('empty');renderTarget();
}
async function ingest(data,name,demo=false) {
  const ticket=++generation;records=[];selected=-1;demoMode=demo;busy=true;clearIdentity();discardDownload();renderTarget();status('reading');
  try{const parsed=await readBackup(data,name);if(ticket!==generation)return;records=parsed;selected=records.length===1?0:-1;
    renderChoices();await renderIdentity(ticket);status(demo?'demoStatus':records.length===1?'ready':'multipleStatus',{count:records.length});
  }catch(error){if(ticket===generation)statusError(error,'readFailed');}finally{if(ticket===generation){busy=false;renderTarget();}}
}
async function readFile(file) {
  if(!file)return;const ticket=++generation;records=[];selected=-1;demoMode=false;clearIdentity();discardDownload();
  if(file.size>LIMITS.input){busy=false;status('fileTooLarge',{},true);renderTarget();return;}busy=true;renderTarget();status('reading');
  try{const data=new Uint8Array(await file.arrayBuffer());if(ticket===generation)await ingest(data,file.name);}
  catch(error){if(ticket===generation){busy=false;statusError(error,'readFailed');renderTarget();}}
}
async function convertSelected() {
  if(busy||selected<0)return;const ticket=generation,record=records[selected],destination=target,useNative=$('nightfall').checked;
  busy=true;renderTarget();status('converting');
  try{const output=useNative?await exportNightfall(record):await exportJSON(record,destination);if(ticket!==generation)return;
    discardDownload();downloadData={url:URL.createObjectURL(new Blob([output.data],{type:output.mime})),filename:output.filename,target:destination};
    renderResult();$('result').querySelector('a').click();status('convertedStatus');
  }catch(error){if(ticket===generation)statusError(error);}finally{if(ticket===generation){busy=false;renderTarget();}}
}
function openCommunity(forConversion) {
  pendingConversion=forConversion;$('hide-community').checked=hideCommunity;$('promo-continue').textContent=t(forConversion?'continueConvert':'close');
  const dialog=$('community-dialog');if(typeof dialog.showModal==='function')dialog.showModal();else dialog.setAttribute('open','');
}
function applyLocale() {
  document.documentElement.lang=locale;document.title=t('title');document.querySelector('meta[name="description"]').content=t('description');
  document.querySelectorAll('[data-i18n]').forEach(el=>{el.textContent=t(el.dataset.i18n);});
  document.querySelectorAll('[data-i18n-aria]').forEach(el=>el.setAttribute('aria-label',t(el.dataset.i18nAria)));
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el=>el.setAttribute('placeholder',t(el.dataset.i18nPlaceholder)));
  $('locale').value=locale;renderTarget();renderChoices();renderIdentity();renderStatus();renderResult();
  if($('community-dialog').open)$('promo-continue').textContent=t(pendingConversion?'continueConvert':'close');
}
$('locale').replaceChildren(...LOCALES.map(([value,label])=>new Option(label,value)));
$('locale').addEventListener('change',()=>{locale=$('locale').value;applyLocale();});
$('file').addEventListener('change',event=>readFile(event.target.files[0]));
$('read-json').addEventListener('click',()=>ingest(bytes($('json').value),'pasted JSON'));
$('clear').addEventListener('click',clear);
$('account').addEventListener('change',()=>{selected=$('account').value===''?-1:Number($('account').value);discardDownload();renderIdentity();renderTarget();});
document.querySelectorAll('[data-target]').forEach(b=>b.addEventListener('click',()=>{target=b.dataset.target;$('nightfall').checked=target==='pc';discardDownload();renderTarget();}));
$('nightfall').addEventListener('change',()=>{discardDownload();renderTarget();});
$('demo').addEventListener('click',()=>ingest(bytes(JSON.stringify({username:'demo_pilot_only',token:'a'.repeat(64),udid:'smc-demo-not-a-real-account'})),'demo',true));
const drop=$('drop');
['dragenter','dragover'].forEach(type=>drop.addEventListener(type,event=>{event.preventDefault();drop.classList.add('dragover');}));
['dragleave','drop'].forEach(type=>drop.addEventListener(type,event=>{event.preventDefault();drop.classList.remove('dragover');}));
drop.addEventListener('drop',event=>{if(event.dataTransfer.files.length!==1){clear();status('oneFile',{},true);return;}readFile(event.dataTransfer.files[0]);});
$('convert').addEventListener('click',()=>{if(busy||selected<0)return;if(hideCommunity)convertSelected();else openCommunity(true);});
$('community-open').addEventListener('click',()=>openCommunity(false));
$('hide-community').addEventListener('change',()=>{hideCommunity=$('hide-community').checked;saveCommunityPreference(hideCommunity);});
$('promo-continue').addEventListener('click',()=>closeCommunity(true));
$('promo-close').addEventListener('click',()=>closeCommunity());
$('community-dialog').addEventListener('cancel',()=>{pendingConversion=false;});
window.addEventListener('pagehide',clear);
applyLocale();
