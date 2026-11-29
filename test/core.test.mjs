import test from 'node:test';
import assert from 'node:assert/strict';
import {zipSync} from 'fflate';
import {bytes,text,sha256,parseJSON,normalizeLogin,readBackup,readZip,exportJSON,exportNightfall,makeNightfallProfiles,fingerprint,packFiles,LIMITS} from '../web/core.js';
const login={username:'synthetic_pilot',token:'ab'.repeat(32),udid:'synthetic-device'};
const record={login,profiles:{'root-profile.ini':bytes('[user::general]\naccount_name=synthetic\n'),'platform-profile.ini':bytes('[user::general]\naccount_name=synthetic\n')}};
test('all JSON platform directions retain the exact identity and export only credentials',async()=>{
 for(const from of ['android','ios','pc'])for(const to of ['android','ios','pc']){
  const first=await exportJSON({login:{...login,unrelated:'never-export'}},from);
  const [parsed]=await readBackup(first.data,first.filename);
  const second=await exportJSON(parsed,to);
  assert.deepEqual(JSON.parse(text(second.data)),login);
  assert.equal(await fingerprint(parsed.login),await fingerprint(login));
 }
});
test('Nightfall roundtrip uses the published path, manifest and exact profile bytes',async()=>{
 const out=await exportNightfall(record),files=await readZip(out.data);
 assert.equal(files.size,5);
 const pointer=JSON.parse(text(files.get('Accounts/active.json')));
 assert.match(pointer.Snapshot,/^\d{8}-\d{6}-[a-f0-9]{8}$/);
 const root=`Accounts/snapshots/${pointer.Snapshot}/`,manifest=JSON.parse(text(files.get(root+'manifest.json')));
 assert.equal(manifest.Version,1);assert.equal(manifest.Username,login.username);assert.ok(Number.isFinite(Date.parse(manifest.Saved)));
 for(const name of ['login.json','root-profile.ini','platform-profile.ini'])assert.equal(manifest.Hashes[name],(await sha256(files.get(root+name))).toUpperCase());
 assert.deepEqual(files.get(root+'root-profile.ini'),record.profiles['root-profile.ini']);
 const [parsed]=await readBackup(out.data);
 for(const target of ['android','ios','pc'])assert.deepEqual(JSON.parse(text((await exportJSON(parsed,target)).data)),login);
 assert.equal(await fingerprint((await readBackup((await exportNightfall(parsed)).data))[0].login),await fingerprint(login));
});
test('mobile JSON creates native Nightfall profiles and all six cross-platform directions retain credentials',async()=>{
 for(const from of ['android','ios','pc'])for(const to of ['android','ios','pc']){
  if(from===to)continue;
  const source=from==='pc'?await exportNightfall({login}):await exportJSON({login},from);
  const [input]=await readBackup(source.data);
  const output=to==='pc'?await exportNightfall(input):await exportJSON(input,to);
  const [converted]=await readBackup(output.data);
  assert.deepEqual({...converted.login},login);
  assert.equal(await fingerprint(converted.login),await fingerprint(login));
  if(to==='pc'){
   assert.deepEqual(converted.profiles['root-profile.ini'],converted.profiles['platform-profile.ini']);
   assert.match(text(converted.profiles['root-profile.ini']),/account_name=synthetic_pilot\r\n/);
  }
 }
});
test('Nightfall profiles match the original PowerShell template without integer rounding or BOM',async()=>{
 for(const [random,expected] of [[[0,0,0,0],'76561197960265728'],[[255,255,255,255],'76561202255233023'],[[120,86,52,18],'76561198265685624']]){
  const profiles=await makeNightfallProfiles(login,new Uint8Array(random));
  const expectedText=`# Local profile generated for this installation.\r\naccount_steamid=${expected}\r\naccount_name=synthetic_pilot\r\nlanguage=english\r\n`;
  assert.deepEqual(profiles['root-profile.ini'],bytes(expectedText));
  assert.deepEqual(profiles['platform-profile.ini'],bytes(expectedText));
 }
 await assert.rejects(makeNightfallProfiles(login,new Uint8Array(3)),/标识无效/);
 await assert.rejects(makeNightfallProfiles({...login,username:'bad\naccount_name=other'}),/username/);
});
test('JSON validation catches duplicate fields, ambiguous password, Steam-only input and malformed structures',async()=>{
 assert.throws(()=>parseJSON('{"token":1,"token":2}'),/重复/);
 assert.throws(()=>parseJSON('{"__proto__":{}}'),/不支持/);
 for(const input of ['{}x','[1,]','{"x":"unterminated}','{"x":1e999}','['.repeat(14)+'0'+']'.repeat(14)])assert.throws(()=>parseJSON(input));
 await assert.rejects(normalizeLogin({steamid:'76561198000000000'}),/Steam ID/);
 await assert.rejects(normalizeLogin({...login,password:'wrong'}),/不一致/);
 const legacy=await normalizeLogin({username:'old_pilot',password:'synthetic'});
 assert.equal(legacy.token,await sha256('smc-login:old_pilot:synthetic'));assert.equal(legacy.udid,'smc-old_pilot');
});
test('UTF8 BOM, uppercase tokens and explicitly present device identities are preserved',async()=>{
 const input={...login,token:'AB'.repeat(32),udid:'SMC-DEVICE'};
 assert.deepEqual({...((await readBackup(bytes('\ufeff'+JSON.stringify(input))))[0].login)},input);
});
test('compressed and stored ZIPs are supported; multiple accounts remain distinct',async()=>{
 for(const level of [0,6]){
  const data=zipSync({'one/account.json':bytes(JSON.stringify(login)),'two/smc_login.json':bytes(JSON.stringify({...login,username:'second_pilot'}))},{level});
  const parsed=await readBackup(data);assert.equal(parsed.length,2);assert.equal(parsed[1].login.username,'second_pilot');
 }
});
test('corrupt ZIP payload, unsafe paths, case duplicates, symlinks and expansion limits fail closed',async()=>{
 const good=packFiles({'account.json':bytes(JSON.stringify(login))});const corrupt=good.slice();corrupt[42]^=1;await assert.rejects(readZip(corrupt));
 await assert.rejects(readZip(packFiles({'../account.json':bytes('{}')})),/路径/);
 await assert.rejects(readZip(packFiles({'ACCOUNT.json':bytes('{}'),'account.json':bytes('{}')})),/路径/);
 const link=good.slice(),v=new DataView(link.buffer);const central=link.findIndex((n,i)=>n===0x50&&link[i+1]===0x4b&&link[i+2]===1&&link[i+3]===2);v.setUint32(central+38,0xa000<<16,true);await assert.rejects(readZip(link),/链接/);
 await assert.rejects(readZip(zipSync({'account.json':new Uint8Array(LIMITS.entry+1)},{level:6})),/过大/);
 const lied=zipSync({'account.json':new Uint8Array(100000)},{level:6});const lv=new DataView(lied.buffer),c=lied.findIndex((n,i)=>n===0x50&&lied[i+1]===0x4b&&lied[i+2]===1&&lied[i+3]===2);lv.setUint32(c+24,1,true);await assert.rejects(readZip(lied),/超过声明/);
});
test('Nightfall hash corruption and incomplete snapshots never silently become generic JSON',async()=>{
 const files=await readZip((await exportNightfall(record)).data),map=Object.fromEntries(files),profile=Object.keys(map).find(n=>n.endsWith('root-profile.ini'));map[profile]=bytes('changed');await assert.rejects(readBackup(packFiles(map)),/摘要/);delete map[profile];await assert.rejects(readBackup(packFiles(map)),/缺失/);
});
test('malformed Nightfall layouts cannot bypass snapshot checks via generic JSON fallback',async()=>{
 await assert.rejects(readBackup(packFiles({'Accounts/snapshots/invalid/login.json':bytes(JSON.stringify(login))})),/路径/);
 await assert.rejects(readBackup(packFiles({'Accounts/active.json':bytes('{}'),'account.json':bytes(JSON.stringify(login))})),/路径/);
 await assert.rejects(readBackup(packFiles({'Accounts/active.json':bytes('{}')})),/完整/);
 const exported=await exportNightfall({...record,profiles:{...record.profiles,'unrelated-secret.txt':bytes('exclude')}});
 assert.equal((await readZip(exported.data)).size,5);
 await assert.rejects(exportNightfall({...record,profiles:{'root-profile.ini':bytes('only one')}}),/配置缺失/);
});
