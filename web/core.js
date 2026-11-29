import { zipSync } from 'fflate';

export const LIMITS = Object.freeze({ input: 8 * 1024 * 1024, entry: 1024 * 1024, total: 4 * 1024 * 1024, entries: 256, json: 65536 });
const utf8 = new TextEncoder();
const decoder = new TextDecoder('utf-8', { fatal: true });
export class SaveError extends Error { constructor(message) { super(message); this.name = 'SaveError'; } }
const fail = message => { throw new SaveError(message); };
export const bytes = text => utf8.encode(text);
export const text = data => { try { return decoder.decode(data); } catch { fail('文件不是有效的 UTF-8 文本。'); } };
export async function sha256(data) {
  const value = typeof data === 'string' ? bytes(data) : data;
  return [...new Uint8Array(await crypto.subtle.digest('SHA-256', value))].map(n => n.toString(16).padStart(2, '0')).join('');
}

// A small bounded parser rejects duplicate keys before JSON.parse could erase them.
export function parseJSON(source) {
  if (typeof source !== 'string' || bytes(source).length > LIMITS.json) fail('JSON 文件超过 64 KB，请选择账号备份文件。');
  source = source.replace(/^\uFEFF/, '');
  let i = 0, items = 0;
  const ws = () => { while (/[\x20\t\n\r]/.test(source[i] || '') && i < source.length) i++; };
  function string() {
    const start = i++;
    while (i < source.length) {
      const c = source[i++];
      if (c === '"') { try { return JSON.parse(source.slice(start, i)); } catch { break; } }
      if (c === '\\') i++;
      else if (c.charCodeAt(0) < 32) break;
    }
    fail('JSON 字符串格式不完整。');
  }
  function value(depth = 0) {
    if (++items > 4096 || depth > 12) fail('JSON 结构过于复杂，请选择账号备份。');
    ws(); const c = source[i];
    if (c === '"') return string();
    if (c === '{') {
      i++; const obj = Object.create(null), seen = new Set(); ws();
      if (source[i] === '}') { i++; return obj; }
      for (;;) {
        ws(); if (source[i] !== '"') fail('JSON 对象格式错误。');
        const key = string();
        if (seen.has(key)) fail('JSON 含有重复字段，请重新导出原始备份。');
        if (['__proto__', 'prototype', 'constructor'].includes(key)) fail('JSON 含有不支持的字段。');
        seen.add(key); ws(); if (source[i++] !== ':') fail('JSON 字段缺少冒号。');
        obj[key] = value(depth + 1); ws();
        if (source[i] === '}') { i++; return obj; }
        if (source[i++] !== ',') fail('JSON 对象格式错误。');
      }
    }
    if (c === '[') {
      i++; const a = []; ws(); if (source[i] === ']') { i++; return a; }
      for (;;) { a.push(value(depth + 1)); ws(); if (source[i] === ']') { i++; return a; } if (source[i++] !== ',') fail('JSON 数组格式错误。'); }
    }
    const match = source.slice(i).match(/^(?:true|false|null|-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?)/);
    if (!match) fail('不是有效的 JSON，请选择导出的账号文件。');
    i += match[0].length; const result = JSON.parse(match[0]);
    if (typeof result === 'number' && !Number.isFinite(result)) fail('JSON 数值无效。');
    return result;
  }
  const result = value(); ws(); if (i !== source.length) fail('JSON 文件末尾有多余内容。');
  return result;
}

export async function normalizeLogin(obj) {
  if (!obj || typeof obj !== 'object' || Array.isArray(obj)) fail('账号备份应为 JSON 对象。');
  const username = obj.username;
  if (typeof username !== 'string' || !/^[A-Za-z0-9_.@-]{1,128}$/.test(username)) fail('缺少有效的 username。仅有玩家编号或 Steam ID 无法转换。');
  let token = obj.token;
  if (typeof obj.password === 'string') {
    if (obj.password.length < 1 || obj.password.length > 1024) fail('旧版账号密码字段无效。');
    const derived = await sha256(`smc-login:${username}:${obj.password}`);
    if (token != null && String(token).toLowerCase() !== derived) fail('备份中的 token 与 password 不一致，未生成转换结果。');
    token ??= derived;
  }
  if (typeof token !== 'string' || !/^[a-fA-F0-9]{64}$/.test(token)) fail('缺少有效的 64 位 token，请使用完整账号备份。');
  const udid = obj.udid == null || obj.udid === '' ? `smc-${username}` : obj.udid;
  if (typeof udid !== 'string' || !/^[\x21-\x7E]{1,256}$/.test(udid)) fail('udid 字段无效，请使用原始备份。');
  return Object.freeze({ username, token, udid });
}

export async function fingerprint(login) { return (await sha256(JSON.stringify([login.username, login.token, login.udid]))).slice(0, 16); }
export function maskedUsername(username) { return username.length < 5 ? `${username[0]}•••` : `${username.slice(0, 3)}•••${username.slice(-3)}`; }
export function crc32(data) {
  let c = 0xffffffff;
  for (const byte of data) { c ^= byte; for (let i = 0; i < 8; i++) c = (c >>> 1) ^ ((c & 1) ? 0xedb88320 : 0); }
  return (c ^ 0xffffffff) >>> 0;
}

export async function readZip(data) {
  if (!(data instanceof Uint8Array) || data.length > LIMITS.input || data.length < 22) fail('ZIP 文件大小不适合账号转换。');
  const v = new DataView(data.buffer, data.byteOffset, data.byteLength);
  let end = -1;
  for (let p = data.length - 22; p >= Math.max(0, data.length - 65557); p--) {
    if (v.getUint32(p, true) === 0x06054b50 && p + 22 + v.getUint16(p + 20, true) === data.length) { end = p; break; }
  }
  if (end < 0) fail('ZIP 目录损坏或文件未下载完整。');
  const count = v.getUint16(end + 10, true), size = v.getUint32(end + 12, true), offset = v.getUint32(end + 16, true);
  if (v.getUint16(end + 4, true) || v.getUint16(end + 6, true) || v.getUint16(end + 8, true) !== count || count > LIMITS.entries || offset + size !== end) fail('ZIP 分卷或目录格式不支持，请先解压后选择账号 JSON。');
  const entries = [], seen = new Set(), spans = [];
  let p = offset, total = 0;
  for (let n = 0; n < count; n++) {
    if (p + 46 > end || v.getUint32(p, true) !== 0x02014b50) fail('ZIP 目录记录损坏。');
    const flags = v.getUint16(p + 8, true), method = v.getUint16(p + 10, true), crc = v.getUint32(p + 16, true);
    const packed = v.getUint32(p + 20, true), length = v.getUint32(p + 24, true), nl = v.getUint16(p + 28, true), xl = v.getUint16(p + 30, true), cl = v.getUint16(p + 32, true);
    const attrs = v.getUint32(p + 38, true), local = v.getUint32(p + 42, true);
    if (p + 46 + nl + xl + cl > end) fail('ZIP 文件名记录损坏。');
    const name = text(data.subarray(p + 46, p + 46 + nl));
    if (!name || name.length > 240 || /[\\\x00-\x1f:]/.test(name) || name.startsWith('/') || name.split('/').some(x => x === '.' || x === '..') || seen.has(name.replace(/\/$/, '').toLowerCase())) fail('ZIP 含有重复或无效路径。');
    seen.add(name.replace(/\/$/, '').toLowerCase());
    if ((flags & 1) || ![0, 8].includes(method) || ((attrs >>> 16) & 0xf000) === 0xa000 || (attrs & 0x400)) fail('不支持加密、链接文件或这种 ZIP 压缩方式。');
    total += length;
    if (length > LIMITS.entry || total > LIMITS.total || packed > LIMITS.input) fail('ZIP 解压内容过大，请选择账号备份而非游戏资源包。');
    if (local + 30 > offset || v.getUint32(local, true) !== 0x04034b50 || v.getUint16(local + 6, true) !== flags || v.getUint16(local + 8, true) !== method) fail('ZIP 本地记录与目录不一致。');
    const lnl = v.getUint16(local + 26, true), lxl = v.getUint16(local + 28, true), start = local + 30 + lnl + lxl;
    if (start + packed > offset || text(data.subarray(local + 30, local + 30 + lnl)) !== name) fail('ZIP 文件内容记录损坏。');
    spans.push([local, start + packed]);
    entries.push({ name, length, packed, crc, method, start });
    p += 46 + nl + xl + cl;
  }
  if (p !== end) fail('ZIP 目录长度不一致。');
  spans.sort((a, b) => a[0] - b[0]);
  for (let i = 1; i < spans.length; i++) if (spans[i][0] < spans[i - 1][1]) fail('ZIP 文件内容相互重叠。');
  const files = new Map();
  for (const entry of entries) {
    let body = data.subarray(entry.start, entry.start + entry.packed);
    if (entry.method === 8) {
      let stream;
      try { stream = new Blob([body]).stream().pipeThrough(new DecompressionStream('deflate-raw')); }
      catch { fail('此浏览器不能解压该 ZIP。请先在设备上解压，再选择 login.json。'); }
      const reader = stream.getReader(), chunks = []; let size = 0;
      try {
        for (;;) { const { done, value } = await reader.read(); if (done) break; size += value.length; if (size > entry.length || size > LIMITS.entry) { await reader.cancel(); fail('ZIP 实际解压内容超过声明大小。'); } chunks.push(value); }
      } catch (e) { if (e instanceof SaveError) throw e; fail('ZIP 压缩数据损坏。'); }
      const result = new Uint8Array(size); let at = 0; for (const chunk of chunks) { result.set(chunk, at); at += chunk.length; } body = result;
    }
    if (body.length !== entry.length || crc32(body) !== entry.crc) fail('ZIP 文件校验失败，请重新导出备份。');
    if (!entry.name.endsWith('/')) files.set(entry.name, body.slice());
  }
  return files;
}

const snapshotPattern = /^Accounts\/snapshots\/([0-9]{8}-[0-9]{6}-[a-f0-9]{8})\/login\.json$/;
const nightfallFilePattern = /^Accounts\/(?:active\.json|snapshots\/[0-9]{8}-[0-9]{6}-[a-f0-9]{8}\/(?:manifest\.json|login\.json|root-profile\.ini|platform-profile\.ini))$/;
export async function readBackup(data, filename = '') {
  if (!(data instanceof Uint8Array) || data.length > LIMITS.input) fail('文件超过 8 MB，请选择账号 JSON 或备份 ZIP。');
  if (data[0] !== 0x50 || data[1] !== 0x4b) {
    const obj = parseJSON(text(data));
    const login = await normalizeLogin(obj);
    return [{ login, kind: typeof obj.password === 'string' ? '旧版账号 JSON' : '通用账号 JSON', saved: null, sourceName: filename, profiles: null }];
  }
  const files = await readZip(data), records = [];
  const isNightfall = [...files.keys()].some(path => path.startsWith('Accounts/'));
  if (isNightfall && [...files.keys()].some(path => !nightfallFilePattern.test(path))) fail('Nightfall ZIP 含有不支持的路径，请从启动器重新导出备份。');
  for (const [path, content] of files) {
    const match = path.match(snapshotPattern);
    if (match) {
      const root = path.slice(0, -'login.json'.length);
      const manifestBytes = files.get(root + 'manifest.json');
      if (!manifestBytes) fail('Nightfall 快照缺少 manifest.json。');
      const manifest = parseJSON(text(manifestBytes));
      if (!manifest.Hashes || typeof manifest.Hashes !== 'object' || typeof manifest.Saved !== 'string') fail('Nightfall 快照缺少校验摘要或保存时间。');
      const profiles = Object.create(null);
      for (const part of ['login.json', 'root-profile.ini', 'platform-profile.ini']) {
        const raw = files.get(root + part), digest = manifest.Hashes[part];
        if (!raw || typeof digest !== 'string' || (await sha256(raw)).toLowerCase() !== digest.toLowerCase()) fail('Nightfall 快照文件缺失或摘要不一致，未读取账号。');
        if (part !== 'login.json') profiles[part] = raw;
      }
      records.push({ login: await normalizeLogin(parseJSON(text(content))), kind: 'Nightfall 账号快照', saved: manifest.Saved, sourceName: path, profiles });
    }
  }
  if (isNightfall && !records.length) fail('Nightfall ZIP 没有完整的账号快照。');
  if (!records.length) {
    for (const [path, raw] of files) if (/(?:^|\/)(?:smc_login|account|login)\.json$/.test(path)) {
      records.push({ login: await normalizeLogin(parseJSON(text(raw))), kind: 'ZIP 内账号 JSON', saved: null, sourceName: path, profiles: null });
    }
  }
  if (!records.length) fail('ZIP 中没有找到账号文件，请选择账号备份。');
  if (records.length > 32) fail('备份包含太多账号，请在启动器中单独导出需要的账号。');
  return records;
}

export function loginBytes(login) { return bytes(JSON.stringify({ username: login.username, token: login.token, udid: login.udid }, null, 2) + '\n'); }
export function packFiles(files) { return zipSync(files, { level: 0 }); }
export async function exportJSON(record, target) {
  if (!['android', 'ios', 'pc', 'generic'].includes(target)) fail('请选择有效的导出平台。');
  const content = loginBytes(await normalizeLogin(record.login));
  const checked = await normalizeLogin(parseJSON(text(content)));
  if ((await fingerprint(checked)) !== (await fingerprint(record.login))) fail('转换后身份校验不一致，未生成文件。');
  return { filename: target === 'generic' ? 'account.json' : 'smc_login.json', data: content, mime: 'application/json' };
}

// Matches Nightfall 1.7.0 create_local_profile.ps1 (also retained by 1.8.1):
// random UInt32 + Steam individual-account base, UTF-8 without BOM, CRLF.
export async function makeNightfallProfiles(value, randomBytes = crypto.getRandomValues(new Uint8Array(4))) {
  const login = await normalizeLogin(value);
  if (!(randomBytes instanceof Uint8Array) || randomBytes.length !== 4) fail('PC 本地配置随机标识无效。');
  const accountId = new DataView(randomBytes.buffer, randomBytes.byteOffset, 4).getUint32(0, true);
  const accountNumber = 76561197960265728n + BigInt(accountId);
  const content = bytes(`# Local profile generated for this installation.\r\naccount_steamid=${accountNumber}\r\naccount_name=${login.username}\r\nlanguage=english\r\n`);
  return { 'root-profile.ini': content, 'platform-profile.ini': content.slice() };
}

// Existing snapshots retain their original profiles. Mobile JSON gets a new
// local profile using the author's algorithm; online credentials are untouched.
export async function exportNightfall(record) {
  const login = await normalizeLogin(record.login), now = new Date();
  const profiles = record.profiles || await makeNightfallProfiles(login);
  const timestamp = now.toISOString().replace(/[-:]/g, '').replace('T', '-').slice(0, 15);
  const random = [...crypto.getRandomValues(new Uint8Array(4))].map(n => n.toString(16).padStart(2, '0')).join('');
  const id = `${timestamp}-${random}`, root = `Accounts/snapshots/${id}/`;
  const contents = { 'login.json': loginBytes(login) }, hashes = {};
  for (const part of ['root-profile.ini', 'platform-profile.ini']) {
    const raw = profiles[part];
    if (!(raw instanceof Uint8Array) || raw.length > LIMITS.entry) fail('Nightfall 配套配置缺失或大小无效。');
    contents[part] = raw;
  }
  for (const name of ['login.json', 'root-profile.ini', 'platform-profile.ini']) hashes[name] = (await sha256(contents[name])).toUpperCase();
  const files = { 'Accounts/active.json': bytes(JSON.stringify({ Snapshot: id })) };
  for (const name of Object.keys(contents)) files[root + name] = contents[name];
  files[root + 'manifest.json'] = bytes(JSON.stringify({ Version: 1, Username: login.username, Saved: now.toISOString(), Hashes: hashes }, null, 2));
  const data = packFiles(files), roundTrip = await readBackup(data);
  if (roundTrip.length !== 1 || await fingerprint(roundTrip[0].login) !== await fingerprint(login)) fail('Nightfall 导出校验失败。');
  return { filename: 'smc-nightfall-account.zip', data, mime: 'application/zip' };
}
