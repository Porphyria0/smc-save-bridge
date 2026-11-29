import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';

test('conversion works with network and persistent-storage APIs blocked; no attempted access',async()=>{
  const originals=new Map(),attempts=[];
  const blocked=name=>{attempts.push(name);throw new Error(`Unexpected access: ${name}`);};
  for(const key of ['fetch','XMLHttpRequest','WebSocket','EventSource','navigator','localStorage','sessionStorage','indexedDB','caches']){
    originals.set(key,Object.getOwnPropertyDescriptor(globalThis,key));
    Object.defineProperty(globalThis,key,{configurable:true,get:()=>blocked(key)});
  }
  try{
    const c=await import('../web/core.js');
    const source=c.bytes(JSON.stringify({username:'privacy_synthetic',token:'cd'.repeat(32),udid:'synthetic-device'}));
    const [record]=await c.readBackup(source);
    for(const target of ['android','ios','pc']){
      const output=await c.exportJSON(record,target),[roundtrip]=await c.readBackup(output.data);
      assert.equal(await c.fingerprint(roundtrip.login),await c.fingerprint(record.login));
    }
    record.profiles={'root-profile.ini':c.bytes('synthetic-root'),'platform-profile.ini':c.bytes('synthetic-platform')};
    const native=await c.exportNightfall(record),[restored]=await c.readBackup(native.data);
    assert.equal(await c.fingerprint(restored.login),await c.fingerprint(record.login));
    await assert.rejects(c.readBackup(c.bytes('{"username":"x","token":"bad"}')));
    assert.deepEqual(attempts,[]);
  }finally{
    for(const [key,descriptor] of originals)if(descriptor)Object.defineProperty(globalThis,key,descriptor);else delete globalThis[key];
  }
});

test('offline HTML is self-contained, hash-authorized and denies connection requests',async()=>{
  const html=await readFile(new URL('../dist/smc-save-bridge-offline.html',import.meta.url),'utf8');
  const policy=html.match(/http-equiv="Content-Security-Policy" content="([^"]+)"/)[1];
  const script=html.match(/<script type="module">([\s\S]*?)<\/script>/)[1];
  const style=html.match(/<style>([\s\S]*?)<\/style>/)[1];
  const digest=s=>createHash('sha256').update(s,'utf8').digest('base64');
  assert.ok(policy.includes(`script-src 'sha256-${digest(script)}'`));
  assert.ok(policy.includes(`style-src 'sha256-${digest(style)}'`));
  assert.ok(policy.includes("connect-src 'none'"));
  assert.doesNotMatch(html,/<script[^>]+src=|<link[^>]+rel="stylesheet"|<iframe|<form\b/i);
  assert.doesNotMatch(script,/\bfetch\s*\(|\bXMLHttpRequest\b|\bsendBeacon\b|\bsessionStorage\b|\bindexedDB\b/);
  const core=await readFile(new URL('../web/core.js',import.meta.url),'utf8');
  assert.doesNotMatch(core,/\blocalStorage\b|\bsessionStorage\b|\bindexedDB\b/);
  assert.ok(html.includes('账号留在你手里。'));
});
