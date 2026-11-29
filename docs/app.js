// node_modules/.pnpm/fflate@0.8.2/node_modules/fflate/esm/browser.js
var u8 = Uint8Array;
var u16 = Uint16Array;
var i32 = Int32Array;
var fleb = new u8([
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  1,
  1,
  1,
  1,
  2,
  2,
  2,
  2,
  3,
  3,
  3,
  3,
  4,
  4,
  4,
  4,
  5,
  5,
  5,
  5,
  0,
  /* unused */
  0,
  0,
  /* impossible */
  0
]);
var fdeb = new u8([
  0,
  0,
  0,
  0,
  1,
  1,
  2,
  2,
  3,
  3,
  4,
  4,
  5,
  5,
  6,
  6,
  7,
  7,
  8,
  8,
  9,
  9,
  10,
  10,
  11,
  11,
  12,
  12,
  13,
  13,
  /* unused */
  0,
  0
]);
var clim = new u8([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]);
var freb = function(eb, start) {
  var b = new u16(31);
  for (var i = 0; i < 31; ++i) {
    b[i] = start += 1 << eb[i - 1];
  }
  var r = new i32(b[30]);
  for (var i = 1; i < 30; ++i) {
    for (var j = b[i]; j < b[i + 1]; ++j) {
      r[j] = j - b[i] << 5 | i;
    }
  }
  return { b, r };
};
var _a = freb(fleb, 2);
var fl = _a.b;
var revfl = _a.r;
fl[28] = 258, revfl[258] = 28;
var _b = freb(fdeb, 0);
var fd = _b.b;
var revfd = _b.r;
var rev = new u16(32768);
for (i = 0; i < 32768; ++i) {
  x = (i & 43690) >> 1 | (i & 21845) << 1;
  x = (x & 52428) >> 2 | (x & 13107) << 2;
  x = (x & 61680) >> 4 | (x & 3855) << 4;
  rev[i] = ((x & 65280) >> 8 | (x & 255) << 8) >> 1;
}
var x;
var i;
var hMap = (function(cd, mb, r) {
  var s = cd.length;
  var i = 0;
  var l = new u16(mb);
  for (; i < s; ++i) {
    if (cd[i])
      ++l[cd[i] - 1];
  }
  var le = new u16(mb);
  for (i = 1; i < mb; ++i) {
    le[i] = le[i - 1] + l[i - 1] << 1;
  }
  var co;
  if (r) {
    co = new u16(1 << mb);
    var rvb = 15 - mb;
    for (i = 0; i < s; ++i) {
      if (cd[i]) {
        var sv = i << 4 | cd[i];
        var r_1 = mb - cd[i];
        var v = le[cd[i] - 1]++ << r_1;
        for (var m = v | (1 << r_1) - 1; v <= m; ++v) {
          co[rev[v] >> rvb] = sv;
        }
      }
    }
  } else {
    co = new u16(s);
    for (i = 0; i < s; ++i) {
      if (cd[i]) {
        co[i] = rev[le[cd[i] - 1]++] >> 15 - cd[i];
      }
    }
  }
  return co;
});
var flt = new u8(288);
for (i = 0; i < 144; ++i)
  flt[i] = 8;
var i;
for (i = 144; i < 256; ++i)
  flt[i] = 9;
var i;
for (i = 256; i < 280; ++i)
  flt[i] = 7;
var i;
for (i = 280; i < 288; ++i)
  flt[i] = 8;
var i;
var fdt = new u8(32);
for (i = 0; i < 32; ++i)
  fdt[i] = 5;
var i;
var flm = /* @__PURE__ */ hMap(flt, 9, 0);
var fdm = /* @__PURE__ */ hMap(fdt, 5, 0);
var shft = function(p) {
  return (p + 7) / 8 | 0;
};
var slc = function(v, s, e) {
  if (s == null || s < 0)
    s = 0;
  if (e == null || e > v.length)
    e = v.length;
  return new u8(v.subarray(s, e));
};
var ec = [
  "unexpected EOF",
  "invalid block type",
  "invalid length/literal",
  "invalid distance",
  "stream finished",
  "no stream handler",
  ,
  "no callback",
  "invalid UTF-8 data",
  "extra field too long",
  "date not in range 1980-2099",
  "filename too long",
  "stream finishing",
  "invalid zip data"
  // determined by unknown compression method
];
var err = function(ind, msg, nt) {
  var e = new Error(msg || ec[ind]);
  e.code = ind;
  if (Error.captureStackTrace)
    Error.captureStackTrace(e, err);
  if (!nt)
    throw e;
  return e;
};
var wbits = function(d, p, v) {
  v <<= p & 7;
  var o = p / 8 | 0;
  d[o] |= v;
  d[o + 1] |= v >> 8;
};
var wbits16 = function(d, p, v) {
  v <<= p & 7;
  var o = p / 8 | 0;
  d[o] |= v;
  d[o + 1] |= v >> 8;
  d[o + 2] |= v >> 16;
};
var hTree = function(d, mb) {
  var t2 = [];
  for (var i = 0; i < d.length; ++i) {
    if (d[i])
      t2.push({ s: i, f: d[i] });
  }
  var s = t2.length;
  var t22 = t2.slice();
  if (!s)
    return { t: et, l: 0 };
  if (s == 1) {
    var v = new u8(t2[0].s + 1);
    v[t2[0].s] = 1;
    return { t: v, l: 1 };
  }
  t2.sort(function(a, b) {
    return a.f - b.f;
  });
  t2.push({ s: -1, f: 25001 });
  var l = t2[0], r = t2[1], i0 = 0, i1 = 1, i2 = 2;
  t2[0] = { s: -1, f: l.f + r.f, l, r };
  while (i1 != s - 1) {
    l = t2[t2[i0].f < t2[i2].f ? i0++ : i2++];
    r = t2[i0 != i1 && t2[i0].f < t2[i2].f ? i0++ : i2++];
    t2[i1++] = { s: -1, f: l.f + r.f, l, r };
  }
  var maxSym = t22[0].s;
  for (var i = 1; i < s; ++i) {
    if (t22[i].s > maxSym)
      maxSym = t22[i].s;
  }
  var tr = new u16(maxSym + 1);
  var mbt = ln(t2[i1 - 1], tr, 0);
  if (mbt > mb) {
    var i = 0, dt = 0;
    var lft = mbt - mb, cst = 1 << lft;
    t22.sort(function(a, b) {
      return tr[b.s] - tr[a.s] || a.f - b.f;
    });
    for (; i < s; ++i) {
      var i2_1 = t22[i].s;
      if (tr[i2_1] > mb) {
        dt += cst - (1 << mbt - tr[i2_1]);
        tr[i2_1] = mb;
      } else
        break;
    }
    dt >>= lft;
    while (dt > 0) {
      var i2_2 = t22[i].s;
      if (tr[i2_2] < mb)
        dt -= 1 << mb - tr[i2_2]++ - 1;
      else
        ++i;
    }
    for (; i >= 0 && dt; --i) {
      var i2_3 = t22[i].s;
      if (tr[i2_3] == mb) {
        --tr[i2_3];
        ++dt;
      }
    }
    mbt = mb;
  }
  return { t: new u8(tr), l: mbt };
};
var ln = function(n, l, d) {
  return n.s == -1 ? Math.max(ln(n.l, l, d + 1), ln(n.r, l, d + 1)) : l[n.s] = d;
};
var lc = function(c) {
  var s = c.length;
  while (s && !c[--s])
    ;
  var cl = new u16(++s);
  var cli = 0, cln = c[0], cls = 1;
  var w = function(v) {
    cl[cli++] = v;
  };
  for (var i = 1; i <= s; ++i) {
    if (c[i] == cln && i != s)
      ++cls;
    else {
      if (!cln && cls > 2) {
        for (; cls > 138; cls -= 138)
          w(32754);
        if (cls > 2) {
          w(cls > 10 ? cls - 11 << 5 | 28690 : cls - 3 << 5 | 12305);
          cls = 0;
        }
      } else if (cls > 3) {
        w(cln), --cls;
        for (; cls > 6; cls -= 6)
          w(8304);
        if (cls > 2)
          w(cls - 3 << 5 | 8208), cls = 0;
      }
      while (cls--)
        w(cln);
      cls = 1;
      cln = c[i];
    }
  }
  return { c: cl.subarray(0, cli), n: s };
};
var clen = function(cf, cl) {
  var l = 0;
  for (var i = 0; i < cl.length; ++i)
    l += cf[i] * cl[i];
  return l;
};
var wfblk = function(out, pos, dat) {
  var s = dat.length;
  var o = shft(pos + 2);
  out[o] = s & 255;
  out[o + 1] = s >> 8;
  out[o + 2] = out[o] ^ 255;
  out[o + 3] = out[o + 1] ^ 255;
  for (var i = 0; i < s; ++i)
    out[o + i + 4] = dat[i];
  return (o + 4 + s) * 8;
};
var wblk = function(dat, out, final, syms, lf, df, eb, li, bs, bl, p) {
  wbits(out, p++, final);
  ++lf[256];
  var _a2 = hTree(lf, 15), dlt = _a2.t, mlb = _a2.l;
  var _b2 = hTree(df, 15), ddt = _b2.t, mdb = _b2.l;
  var _c = lc(dlt), lclt = _c.c, nlc = _c.n;
  var _d = lc(ddt), lcdt = _d.c, ndc = _d.n;
  var lcfreq = new u16(19);
  for (var i = 0; i < lclt.length; ++i)
    ++lcfreq[lclt[i] & 31];
  for (var i = 0; i < lcdt.length; ++i)
    ++lcfreq[lcdt[i] & 31];
  var _e = hTree(lcfreq, 7), lct = _e.t, mlcb = _e.l;
  var nlcc = 19;
  for (; nlcc > 4 && !lct[clim[nlcc - 1]]; --nlcc)
    ;
  var flen = bl + 5 << 3;
  var ftlen = clen(lf, flt) + clen(df, fdt) + eb;
  var dtlen = clen(lf, dlt) + clen(df, ddt) + eb + 14 + 3 * nlcc + clen(lcfreq, lct) + 2 * lcfreq[16] + 3 * lcfreq[17] + 7 * lcfreq[18];
  if (bs >= 0 && flen <= ftlen && flen <= dtlen)
    return wfblk(out, p, dat.subarray(bs, bs + bl));
  var lm, ll, dm, dl;
  wbits(out, p, 1 + (dtlen < ftlen)), p += 2;
  if (dtlen < ftlen) {
    lm = hMap(dlt, mlb, 0), ll = dlt, dm = hMap(ddt, mdb, 0), dl = ddt;
    var llm = hMap(lct, mlcb, 0);
    wbits(out, p, nlc - 257);
    wbits(out, p + 5, ndc - 1);
    wbits(out, p + 10, nlcc - 4);
    p += 14;
    for (var i = 0; i < nlcc; ++i)
      wbits(out, p + 3 * i, lct[clim[i]]);
    p += 3 * nlcc;
    var lcts = [lclt, lcdt];
    for (var it = 0; it < 2; ++it) {
      var clct = lcts[it];
      for (var i = 0; i < clct.length; ++i) {
        var len = clct[i] & 31;
        wbits(out, p, llm[len]), p += lct[len];
        if (len > 15)
          wbits(out, p, clct[i] >> 5 & 127), p += clct[i] >> 12;
      }
    }
  } else {
    lm = flm, ll = flt, dm = fdm, dl = fdt;
  }
  for (var i = 0; i < li; ++i) {
    var sym = syms[i];
    if (sym > 255) {
      var len = sym >> 18 & 31;
      wbits16(out, p, lm[len + 257]), p += ll[len + 257];
      if (len > 7)
        wbits(out, p, sym >> 23 & 31), p += fleb[len];
      var dst = sym & 31;
      wbits16(out, p, dm[dst]), p += dl[dst];
      if (dst > 3)
        wbits16(out, p, sym >> 5 & 8191), p += fdeb[dst];
    } else {
      wbits16(out, p, lm[sym]), p += ll[sym];
    }
  }
  wbits16(out, p, lm[256]);
  return p + ll[256];
};
var deo = /* @__PURE__ */ new i32([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]);
var et = /* @__PURE__ */ new u8(0);
var dflt = function(dat, lvl, plvl, pre, post, st) {
  var s = st.z || dat.length;
  var o = new u8(pre + s + 5 * (1 + Math.ceil(s / 7e3)) + post);
  var w = o.subarray(pre, o.length - post);
  var lst = st.l;
  var pos = (st.r || 0) & 7;
  if (lvl) {
    if (pos)
      w[0] = st.r >> 3;
    var opt = deo[lvl - 1];
    var n = opt >> 13, c = opt & 8191;
    var msk_1 = (1 << plvl) - 1;
    var prev = st.p || new u16(32768), head = st.h || new u16(msk_1 + 1);
    var bs1_1 = Math.ceil(plvl / 3), bs2_1 = 2 * bs1_1;
    var hsh = function(i2) {
      return (dat[i2] ^ dat[i2 + 1] << bs1_1 ^ dat[i2 + 2] << bs2_1) & msk_1;
    };
    var syms = new i32(25e3);
    var lf = new u16(288), df = new u16(32);
    var lc_1 = 0, eb = 0, i = st.i || 0, li = 0, wi = st.w || 0, bs = 0;
    for (; i + 2 < s; ++i) {
      var hv = hsh(i);
      var imod = i & 32767, pimod = head[hv];
      prev[imod] = pimod;
      head[hv] = imod;
      if (wi <= i) {
        var rem = s - i;
        if ((lc_1 > 7e3 || li > 24576) && (rem > 423 || !lst)) {
          pos = wblk(dat, w, 0, syms, lf, df, eb, li, bs, i - bs, pos);
          li = lc_1 = eb = 0, bs = i;
          for (var j = 0; j < 286; ++j)
            lf[j] = 0;
          for (var j = 0; j < 30; ++j)
            df[j] = 0;
        }
        var l = 2, d = 0, ch_1 = c, dif = imod - pimod & 32767;
        if (rem > 2 && hv == hsh(i - dif)) {
          var maxn = Math.min(n, rem) - 1;
          var maxd = Math.min(32767, i);
          var ml = Math.min(258, rem);
          while (dif <= maxd && --ch_1 && imod != pimod) {
            if (dat[i + l] == dat[i + l - dif]) {
              var nl = 0;
              for (; nl < ml && dat[i + nl] == dat[i + nl - dif]; ++nl)
                ;
              if (nl > l) {
                l = nl, d = dif;
                if (nl > maxn)
                  break;
                var mmd = Math.min(dif, nl - 2);
                var md = 0;
                for (var j = 0; j < mmd; ++j) {
                  var ti = i - dif + j & 32767;
                  var pti = prev[ti];
                  var cd = ti - pti & 32767;
                  if (cd > md)
                    md = cd, pimod = ti;
                }
              }
            }
            imod = pimod, pimod = prev[imod];
            dif += imod - pimod & 32767;
          }
        }
        if (d) {
          syms[li++] = 268435456 | revfl[l] << 18 | revfd[d];
          var lin = revfl[l] & 31, din = revfd[d] & 31;
          eb += fleb[lin] + fdeb[din];
          ++lf[257 + lin];
          ++df[din];
          wi = i + l;
          ++lc_1;
        } else {
          syms[li++] = dat[i];
          ++lf[dat[i]];
        }
      }
    }
    for (i = Math.max(i, wi); i < s; ++i) {
      syms[li++] = dat[i];
      ++lf[dat[i]];
    }
    pos = wblk(dat, w, lst, syms, lf, df, eb, li, bs, i - bs, pos);
    if (!lst) {
      st.r = pos & 7 | w[pos / 8 | 0] << 3;
      pos -= 7;
      st.h = head, st.p = prev, st.i = i, st.w = wi;
    }
  } else {
    for (var i = st.w || 0; i < s + lst; i += 65535) {
      var e = i + 65535;
      if (e >= s) {
        w[pos / 8 | 0] = lst;
        e = s;
      }
      pos = wfblk(w, pos + 1, dat.subarray(i, e));
    }
    st.i = s;
  }
  return slc(o, 0, pre + shft(pos) + post);
};
var crct = /* @__PURE__ */ (function() {
  var t2 = new Int32Array(256);
  for (var i = 0; i < 256; ++i) {
    var c = i, k = 9;
    while (--k)
      c = (c & 1 && -306674912) ^ c >>> 1;
    t2[i] = c;
  }
  return t2;
})();
var crc = function() {
  var c = -1;
  return {
    p: function(d) {
      var cr = c;
      for (var i = 0; i < d.length; ++i)
        cr = crct[cr & 255 ^ d[i]] ^ cr >>> 8;
      c = cr;
    },
    d: function() {
      return ~c;
    }
  };
};
var dopt = function(dat, opt, pre, post, st) {
  if (!st) {
    st = { l: 1 };
    if (opt.dictionary) {
      var dict = opt.dictionary.subarray(-32768);
      var newDat = new u8(dict.length + dat.length);
      newDat.set(dict);
      newDat.set(dat, dict.length);
      dat = newDat;
      st.w = dict.length;
    }
  }
  return dflt(dat, opt.level == null ? 6 : opt.level, opt.mem == null ? st.l ? Math.ceil(Math.max(8, Math.min(13, Math.log(dat.length))) * 1.5) : 20 : 12 + opt.mem, pre, post, st);
};
var mrg = function(a, b) {
  var o = {};
  for (var k in a)
    o[k] = a[k];
  for (var k in b)
    o[k] = b[k];
  return o;
};
var wbytes = function(d, b, v) {
  for (; v; ++b)
    d[b] = v, v >>>= 8;
};
function deflateSync(data, opts) {
  return dopt(data, opts || {}, 0, 0);
}
var fltn = function(d, p, t2, o) {
  for (var k in d) {
    var val = d[k], n = p + k, op = o;
    if (Array.isArray(val))
      op = mrg(o, val[1]), val = val[0];
    if (val instanceof u8)
      t2[n] = [val, op];
    else {
      t2[n += "/"] = [new u8(0), op];
      fltn(val, n, t2, o);
    }
  }
};
var te = typeof TextEncoder != "undefined" && /* @__PURE__ */ new TextEncoder();
var td = typeof TextDecoder != "undefined" && /* @__PURE__ */ new TextDecoder();
var tds = 0;
try {
  td.decode(et, { stream: true });
  tds = 1;
} catch (e) {
}
function strToU8(str, latin1) {
  if (latin1) {
    var ar_1 = new u8(str.length);
    for (var i = 0; i < str.length; ++i)
      ar_1[i] = str.charCodeAt(i);
    return ar_1;
  }
  if (te)
    return te.encode(str);
  var l = str.length;
  var ar = new u8(str.length + (str.length >> 1));
  var ai = 0;
  var w = function(v) {
    ar[ai++] = v;
  };
  for (var i = 0; i < l; ++i) {
    if (ai + 5 > ar.length) {
      var n = new u8(ai + 8 + (l - i << 1));
      n.set(ar);
      ar = n;
    }
    var c = str.charCodeAt(i);
    if (c < 128 || latin1)
      w(c);
    else if (c < 2048)
      w(192 | c >> 6), w(128 | c & 63);
    else if (c > 55295 && c < 57344)
      c = 65536 + (c & 1023 << 10) | str.charCodeAt(++i) & 1023, w(240 | c >> 18), w(128 | c >> 12 & 63), w(128 | c >> 6 & 63), w(128 | c & 63);
    else
      w(224 | c >> 12), w(128 | c >> 6 & 63), w(128 | c & 63);
  }
  return slc(ar, 0, ai);
}
var exfl = function(ex) {
  var le = 0;
  if (ex) {
    for (var k in ex) {
      var l = ex[k].length;
      if (l > 65535)
        err(9);
      le += l + 4;
    }
  }
  return le;
};
var wzh = function(d, b, f, fn, u, c, ce, co) {
  var fl2 = fn.length, ex = f.extra, col = co && co.length;
  var exl = exfl(ex);
  wbytes(d, b, ce != null ? 33639248 : 67324752), b += 4;
  if (ce != null)
    d[b++] = 20, d[b++] = f.os;
  d[b] = 20, b += 2;
  d[b++] = f.flag << 1 | (c < 0 && 8), d[b++] = u && 8;
  d[b++] = f.compression & 255, d[b++] = f.compression >> 8;
  var dt = new Date(f.mtime == null ? Date.now() : f.mtime), y = dt.getFullYear() - 1980;
  if (y < 0 || y > 119)
    err(10);
  wbytes(d, b, y << 25 | dt.getMonth() + 1 << 21 | dt.getDate() << 16 | dt.getHours() << 11 | dt.getMinutes() << 5 | dt.getSeconds() >> 1), b += 4;
  if (c != -1) {
    wbytes(d, b, f.crc);
    wbytes(d, b + 4, c < 0 ? -c - 2 : c);
    wbytes(d, b + 8, f.size);
  }
  wbytes(d, b + 12, fl2);
  wbytes(d, b + 14, exl), b += 16;
  if (ce != null) {
    wbytes(d, b, col);
    wbytes(d, b + 6, f.attrs);
    wbytes(d, b + 10, ce), b += 14;
  }
  d.set(fn, b);
  b += fl2;
  if (exl) {
    for (var k in ex) {
      var exf = ex[k], l = exf.length;
      wbytes(d, b, +k);
      wbytes(d, b + 2, l);
      d.set(exf, b + 4), b += 4 + l;
    }
  }
  if (col)
    d.set(co, b), b += col;
  return b;
};
var wzf = function(o, b, c, d, e) {
  wbytes(o, b, 101010256);
  wbytes(o, b + 8, c);
  wbytes(o, b + 10, c);
  wbytes(o, b + 12, d);
  wbytes(o, b + 16, e);
};
function zipSync(data, opts) {
  if (!opts)
    opts = {};
  var r = {};
  var files = [];
  fltn(data, "", r, opts);
  var o = 0;
  var tot = 0;
  for (var fn in r) {
    var _a2 = r[fn], file = _a2[0], p = _a2[1];
    var compression = p.level == 0 ? 0 : 8;
    var f = strToU8(fn), s = f.length;
    var com = p.comment, m = com && strToU8(com), ms = m && m.length;
    var exl = exfl(p.extra);
    if (s > 65535)
      err(11);
    var d = compression ? deflateSync(file, p) : file, l = d.length;
    var c = crc();
    c.p(file);
    files.push(mrg(p, {
      size: file.length,
      crc: c.d(),
      c: d,
      f,
      m,
      u: s != fn.length || m && com.length != ms,
      o,
      compression
    }));
    o += 30 + s + exl + l;
    tot += 76 + 2 * (s + exl) + (ms || 0) + l;
  }
  var out = new u8(tot + 22), oe = o, cdl = tot - o;
  for (var i = 0; i < files.length; ++i) {
    var f = files[i];
    wzh(out, f.o, f, f.f, f.u, f.c.length);
    var badd = 30 + f.f.length + exfl(f.extra);
    out.set(f.c, f.o + badd);
    wzh(out, o, f, f.f, f.u, f.c.length, f.o, f.m), o += 16 + badd + (f.m ? f.m.length : 0);
  }
  wzf(out, o, files.length, cdl, oe);
  return out;
}

// web/core.js
var LIMITS = Object.freeze({ input: 8 * 1024 * 1024, entry: 1024 * 1024, total: 4 * 1024 * 1024, entries: 256, json: 65536 });
var utf8 = new TextEncoder();
var decoder = new TextDecoder("utf-8", { fatal: true });
var SaveError = class extends Error {
  constructor(message) {
    super(message);
    this.name = "SaveError";
  }
};
var fail = (message) => {
  throw new SaveError(message);
};
var bytes = (text2) => utf8.encode(text2);
var text = (data) => {
  try {
    return decoder.decode(data);
  } catch {
    fail("\u6587\u4EF6\u4E0D\u662F\u6709\u6548\u7684 UTF-8 \u6587\u672C\u3002");
  }
};
async function sha256(data) {
  const value = typeof data === "string" ? bytes(data) : data;
  return [...new Uint8Array(await crypto.subtle.digest("SHA-256", value))].map((n) => n.toString(16).padStart(2, "0")).join("");
}
function parseJSON(source) {
  if (typeof source !== "string" || bytes(source).length > LIMITS.json) fail("JSON \u6587\u4EF6\u8D85\u8FC7 64 KB\uFF0C\u8BF7\u9009\u62E9\u8D26\u53F7\u5907\u4EFD\u6587\u4EF6\u3002");
  source = source.replace(/^\uFEFF/, "");
  let i = 0, items = 0;
  const ws = () => {
    while (/[\x20\t\n\r]/.test(source[i] || "") && i < source.length) i++;
  };
  function string() {
    const start = i++;
    while (i < source.length) {
      const c = source[i++];
      if (c === '"') {
        try {
          return JSON.parse(source.slice(start, i));
        } catch {
          break;
        }
      }
      if (c === "\\") i++;
      else if (c.charCodeAt(0) < 32) break;
    }
    fail("JSON \u5B57\u7B26\u4E32\u683C\u5F0F\u4E0D\u5B8C\u6574\u3002");
  }
  function value(depth = 0) {
    if (++items > 4096 || depth > 12) fail("JSON \u7ED3\u6784\u8FC7\u4E8E\u590D\u6742\uFF0C\u8BF7\u9009\u62E9\u8D26\u53F7\u5907\u4EFD\u3002");
    ws();
    const c = source[i];
    if (c === '"') return string();
    if (c === "{") {
      i++;
      const obj = /* @__PURE__ */ Object.create(null), seen = /* @__PURE__ */ new Set();
      ws();
      if (source[i] === "}") {
        i++;
        return obj;
      }
      for (; ; ) {
        ws();
        if (source[i] !== '"') fail("JSON \u5BF9\u8C61\u683C\u5F0F\u9519\u8BEF\u3002");
        const key = string();
        if (seen.has(key)) fail("JSON \u542B\u6709\u91CD\u590D\u5B57\u6BB5\uFF0C\u8BF7\u91CD\u65B0\u5BFC\u51FA\u539F\u59CB\u5907\u4EFD\u3002");
        if (["__proto__", "prototype", "constructor"].includes(key)) fail("JSON \u542B\u6709\u4E0D\u652F\u6301\u7684\u5B57\u6BB5\u3002");
        seen.add(key);
        ws();
        if (source[i++] !== ":") fail("JSON \u5B57\u6BB5\u7F3A\u5C11\u5192\u53F7\u3002");
        obj[key] = value(depth + 1);
        ws();
        if (source[i] === "}") {
          i++;
          return obj;
        }
        if (source[i++] !== ",") fail("JSON \u5BF9\u8C61\u683C\u5F0F\u9519\u8BEF\u3002");
      }
    }
    if (c === "[") {
      i++;
      const a = [];
      ws();
      if (source[i] === "]") {
        i++;
        return a;
      }
      for (; ; ) {
        a.push(value(depth + 1));
        ws();
        if (source[i] === "]") {
          i++;
          return a;
        }
        if (source[i++] !== ",") fail("JSON \u6570\u7EC4\u683C\u5F0F\u9519\u8BEF\u3002");
      }
    }
    const match = source.slice(i).match(/^(?:true|false|null|-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?)/);
    if (!match) fail("\u4E0D\u662F\u6709\u6548\u7684 JSON\uFF0C\u8BF7\u9009\u62E9\u5BFC\u51FA\u7684\u8D26\u53F7\u6587\u4EF6\u3002");
    i += match[0].length;
    const result2 = JSON.parse(match[0]);
    if (typeof result2 === "number" && !Number.isFinite(result2)) fail("JSON \u6570\u503C\u65E0\u6548\u3002");
    return result2;
  }
  const result = value();
  ws();
  if (i !== source.length) fail("JSON \u6587\u4EF6\u672B\u5C3E\u6709\u591A\u4F59\u5185\u5BB9\u3002");
  return result;
}
async function normalizeLogin(obj) {
  if (!obj || typeof obj !== "object" || Array.isArray(obj)) fail("\u8D26\u53F7\u5907\u4EFD\u5E94\u4E3A JSON \u5BF9\u8C61\u3002");
  const username = obj.username;
  if (typeof username !== "string" || !/^[A-Za-z0-9_.@-]{1,128}$/.test(username)) fail("\u7F3A\u5C11\u6709\u6548\u7684 username\u3002\u4EC5\u6709\u73A9\u5BB6\u7F16\u53F7\u6216 Steam ID \u65E0\u6CD5\u8F6C\u6362\u3002");
  let token = obj.token;
  if (typeof obj.password === "string") {
    if (obj.password.length < 1 || obj.password.length > 1024) fail("\u65E7\u7248\u8D26\u53F7\u5BC6\u7801\u5B57\u6BB5\u65E0\u6548\u3002");
    const derived = await sha256(`smc-login:${username}:${obj.password}`);
    if (token != null && String(token).toLowerCase() !== derived) fail("\u5907\u4EFD\u4E2D\u7684 token \u4E0E password \u4E0D\u4E00\u81F4\uFF0C\u672A\u751F\u6210\u8F6C\u6362\u7ED3\u679C\u3002");
    token ??= derived;
  }
  if (typeof token !== "string" || !/^[a-fA-F0-9]{64}$/.test(token)) fail("\u7F3A\u5C11\u6709\u6548\u7684 64 \u4F4D token\uFF0C\u8BF7\u4F7F\u7528\u5B8C\u6574\u8D26\u53F7\u5907\u4EFD\u3002");
  const udid = obj.udid == null || obj.udid === "" ? `smc-${username}` : obj.udid;
  if (typeof udid !== "string" || !/^[\x21-\x7E]{1,256}$/.test(udid)) fail("udid \u5B57\u6BB5\u65E0\u6548\uFF0C\u8BF7\u4F7F\u7528\u539F\u59CB\u5907\u4EFD\u3002");
  return Object.freeze({ username, token, udid });
}
async function fingerprint(login) {
  return (await sha256(JSON.stringify([login.username, login.token, login.udid]))).slice(0, 16);
}
function maskedUsername(username) {
  return username.length < 5 ? `${username[0]}\u2022\u2022\u2022` : `${username.slice(0, 3)}\u2022\u2022\u2022${username.slice(-3)}`;
}
function crc32(data) {
  let c = 4294967295;
  for (const byte of data) {
    c ^= byte;
    for (let i = 0; i < 8; i++) c = c >>> 1 ^ (c & 1 ? 3988292384 : 0);
  }
  return (c ^ 4294967295) >>> 0;
}
async function readZip(data) {
  if (!(data instanceof Uint8Array) || data.length > LIMITS.input || data.length < 22) fail("ZIP \u6587\u4EF6\u5927\u5C0F\u4E0D\u9002\u5408\u8D26\u53F7\u8F6C\u6362\u3002");
  const v = new DataView(data.buffer, data.byteOffset, data.byteLength);
  let end = -1;
  for (let p2 = data.length - 22; p2 >= Math.max(0, data.length - 65557); p2--) {
    if (v.getUint32(p2, true) === 101010256 && p2 + 22 + v.getUint16(p2 + 20, true) === data.length) {
      end = p2;
      break;
    }
  }
  if (end < 0) fail("ZIP \u76EE\u5F55\u635F\u574F\u6216\u6587\u4EF6\u672A\u4E0B\u8F7D\u5B8C\u6574\u3002");
  const count = v.getUint16(end + 10, true), size = v.getUint32(end + 12, true), offset = v.getUint32(end + 16, true);
  if (v.getUint16(end + 4, true) || v.getUint16(end + 6, true) || v.getUint16(end + 8, true) !== count || count > LIMITS.entries || offset + size !== end) fail("ZIP \u5206\u5377\u6216\u76EE\u5F55\u683C\u5F0F\u4E0D\u652F\u6301\uFF0C\u8BF7\u5148\u89E3\u538B\u540E\u9009\u62E9\u8D26\u53F7 JSON\u3002");
  const entries = [], seen = /* @__PURE__ */ new Set(), spans = [];
  let p = offset, total = 0;
  for (let n = 0; n < count; n++) {
    if (p + 46 > end || v.getUint32(p, true) !== 33639248) fail("ZIP \u76EE\u5F55\u8BB0\u5F55\u635F\u574F\u3002");
    const flags = v.getUint16(p + 8, true), method = v.getUint16(p + 10, true), crc2 = v.getUint32(p + 16, true);
    const packed = v.getUint32(p + 20, true), length = v.getUint32(p + 24, true), nl = v.getUint16(p + 28, true), xl = v.getUint16(p + 30, true), cl = v.getUint16(p + 32, true);
    const attrs = v.getUint32(p + 38, true), local = v.getUint32(p + 42, true);
    if (p + 46 + nl + xl + cl > end) fail("ZIP \u6587\u4EF6\u540D\u8BB0\u5F55\u635F\u574F\u3002");
    const name = text(data.subarray(p + 46, p + 46 + nl));
    if (!name || name.length > 240 || /[\\\x00-\x1f:]/.test(name) || name.startsWith("/") || name.split("/").some((x) => x === "." || x === "..") || seen.has(name.replace(/\/$/, "").toLowerCase())) fail("ZIP \u542B\u6709\u91CD\u590D\u6216\u65E0\u6548\u8DEF\u5F84\u3002");
    seen.add(name.replace(/\/$/, "").toLowerCase());
    if (flags & 1 || ![0, 8].includes(method) || (attrs >>> 16 & 61440) === 40960 || attrs & 1024) fail("\u4E0D\u652F\u6301\u52A0\u5BC6\u3001\u94FE\u63A5\u6587\u4EF6\u6216\u8FD9\u79CD ZIP \u538B\u7F29\u65B9\u5F0F\u3002");
    total += length;
    if (length > LIMITS.entry || total > LIMITS.total || packed > LIMITS.input) fail("ZIP \u89E3\u538B\u5185\u5BB9\u8FC7\u5927\uFF0C\u8BF7\u9009\u62E9\u8D26\u53F7\u5907\u4EFD\u800C\u975E\u6E38\u620F\u8D44\u6E90\u5305\u3002");
    if (local + 30 > offset || v.getUint32(local, true) !== 67324752 || v.getUint16(local + 6, true) !== flags || v.getUint16(local + 8, true) !== method) fail("ZIP \u672C\u5730\u8BB0\u5F55\u4E0E\u76EE\u5F55\u4E0D\u4E00\u81F4\u3002");
    const lnl = v.getUint16(local + 26, true), lxl = v.getUint16(local + 28, true), start = local + 30 + lnl + lxl;
    if (start + packed > offset || text(data.subarray(local + 30, local + 30 + lnl)) !== name) fail("ZIP \u6587\u4EF6\u5185\u5BB9\u8BB0\u5F55\u635F\u574F\u3002");
    spans.push([local, start + packed]);
    entries.push({ name, length, packed, crc: crc2, method, start });
    p += 46 + nl + xl + cl;
  }
  if (p !== end) fail("ZIP \u76EE\u5F55\u957F\u5EA6\u4E0D\u4E00\u81F4\u3002");
  spans.sort((a, b) => a[0] - b[0]);
  for (let i = 1; i < spans.length; i++) if (spans[i][0] < spans[i - 1][1]) fail("ZIP \u6587\u4EF6\u5185\u5BB9\u76F8\u4E92\u91CD\u53E0\u3002");
  const files = /* @__PURE__ */ new Map();
  for (const entry of entries) {
    let body = data.subarray(entry.start, entry.start + entry.packed);
    if (entry.method === 8) {
      let stream;
      try {
        stream = new Blob([body]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
      } catch {
        fail("\u6B64\u6D4F\u89C8\u5668\u4E0D\u80FD\u89E3\u538B\u8BE5 ZIP\u3002\u8BF7\u5148\u5728\u8BBE\u5907\u4E0A\u89E3\u538B\uFF0C\u518D\u9009\u62E9 login.json\u3002");
      }
      const reader = stream.getReader(), chunks = [];
      let size2 = 0;
      try {
        for (; ; ) {
          const { done, value } = await reader.read();
          if (done) break;
          size2 += value.length;
          if (size2 > entry.length || size2 > LIMITS.entry) {
            await reader.cancel();
            fail("ZIP \u5B9E\u9645\u89E3\u538B\u5185\u5BB9\u8D85\u8FC7\u58F0\u660E\u5927\u5C0F\u3002");
          }
          chunks.push(value);
        }
      } catch (e) {
        if (e instanceof SaveError) throw e;
        fail("ZIP \u538B\u7F29\u6570\u636E\u635F\u574F\u3002");
      }
      const result = new Uint8Array(size2);
      let at = 0;
      for (const chunk of chunks) {
        result.set(chunk, at);
        at += chunk.length;
      }
      body = result;
    }
    if (body.length !== entry.length || crc32(body) !== entry.crc) fail("ZIP \u6587\u4EF6\u6821\u9A8C\u5931\u8D25\uFF0C\u8BF7\u91CD\u65B0\u5BFC\u51FA\u5907\u4EFD\u3002");
    if (!entry.name.endsWith("/")) files.set(entry.name, body.slice());
  }
  return files;
}
var snapshotPattern = /^Accounts\/snapshots\/([0-9]{8}-[0-9]{6}-[a-f0-9]{8})\/login\.json$/;
var nightfallFilePattern = /^Accounts\/(?:active\.json|snapshots\/[0-9]{8}-[0-9]{6}-[a-f0-9]{8}\/(?:manifest\.json|login\.json|root-profile\.ini|platform-profile\.ini))$/;
async function readBackup(data, filename = "") {
  if (!(data instanceof Uint8Array) || data.length > LIMITS.input) fail("\u6587\u4EF6\u8D85\u8FC7 8 MB\uFF0C\u8BF7\u9009\u62E9\u8D26\u53F7 JSON \u6216\u5907\u4EFD ZIP\u3002");
  if (data[0] !== 80 || data[1] !== 75) {
    const obj = parseJSON(text(data));
    const login = await normalizeLogin(obj);
    return [{ login, kind: typeof obj.password === "string" ? "\u65E7\u7248\u8D26\u53F7 JSON" : "\u901A\u7528\u8D26\u53F7 JSON", saved: null, sourceName: filename, profiles: null }];
  }
  const files = await readZip(data), records2 = [];
  const isNightfall = [...files.keys()].some((path) => path.startsWith("Accounts/"));
  if (isNightfall && [...files.keys()].some((path) => !nightfallFilePattern.test(path))) fail("Nightfall ZIP \u542B\u6709\u4E0D\u652F\u6301\u7684\u8DEF\u5F84\uFF0C\u8BF7\u4ECE\u542F\u52A8\u5668\u91CD\u65B0\u5BFC\u51FA\u5907\u4EFD\u3002");
  for (const [path, content] of files) {
    const match = path.match(snapshotPattern);
    if (match) {
      const root = path.slice(0, -"login.json".length);
      const manifestBytes = files.get(root + "manifest.json");
      if (!manifestBytes) fail("Nightfall \u5FEB\u7167\u7F3A\u5C11 manifest.json\u3002");
      const manifest = parseJSON(text(manifestBytes));
      if (!manifest.Hashes || typeof manifest.Hashes !== "object" || typeof manifest.Saved !== "string") fail("Nightfall \u5FEB\u7167\u7F3A\u5C11\u6821\u9A8C\u6458\u8981\u6216\u4FDD\u5B58\u65F6\u95F4\u3002");
      const profiles = /* @__PURE__ */ Object.create(null);
      for (const part of ["login.json", "root-profile.ini", "platform-profile.ini"]) {
        const raw = files.get(root + part), digest = manifest.Hashes[part];
        if (!raw || typeof digest !== "string" || (await sha256(raw)).toLowerCase() !== digest.toLowerCase()) fail("Nightfall \u5FEB\u7167\u6587\u4EF6\u7F3A\u5931\u6216\u6458\u8981\u4E0D\u4E00\u81F4\uFF0C\u672A\u8BFB\u53D6\u8D26\u53F7\u3002");
        if (part !== "login.json") profiles[part] = raw;
      }
      records2.push({ login: await normalizeLogin(parseJSON(text(content))), kind: "Nightfall \u8D26\u53F7\u5FEB\u7167", saved: manifest.Saved, sourceName: path, profiles });
    }
  }
  if (isNightfall && !records2.length) fail("Nightfall ZIP \u6CA1\u6709\u5B8C\u6574\u7684\u8D26\u53F7\u5FEB\u7167\u3002");
  if (!records2.length) {
    for (const [path, raw] of files) if (/(?:^|\/)(?:smc_login|account|login)\.json$/.test(path)) {
      records2.push({ login: await normalizeLogin(parseJSON(text(raw))), kind: "ZIP \u5185\u8D26\u53F7 JSON", saved: null, sourceName: path, profiles: null });
    }
  }
  if (!records2.length) fail("ZIP \u4E2D\u6CA1\u6709\u627E\u5230\u8D26\u53F7\u6587\u4EF6\uFF0C\u8BF7\u9009\u62E9\u8D26\u53F7\u5907\u4EFD\u3002");
  if (records2.length > 32) fail("\u5907\u4EFD\u5305\u542B\u592A\u591A\u8D26\u53F7\uFF0C\u8BF7\u5728\u542F\u52A8\u5668\u4E2D\u5355\u72EC\u5BFC\u51FA\u9700\u8981\u7684\u8D26\u53F7\u3002");
  return records2;
}
function loginBytes(login) {
  return bytes(JSON.stringify({ username: login.username, token: login.token, udid: login.udid }, null, 2) + "\n");
}
function packFiles(files) {
  return zipSync(files, { level: 0 });
}
async function exportJSON(record, target2) {
  if (!["android", "ios", "pc", "generic"].includes(target2)) fail("\u8BF7\u9009\u62E9\u6709\u6548\u7684\u5BFC\u51FA\u5E73\u53F0\u3002");
  const content = loginBytes(await normalizeLogin(record.login));
  const checked = await normalizeLogin(parseJSON(text(content)));
  if (await fingerprint(checked) !== await fingerprint(record.login)) fail("\u8F6C\u6362\u540E\u8EAB\u4EFD\u6821\u9A8C\u4E0D\u4E00\u81F4\uFF0C\u672A\u751F\u6210\u6587\u4EF6\u3002");
  return { filename: target2 === "generic" ? "account.json" : "smc_login.json", data: content, mime: "application/json" };
}
async function makeNightfallProfiles(value, randomBytes = crypto.getRandomValues(new Uint8Array(4))) {
  const login = await normalizeLogin(value);
  if (!(randomBytes instanceof Uint8Array) || randomBytes.length !== 4) fail("PC \u672C\u5730\u914D\u7F6E\u968F\u673A\u6807\u8BC6\u65E0\u6548\u3002");
  const accountId = new DataView(randomBytes.buffer, randomBytes.byteOffset, 4).getUint32(0, true);
  const accountNumber = 76561197960265728n + BigInt(accountId);
  const content = bytes(`# Local profile generated for this installation.\r
account_steamid=${accountNumber}\r
account_name=${login.username}\r
language=english\r
`);
  return { "root-profile.ini": content, "platform-profile.ini": content.slice() };
}
async function exportNightfall(record) {
  const login = await normalizeLogin(record.login), now = /* @__PURE__ */ new Date();
  const profiles = record.profiles || await makeNightfallProfiles(login);
  const timestamp = now.toISOString().replace(/[-:]/g, "").replace("T", "-").slice(0, 15);
  const random = [...crypto.getRandomValues(new Uint8Array(4))].map((n) => n.toString(16).padStart(2, "0")).join("");
  const id = `${timestamp}-${random}`, root = `Accounts/snapshots/${id}/`;
  const contents = { "login.json": loginBytes(login) }, hashes = {};
  for (const part of ["root-profile.ini", "platform-profile.ini"]) {
    const raw = profiles[part];
    if (!(raw instanceof Uint8Array) || raw.length > LIMITS.entry) fail("Nightfall \u914D\u5957\u914D\u7F6E\u7F3A\u5931\u6216\u5927\u5C0F\u65E0\u6548\u3002");
    contents[part] = raw;
  }
  for (const name of ["login.json", "root-profile.ini", "platform-profile.ini"]) hashes[name] = (await sha256(contents[name])).toUpperCase();
  const files = { "Accounts/active.json": bytes(JSON.stringify({ Snapshot: id })) };
  for (const name of Object.keys(contents)) files[root + name] = contents[name];
  files[root + "manifest.json"] = bytes(JSON.stringify({ Version: 1, Username: login.username, Saved: now.toISOString(), Hashes: hashes }, null, 2));
  const data = packFiles(files), roundTrip = await readBackup(data);
  if (roundTrip.length !== 1 || await fingerprint(roundTrip[0].login) !== await fingerprint(login)) fail("Nightfall \u5BFC\u51FA\u6821\u9A8C\u5931\u8D25\u3002");
  return { filename: "smc-nightfall-account.zip", data, mime: "application/zip" };
}

// web/i18n.js
var LOCALES = [
  ["zh-CN", "\u7B80\u4F53\u4E2D\u6587"],
  ["zh-TW", "\u7E41\u9AD4\u4E2D\u6587"],
  ["en", "English"],
  ["ja", "\u65E5\u672C\u8A9E"],
  ["ko", "\uD55C\uAD6D\uC5B4"]
];
var MESSAGES = {
  "zh-CN": {
    title: "SMC \u5B58\u6863\u4E2D\u8F6C\u7AD9 \xB7 \u535F\u5549\u541B\u5DE5\u5177\u7BB1",
    description: "\u5728\u672C\u673A\u6D4F\u89C8\u5668\u8F6C\u6362 SMC Crows \u7684 PC\u3001\u5B89\u5353\u548C iOS \u8D26\u53F7\u5907\u4EFD\u3002",
    brand: "\u535F\u5549\u541B",
    brandSub: "\u5DE5\u5177\u7BB1 / SMC",
    navGuides: "\u5BFC\u5165\u6559\u7A0B",
    navPrivacy: "\u9690\u79C1\u58F0\u660E",
    language: "\u8BED\u8A00",
    hero1: "\u6362\u4E2A\u8BBE\u5907\uFF0C",
    hero2: "\u7EE7\u7EED\u4F60\u7684",
    hero3: "\u673A\u7532\u4E4B\u65C5\u3002",
    heroText: "\u628A PC\u3001\u5B89\u5353\u548C iOS \u7684\u8D26\u53F7\u5907\u4EFD\u63A5\u8D77\u6765\u3002\u9009\u62E9\u6587\u4EF6\uFF0C\u8F6C\u6362\u683C\u5F0F\uFF0C\u518D\u5E26\u56DE\u4F60\u7684\u6E38\u620F\u3002",
    localBadge: "\u6587\u4EF6\u53EA\u5728\u5F53\u524D\u6D4F\u89C8\u5668\u5904\u7406\uFF0C\u4E0D\u4E0A\u4F20",
    sourceTitle: "\u9009\u62E9\u4F60\u7684\u5907\u4EFD",
    demo: "\u8BD5\u7528\u793A\u4F8B",
    clear: "\u6E05\u7A7A",
    localNotice: "\u672C\u5730\u8BFB\u53D6\u3001\u672C\u5730\u8F6C\u6362\u3002\u6587\u4EF6\u548C\u8D26\u53F7\u51ED\u636E\u4E0D\u4F1A\u4E0A\u4F20\u5230\u670D\u52A1\u5668\u3002",
    viewStatement: "\u67E5\u770B\u58F0\u660E",
    chooseDrop: "\u9009\u62E9\u6587\u4EF6\uFF0C\u6216\u62D6\u5230\u8FD9\u91CC",
    acceptedFiles: "\u8D26\u53F7 JSON / Nightfall \u5907\u4EFD ZIP \xB7 \u6700\u5927 8 MB",
    chooseFile: "\u9009\u62E9\u5907\u4EFD\u6587\u4EF6",
    pasteSummary: "\u6211\u60F3\u7C98\u8D34 JSON \u5185\u5BB9",
    jsonLabel: "\u8D26\u53F7 JSON",
    jsonPlaceholder: "\u5728\u8FD9\u91CC\u7C98\u8D34\u8D26\u53F7\u5907\u4EFD JSON",
    readContent: "\u8BFB\u53D6\u5185\u5BB9",
    chooseSnapshot: "\u9009\u62E9\u8981\u8F6C\u6362\u7684\u5FEB\u7167",
    targetTitle: "\u5E26\u5230\u54EA\u4E2A\u8BBE\u5907\uFF1F",
    sameAccount: "\u540C\u4E00\u8D26\u53F7",
    android: "\u5B89\u5353",
    ios: "iPhone / iPad",
    pc: "Windows PC",
    outputLabel: "\u751F\u6210\u6587\u4EF6",
    keepIdentity: "\u4FDD\u7559\u539F\u8D26\u53F7\u7684 username\u3001token \u548C udid\u3002",
    nativeKeep: "\u4FDD\u7559\u539F PC \u914D\u5957\u914D\u7F6E\uFF0C\u8D26\u53F7\u51ED\u636E\u4E0D\u53D8\u3002",
    nativeGenerate: "\u6309 Nightfall \u539F\u59CB\u89C4\u5219\u751F\u6210 PC \u672C\u5730\u914D\u7F6E\uFF0C\u8D26\u53F7\u51ED\u636E\u4E0D\u53D8\u3002",
    nativeOption: "Nightfall \u539F\u751F ZIP\uFF08\u53D6\u6D88\u52FE\u9009\u5BFC\u51FA\u901A\u7528 JSON\uFF09",
    convert: "\u672C\u5730\u8F6C\u6362\u5E76\u4E0B\u8F7D",
    downloadLocal: "\u7ED3\u679C\u7531\u672C\u673A\u6D4F\u89C8\u5668\u751F\u6210\uFF0C\u4E0D\u7ECF\u8FC7\u670D\u52A1\u5668\u3002\u4E0B\u8F7D\u540E\u6309\u4E0B\u65B9\u6559\u7A0B\u5BFC\u5165\u3002",
    privacyHeading: "\u8D26\u53F7\u7559\u5728\u4F60\u624B\u91CC\u3002",
    privacyLead: "\u672C\u5DE5\u5177\u4E0D\u6536\u96C6\u3001\u4E0A\u4F20\u6216\u5728\u670D\u52A1\u5668\u4FDD\u5B58\u4F60\u7684\u6E38\u620F\u8D26\u53F7\u51ED\u636E\u548C\u5B58\u6863\u5185\u5BB9\u3002",
    privacyTitle: "\u9690\u79C1\u58F0\u660E",
    privacyData: "\u4F60\u9009\u62E9\u7684\u6587\u4EF6\u3001\u7C98\u8D34\u7684 JSON\u3001\u8D26\u53F7\u51ED\u636E\uFF08username\u3001token\u3001udid \u53CA\u65E7\u7248 password\uFF09\u3001\u8EAB\u4EFD\u6307\u7EB9\u548C\u8F6C\u6362\u7ED3\u679C\uFF0C\u5747\u5728\u5F53\u524D\u8BBE\u5907\u7684\u6D4F\u89C8\u5668\u5185\u5904\u7406\uFF0C\u4E0D\u53D1\u9001\u5230\u670D\u52A1\u5668\u3002",
    privacyRetention: "\u8F6C\u6362\u5668\u6CA1\u6709\u8D26\u53F7\u4E0A\u4F20\u63A5\u53E3\uFF0C\u4E0D\u628A\u8D26\u53F7\u5185\u5BB9\u5199\u5165\u6570\u636E\u5E93\u3001\u6D4F\u89C8\u5668\u6301\u4E45\u5B58\u50A8\u3001\u7EDF\u8BA1\u6216\u9519\u8BEF\u65E5\u5FD7\u3002\u70B9\u51FB\u201C\u6E05\u7A7A\u201D\u6216\u79BB\u5F00\u9875\u9762\u4F1A\u6E05\u9664\u663E\u793A\u5185\u5BB9\u3001\u89E3\u9664\u5185\u5B58\u5F15\u7528\u5E76\u64A4\u9500\u4E0B\u8F7D\u94FE\u63A5\uFF1B\u5DF2\u4FDD\u5B58\u5230\u8BBE\u5907\u7684\u6587\u4EF6\u7531\u4F60\u81EA\u884C\u4FDD\u7BA1\u3002",
    privacyPreference: "\u201C\u4E0D\u518D\u663E\u793A\u201D\u4EC5\u5728\u672C\u8BBE\u5907\u4FDD\u5B58\u4E00\u4E2A\u793E\u533A\u63D0\u793A\u5F00\u5173\uFF0C\u4E0D\u4FDD\u5B58\u8D26\u53F7\u5185\u5BB9\u3002",
    networkSummary: "\u8054\u7F51\u8303\u56F4\u4E0E\u81EA\u884C\u9A8C\u8BC1",
    networkText: "\u516C\u5F00\u7F51\u9875\u7248\u65E0\u9700\u6CE8\u518C\u6216\u767B\u5F55\u3002\u6253\u5F00\u7F51\u9875\u4F1A\u4EA7\u751F\u6B63\u5E38\u7684\u7F51\u9875\u52A0\u8F7D\u4E0E\u6258\u7BA1\u8BBF\u95EE\u8BB0\u5F55\uFF1B\u8D26\u53F7\u8F6C\u6362\u5728\u672C\u673A\u5B8C\u6210\u3002\u70B9\u51FB\u6559\u7A0B\u3001B \u7AD9\u6216\u9891\u9053\u94FE\u63A5\u4F1A\u8BBF\u95EE\u76F8\u5E94\u5916\u90E8\u7F51\u7AD9\u3002",
    verifyText: "\u9875\u9762\u52A0\u8F7D\u5B8C\u6210\u540E\u53EF\u4EE5\u65AD\u7F51\u518D\u8F6C\u6362\uFF0C\u4E5F\u53EF\u4EE5\u4E0B\u8F7D\u79BB\u7EBF\u7248\u3002\u79BB\u7EBF\u6587\u4EF6\u5185\u542B\u5168\u90E8\u8F6C\u6362\u4EE3\u7801\u4E0E\u6837\u5F0F\uFF0C\u4E0D\u9700\u8981\u4ECE\u670D\u52A1\u5668\u52A0\u8F7D\u8F6C\u6362\u7EC4\u4EF6\u3002",
    offlineDownload: "\u4E0B\u8F7D\u79BB\u7EBF\u7248",
    offlineNote: "\u4FDD\u5B58\u540E\u7528\u6D4F\u89C8\u5668\u6253\u5F00\uFF0C\u65AD\u7F51\u4E5F\u80FD\u8F6C\u6362\u3002",
    offlineReady: "\u79BB\u7EBF\u7248 \xB7 \u5DF2\u5305\u542B\u5168\u90E8\u8F6C\u6362\u4EE3\u7801",
    offlineLocalNote: "\u6587\u4EF6\u5728\u672C\u673A\u5904\u7406\uFF0C\u8F6C\u6362\u8FC7\u7A0B\u4E0D\u9700\u8981\u8054\u7F51\u3002",
    nextEyebrow: "\u4E0B\u4E00\u6B65",
    guideTitle: "\u4E0B\u8F7D\u5B8C\u6210\uFF0C\u63A5\u7740\u8FD9\u6837\u505A",
    step: "\u6B65\u9AA4 {count}",
    steamHeading: "\u4F60\u7528\u7684\u662F Steam \u767B\u5F55\uFF1F",
    steamText: "Steam \u51ED\u636E\u4E0D\u80FD\u8F6C\u6362\u6210\u624B\u673A\u8D26\u53F7\u6587\u4EF6\u3002\u5148\u5728\u5B89\u5353\u6216 iOS \u521B\u5EFA\u53EF\u767B\u5F55\u7684 Crows \u8D26\u53F7\uFF0C\u518D\u901A\u8FC7\u5B98\u7F51\u8D26\u53F7\u5408\u5E76\u529F\u80FD\u8FC1\u79FB\u6E38\u620F\u8FDB\u5EA6\u3002",
    steamLink: "\u6253\u5F00\u5B98\u7F51\u8D26\u53F7\u5165\u53E3",
    aboutHeading: "\u8FD9\u91CC\u8F6C\u6362\u4EC0\u4E48\uFF1F",
    aboutText: "\u8F6C\u6362\u7684\u662F Crows \u5728\u7EBF\u8D26\u53F7\u7684\u767B\u5F55\u5907\u4EFD\uFF0C\u89D2\u8272\u8FDB\u5EA6\u7531\u670D\u52A1\u5668\u4FDD\u5B58\u3002\u79BB\u7EBF\u7248\u89D2\u8272\u5B58\u6863\u3001\u539F\u5B98\u670D\u5B58\u6863\u548C\u4E24\u4E2A\u8D26\u53F7\u7684\u8FDB\u5EA6\u5408\u5E76\uFF0C\u9700\u8981\u4F7F\u7528\u5BF9\u5E94\u5DE5\u5177\u6216\u5B98\u7F51\u529F\u80FD\u3002",
    formatSummary: "PC Nightfall \u7684\u683C\u5F0F\u8BF4\u660E",
    formatText: "\u652F\u6301\u5B89\u5353\u3001iOS \u8D26\u53F7 JSON \u4E0E Nightfall \u539F\u751F\u5907\u4EFD ZIP \u53CC\u5411\u8F6C\u6362\u3002\u624B\u673A\u8F6C PC \u65F6\u6309\u539F\u59CB\u811A\u672C\u751F\u6210\u4E24\u4EFD\u4E00\u81F4\u7684\u672C\u5730\u914D\u7F6E\uFF1B\u5DF2\u6709 PC \u5907\u4EFD\u4FDD\u7559\u539F\u914D\u7F6E\u3002username\u3001token \u548C udid \u4E0D\u53D8\u3002\u542F\u52A8\u5668\u53CA\u670D\u52A1\u5668\u7684\u767B\u5F55\u517C\u5BB9\u6027\u7531\u5BF9\u5E94\u7248\u672C\u51B3\u5B9A\u3002",
    footerName: "\u535F\u5549\u541B\u5DE5\u5177\u7BB1 \xB7 SMC \u5B58\u6863\u4E2D\u8F6C\u7AD9",
    footerCompatibility: "\u517C\u5BB9\u4F9D\u636E\uFF1ACrows \u8D26\u53F7\u6587\u4EF6 / Nightfall 1.8.1 \xB7 2026.11.29",
    communityOpen: "\u5173\u6CE8\u535F\u5549\u541B / \u52A0\u5165\u9891\u9053",
    promoTitle: "\u548C\u535F\u5549\u541B\u4E00\u8D77\u73A9",
    promoText: "\u5173\u6CE8\u65B0\u6559\u7A0B\u3001\u76F4\u64AD\u548C\u5DE5\u5177\u66F4\u65B0\uFF0C\u4E5F\u6B22\u8FCE\u52A0\u5165\u300C\u535F\u5549\u541B\u7684\u4FEE\u9970\u57FA\u56E2\u300D\u7C89\u4E1D\u9891\u9053\u3002",
    bilibili: "\u5173\u6CE8 B \u7AD9\u535F\u5549\u541B",
    channel: "\u52A0\u5165\u7C89\u4E1D\u9891\u9053",
    dontShow: "\u4E0D\u518D\u663E\u793A\u6B64\u63D0\u793A",
    continueConvert: "\u7EE7\u7EED\u8F6C\u6362",
    close: "\u5173\u95ED",
    empty: "\u8FD8\u6CA1\u6709\u9009\u62E9\u6587\u4EF6",
    reading: "\u6B63\u5728\u8BFB\u53D6\u5E76\u6821\u9A8C\u5907\u4EFD\u2026",
    ready: "\u5907\u4EFD\u6821\u9A8C\u5B8C\u6210\uFF0C\u53EF\u4EE5\u8F6C\u6362\u3002",
    multipleStatus: "\u627E\u5230 {count} \u4E2A\u5FEB\u7167\uFF0C\u8BF7\u9009\u62E9\u540E\u8F6C\u6362\u3002",
    snapshotCount: "\u627E\u5230 {count} \u4E2A\u8D26\u53F7\u5FEB\u7167",
    selectAccount: "\u8BF7\u9009\u62E9\u9700\u8981\u7684\u8D26\u53F7",
    selectNote: "\u9009\u62E9\u540E\u518D\u8F6C\u6362\uFF0C\u907F\u514D\u9009\u9519\u8D26\u53F7\u3002",
    savedTime: "\u5FEB\u7167\u4FDD\u5B58\u65F6\u95F4\uFF1A{time}",
    knownCredentials: "\u5DF2\u8BC6\u522B\u5B8C\u6574\u8D26\u53F7\u51ED\u636E\u3002\u4E0D\u4F1A\u5728\u9875\u9762\u5C55\u793A token\u3002",
    identityLabel: "\u8EAB\u4EFD\u6307\u7EB9",
    kindGeneric: "\u901A\u7528\u8D26\u53F7 JSON",
    kindLegacy: "\u65E7\u7248\u8D26\u53F7 JSON",
    kindNightfall: "Nightfall \u8D26\u53F7\u5FEB\u7167",
    kindZip: "ZIP \u5185\u8D26\u53F7 JSON",
    demoKind: "\u6F14\u793A\u6570\u636E \xB7 \u8BF7\u6362\u5165\u81EA\u5DF1\u7684\u5907\u4EFD",
    demoStatus: "\u5F53\u524D\u662F\u793A\u4F8B\u6570\u636E\uFF0C\u6362\u5165\u81EA\u5DF1\u7684\u5907\u4EFD\u540E\u624D\u80FD\u8FC1\u79FB\u8D26\u53F7\u3002",
    oneFile: "\u8BF7\u4E00\u6B21\u9009\u62E9\u4E00\u4E2A\u8D26\u53F7\u5907\u4EFD\u3002",
    fileTooLarge: "\u6587\u4EF6\u8D85\u8FC7 8 MB\uFF0C\u8BF7\u9009\u62E9\u8D26\u53F7\u5907\u4EFD\uFF0C\u4E0D\u8981\u9009\u62E9\u6E38\u620F\u5B89\u88C5\u5305\u3002",
    readFailed: "\u65E0\u6CD5\u8BFB\u53D6\u5907\u4EFD\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9\u539F\u59CB\u6587\u4EF6\u3002",
    convertFailed: "\u8F6C\u6362\u7ED3\u679C\u672A\u901A\u8FC7\u6821\u9A8C\uFF0C\u8BF7\u91CD\u65B0\u8BFB\u53D6\u539F\u59CB\u5907\u4EFD\u540E\u518D\u8BD5\u3002",
    converting: "\u6B63\u5728\u672C\u5730\u8F6C\u6362\u2026",
    convertedStatus: "\u8F6C\u6362\u5B8C\u6210\u3002\u5982\u672A\u81EA\u52A8\u4E0B\u8F7D\uFF0C\u70B9\u51FB\u4FDD\u5B58\u94FE\u63A5\u3002",
    saveFile: "\u4FDD\u5B58 {filename}",
    resultNote: "\u8F6C\u6362\u524D\u540E\u8EAB\u4EFD\u6307\u7EB9\u4E00\u81F4\u3002\u63A5\u7740\u6309\u4E0B\u65B9 {platform} \u6559\u7A0B\u5BFC\u5165\u3002",
    jsonTooLarge: "JSON \u8D85\u8FC7 64 KB\uFF0C\u8BF7\u9009\u62E9\u5355\u4E2A\u8D26\u53F7\u5907\u4EFD\u3002",
    invalidJson: "JSON \u683C\u5F0F\u65E0\u6548\u6216\u6709\u91CD\u590D\u5B57\u6BB5\uFF0C\u8BF7\u91CD\u65B0\u5BFC\u51FA\u8D26\u53F7\u5907\u4EFD\u3002",
    invalidLogin: "\u9700\u8981\u5B8C\u6574\u7684 username\u300164 \u4F4D\u5341\u516D\u8FDB\u5236 token \u548C udid\u3002\u4EC5\u6709\u73A9\u5BB6\u7F16\u53F7\u6216 Steam ID \u65E0\u6CD5\u8F6C\u6362\u3002",
    credentialConflict: "\u5907\u4EFD\u4E2D\u7684 token \u4E0E\u65E7\u7248 password \u4E0D\u4E00\u81F4\uFF0C\u672A\u751F\u6210\u6587\u4EF6\u3002",
    invalidZip: "ZIP \u635F\u574F\u6216\u683C\u5F0F\u4E0D\u652F\u6301\uFF0C\u8BF7\u91CD\u65B0\u5BFC\u51FA\u8D26\u53F7\u5907\u4EFD ZIP\uFF0C\u4E0D\u8981\u9009\u62E9\u6E38\u620F\u8D44\u6E90\u5305\u3002",
    unsupportedZip: "\u6B64\u6D4F\u89C8\u5668\u4E0D\u80FD\u89E3\u538B\u8BE5 ZIP\u3002\u8BF7\u5148\u5728\u8BBE\u5907\u4E0A\u89E3\u538B\uFF0C\u518D\u9009\u62E9 login.json\u3002",
    invalidNightfall: "Nightfall \u5FEB\u7167\u4E0D\u5B8C\u6574\u6216\u6821\u9A8C\u5931\u8D25\uFF0C\u8BF7\u4ECE\u542F\u52A8\u5668\u91CD\u65B0\u5BFC\u51FA\u3002",
    largeBackup: "\u5907\u4EFD\u5185\u5BB9\u8FC7\u5927\u6216\u5FEB\u7167\u8FC7\u591A\uFF0C\u8BF7\u5355\u72EC\u5BFC\u51FA\u9700\u8981\u7684\u8D26\u53F7\u3002",
    guideLinkAndroid: "\u5B89\u5353\u5B89\u88C5\u4E0E\u8D26\u53F7\u6559\u7A0B",
    guideLinkIOS: "iOS \u5B89\u88C5\u5165\u53E3",
    guideLinkPC: "PC \u8D26\u53F7\u5907\u4EFD\u4E0E\u6062\u590D\u6559\u7A0B"
  },
  "zh-TW": {
    title: "SMC \u5B58\u6A94\u4E2D\u8F49\u7AD9 \xB7 \u535F\u5549\u541B\u5DE5\u5177\u7BB1",
    description: "\u5728\u672C\u6A5F\u700F\u89BD\u5668\u8F49\u63DB SMC Crows \u7684 PC\u3001Android \u548C iOS \u5E33\u865F\u5099\u4EFD\u3002",
    brand: "\u535F\u5549\u541B",
    brandSub: "\u5DE5\u5177\u7BB1 / SMC",
    navGuides: "\u532F\u5165\u6559\u5B78",
    navPrivacy: "\u96B1\u79C1\u8072\u660E",
    language: "\u8A9E\u8A00",
    hero1: "\u63DB\u500B\u88DD\u7F6E\uFF0C",
    hero2: "\u7E7C\u7E8C\u4F60\u7684",
    hero3: "\u6A5F\u7532\u4E4B\u65C5\u3002",
    heroText: "\u628A PC\u3001Android \u548C iOS \u7684\u5E33\u865F\u5099\u4EFD\u63A5\u8D77\u4F86\u3002\u9078\u64C7\u6A94\u6848\u3001\u8F49\u63DB\u683C\u5F0F\uFF0C\u518D\u5E36\u56DE\u904A\u6232\u3002",
    localBadge: "\u6A94\u6848\u53EA\u5728\u76EE\u524D\u700F\u89BD\u5668\u8655\u7406\uFF0C\u4E0D\u4E0A\u50B3",
    sourceTitle: "\u9078\u64C7\u4F60\u7684\u5099\u4EFD",
    demo: "\u8A66\u7528\u7BC4\u4F8B",
    clear: "\u6E05\u7A7A",
    localNotice: "\u672C\u6A5F\u8B80\u53D6\u3001\u672C\u6A5F\u8F49\u63DB\u3002\u6A94\u6848\u8207\u5E33\u865F\u6191\u8B49\u4E0D\u6703\u4E0A\u50B3\u81F3\u4F3A\u670D\u5668\u3002",
    viewStatement: "\u67E5\u770B\u8072\u660E",
    chooseDrop: "\u9078\u64C7\u6A94\u6848\uFF0C\u6216\u62D6\u66F3\u5230\u9019\u88E1",
    acceptedFiles: "\u5E33\u865F JSON / Nightfall \u5099\u4EFD ZIP \xB7 \u6700\u5927 8 MB",
    chooseFile: "\u9078\u64C7\u5099\u4EFD\u6A94\u6848",
    pasteSummary: "\u6211\u8981\u8CBC\u4E0A JSON \u5167\u5BB9",
    jsonLabel: "\u5E33\u865F JSON",
    jsonPlaceholder: "\u5728\u9019\u88E1\u8CBC\u4E0A\u5E33\u865F\u5099\u4EFD JSON",
    readContent: "\u8B80\u53D6\u5167\u5BB9",
    chooseSnapshot: "\u9078\u64C7\u8981\u8F49\u63DB\u7684\u5FEB\u7167",
    targetTitle: "\u8981\u5E36\u5230\u54EA\u500B\u88DD\u7F6E\uFF1F",
    sameAccount: "\u540C\u4E00\u5E33\u865F",
    android: "Android",
    ios: "iPhone / iPad",
    pc: "Windows PC",
    outputLabel: "\u7522\u751F\u6A94\u6848",
    keepIdentity: "\u4FDD\u7559\u539F\u5E33\u865F\u7684 username\u3001token \u548C udid\u3002",
    nativeKeep: "\u4FDD\u7559\u539F PC \u914D\u5957\u8A2D\u5B9A\uFF0C\u5E33\u865F\u6191\u8B49\u4E0D\u8B8A\u3002",
    nativeGenerate: "\u4F9D Nightfall \u539F\u59CB\u898F\u5247\u7522\u751F PC \u672C\u6A5F\u8A2D\u5B9A\uFF0C\u5E33\u865F\u6191\u8B49\u4E0D\u8B8A\u3002",
    nativeOption: "Nightfall \u539F\u751F ZIP\uFF08\u53D6\u6D88\u52FE\u9078\u53EF\u532F\u51FA\u901A\u7528 JSON\uFF09",
    convert: "\u672C\u6A5F\u8F49\u63DB\u4E26\u4E0B\u8F09",
    downloadLocal: "\u7D50\u679C\u7531\u672C\u6A5F\u700F\u89BD\u5668\u7522\u751F\uFF0C\u4E0D\u7D93\u904E\u4F3A\u670D\u5668\u3002\u4E0B\u8F09\u5F8C\u4F9D\u4E0B\u65B9\u6559\u5B78\u532F\u5165\u3002",
    privacyHeading: "\u5E33\u865F\u7559\u5728\u4F60\u624B\u88E1\u3002",
    privacyLead: "\u672C\u5DE5\u5177\u4E0D\u6536\u96C6\u3001\u4E0A\u50B3\u6216\u5728\u4F3A\u670D\u5668\u5132\u5B58\u4F60\u7684\u904A\u6232\u5E33\u865F\u6191\u8B49\u8207\u5B58\u6A94\u5167\u5BB9\u3002",
    privacyTitle: "\u96B1\u79C1\u8072\u660E",
    privacyData: "\u4F60\u9078\u64C7\u7684\u6A94\u6848\u3001\u8CBC\u4E0A\u7684 JSON\u3001\u5E33\u865F\u6191\u8B49\uFF08username\u3001token\u3001udid \u8207\u820A\u7248 password\uFF09\u3001\u8EAB\u5206\u6307\u7D0B\u53CA\u8F49\u63DB\u7D50\u679C\uFF0C\u90FD\u5728\u76EE\u524D\u88DD\u7F6E\u7684\u700F\u89BD\u5668\u8655\u7406\uFF0C\u4E0D\u50B3\u9001\u5230\u4F3A\u670D\u5668\u3002",
    privacyRetention: "\u8F49\u63DB\u5668\u6C92\u6709\u5E33\u865F\u4E0A\u50B3\u4ECB\u9762\uFF0C\u4E0D\u6703\u5C07\u5E33\u865F\u5167\u5BB9\u5BEB\u5165\u8CC7\u6599\u5EAB\u3001\u700F\u89BD\u5668\u6301\u4E45\u5132\u5B58\u3001\u7D71\u8A08\u6216\u932F\u8AA4\u8A18\u9304\u3002\u9EDE\u9078\u300C\u6E05\u7A7A\u300D\u6216\u96E2\u958B\u9801\u9762\u6703\u6E05\u9664\u986F\u793A\u5167\u5BB9\u3001\u89E3\u9664\u8A18\u61B6\u9AD4\u53C3\u7167\u4E26\u64A4\u92B7\u4E0B\u8F09\u9023\u7D50\uFF1B\u5DF2\u5132\u5B58\u7684\u6A94\u6848\u7531\u4F60\u81EA\u884C\u4FDD\u7BA1\u3002",
    privacyPreference: "\u300C\u4E0D\u518D\u986F\u793A\u300D\u50C5\u5728\u672C\u88DD\u7F6E\u5132\u5B58\u4E00\u500B\u793E\u7FA4\u63D0\u793A\u958B\u95DC\uFF0C\u4E0D\u5132\u5B58\u5E33\u865F\u5167\u5BB9\u3002",
    networkSummary: "\u9023\u7DDA\u7BC4\u570D\u8207\u81EA\u884C\u9A57\u8B49",
    networkText: "\u516C\u958B\u7DB2\u9801\u7248\u7121\u9700\u8A3B\u518A\u6216\u767B\u5165\u3002\u958B\u555F\u7DB2\u9801\u6703\u7522\u751F\u4E00\u822C\u7DB2\u9801\u8F09\u5165\u8207\u8A17\u7BA1\u5B58\u53D6\u8A18\u9304\uFF1B\u5E33\u865F\u8F49\u63DB\u5728\u672C\u6A5F\u5B8C\u6210\u3002\u9EDE\u9078\u6559\u5B78\u3001B \u7AD9\u6216\u983B\u9053\u9023\u7D50\u6703\u958B\u555F\u5C0D\u61C9\u7684\u5916\u90E8\u7DB2\u7AD9\u3002",
    verifyText: "\u9801\u9762\u8F09\u5165\u5B8C\u6210\u5F8C\u53EF\u4EE5\u65B7\u7DDA\u518D\u8F49\u63DB\uFF0C\u4E5F\u53EF\u4EE5\u4E0B\u8F09\u96E2\u7DDA\u7248\u3002\u96E2\u7DDA\u6A94\u6848\u5167\u542B\u5168\u90E8\u8F49\u63DB\u7A0B\u5F0F\u8207\u6A23\u5F0F\uFF0C\u4E0D\u9700\u8981\u5F9E\u4F3A\u670D\u5668\u8F09\u5165\u8F49\u63DB\u5143\u4EF6\u3002",
    offlineDownload: "\u4E0B\u8F09\u96E2\u7DDA\u7248",
    offlineNote: "\u5132\u5B58\u5F8C\u4EE5\u700F\u89BD\u5668\u958B\u555F\uFF0C\u65B7\u7DDA\u4E5F\u80FD\u8F49\u63DB\u3002",
    offlineReady: "\u96E2\u7DDA\u7248 \xB7 \u5DF2\u5305\u542B\u5168\u90E8\u8F49\u63DB\u7A0B\u5F0F",
    offlineLocalNote: "\u6A94\u6848\u5728\u672C\u6A5F\u8655\u7406\uFF0C\u8F49\u63DB\u904E\u7A0B\u4E0D\u9700\u8981\u9023\u7DDA\u3002",
    nextEyebrow: "\u4E0B\u4E00\u6B65",
    guideTitle: "\u4E0B\u8F09\u5B8C\u6210\uFF0C\u63A5\u8457\u9019\u6A23\u505A",
    step: "\u6B65\u9A5F {count}",
    steamHeading: "\u4F60\u4F7F\u7528 Steam \u767B\u5165\u55CE\uFF1F",
    steamText: "Steam \u6191\u8B49\u7121\u6CD5\u8F49\u63DB\u6210\u624B\u6A5F\u5E33\u865F\u6A94\u6848\u3002\u5148\u5728 Android \u6216 iOS \u5EFA\u7ACB\u53EF\u767B\u5165\u7684 Crows \u5E33\u865F\uFF0C\u518D\u900F\u904E\u5B98\u7DB2\u7684\u5E33\u865F\u5408\u4F75\u529F\u80FD\u9077\u79FB\u904A\u6232\u9032\u5EA6\u3002",
    steamLink: "\u958B\u555F\u5B98\u7DB2\u5E33\u865F\u5165\u53E3",
    aboutHeading: "\u9019\u88E1\u8F49\u63DB\u4EC0\u9EBC\uFF1F",
    aboutText: "\u8F49\u63DB\u7684\u662F Crows \u7DDA\u4E0A\u5E33\u865F\u7684\u767B\u5165\u5099\u4EFD\uFF0C\u89D2\u8272\u9032\u5EA6\u7531\u4F3A\u670D\u5668\u5132\u5B58\u3002\u96E2\u7DDA\u89D2\u8272\u5B58\u6A94\u3001\u539F\u5B98\u65B9\u4F3A\u670D\u5668\u5B58\u6A94\u8207\u5169\u500B\u5E33\u865F\u7684\u9032\u5EA6\u5408\u4F75\uFF0C\u9700\u8981\u4F7F\u7528\u5C0D\u61C9\u5DE5\u5177\u6216\u5B98\u7DB2\u529F\u80FD\u3002",
    formatSummary: "PC Nightfall \u683C\u5F0F\u8AAA\u660E",
    formatText: "\u652F\u63F4 Android\u3001iOS \u5E33\u865F JSON \u8207 Nightfall \u539F\u751F\u5099\u4EFD ZIP \u96D9\u5411\u8F49\u63DB\u3002\u624B\u6A5F\u8F49 PC \u6642\u4F9D\u539F\u59CB\u6307\u4EE4\u78BC\u7522\u751F\u5169\u4EFD\u76F8\u540C\u7684\u672C\u6A5F\u8A2D\u5B9A\uFF1B\u65E2\u6709 PC \u5099\u4EFD\u6703\u4FDD\u7559\u539F\u8A2D\u5B9A\u3002username\u3001token \u8207 udid \u4E0D\u8B8A\u3002\u767B\u5165\u76F8\u5BB9\u6027\u53D6\u6C7A\u65BC\u555F\u52D5\u5668\u8207\u4F3A\u670D\u5668\u7248\u672C\u3002",
    footerName: "\u535F\u5549\u541B\u5DE5\u5177\u7BB1 \xB7 SMC \u5B58\u6A94\u4E2D\u8F49\u7AD9",
    footerCompatibility: "\u76F8\u5BB9\u4F9D\u64DA\uFF1ACrows \u5E33\u865F\u6A94\u6848 / Nightfall 1.8.1 \xB7 2026.11.29",
    communityOpen: "\u95DC\u6CE8\u535F\u5549\u541B / \u52A0\u5165\u983B\u9053",
    promoTitle: "\u548C\u535F\u5549\u541B\u4E00\u8D77\u73A9",
    promoText: "\u95DC\u6CE8\u65B0\u6559\u5B78\u3001\u76F4\u64AD\u8207\u5DE5\u5177\u66F4\u65B0\uFF0C\u4E5F\u6B61\u8FCE\u52A0\u5165\u300C\u535F\u5549\u541B\u7684\u4FEE\u9970\u57FA\u56E2\u300D\u7C89\u7D72\u983B\u9053\u3002",
    bilibili: "\u95DC\u6CE8 B \u7AD9\u535F\u5549\u541B",
    channel: "\u52A0\u5165\u7C89\u7D72\u983B\u9053",
    dontShow: "\u4E0D\u518D\u986F\u793A\u6B64\u63D0\u793A",
    continueConvert: "\u7E7C\u7E8C\u8F49\u63DB",
    close: "\u95DC\u9589",
    empty: "\u5C1A\u672A\u9078\u64C7\u6A94\u6848",
    reading: "\u6B63\u5728\u8B80\u53D6\u4E26\u9A57\u8B49\u5099\u4EFD\u2026",
    ready: "\u5099\u4EFD\u9A57\u8B49\u5B8C\u6210\uFF0C\u53EF\u4EE5\u8F49\u63DB\u3002",
    multipleStatus: "\u627E\u5230 {count} \u500B\u5FEB\u7167\uFF0C\u8ACB\u9078\u64C7\u5F8C\u8F49\u63DB\u3002",
    snapshotCount: "\u627E\u5230 {count} \u500B\u5E33\u865F\u5FEB\u7167",
    selectAccount: "\u8ACB\u9078\u64C7\u9700\u8981\u7684\u5E33\u865F",
    selectNote: "\u9078\u64C7\u5F8C\u518D\u8F49\u63DB\uFF0C\u907F\u514D\u9078\u932F\u5E33\u865F\u3002",
    savedTime: "\u5FEB\u7167\u5132\u5B58\u6642\u9593\uFF1A{time}",
    knownCredentials: "\u5DF2\u8FA8\u8B58\u5B8C\u6574\u5E33\u865F\u6191\u8B49\u3002\u9801\u9762\u4E0D\u6703\u986F\u793A token\u3002",
    identityLabel: "\u8EAB\u5206\u6307\u7D0B",
    kindGeneric: "\u901A\u7528\u5E33\u865F JSON",
    kindLegacy: "\u820A\u7248\u5E33\u865F JSON",
    kindNightfall: "Nightfall \u5E33\u865F\u5FEB\u7167",
    kindZip: "ZIP \u5167\u5E33\u865F JSON",
    demoKind: "\u793A\u7BC4\u8CC7\u6599 \xB7 \u8ACB\u63DB\u5165\u81EA\u5DF1\u7684\u5099\u4EFD",
    demoStatus: "\u76EE\u524D\u70BA\u793A\u7BC4\u8CC7\u6599\uFF0C\u8ACB\u63DB\u5165\u81EA\u5DF1\u7684\u5099\u4EFD\u4EE5\u9077\u79FB\u5E33\u865F\u3002",
    oneFile: "\u8ACB\u4E00\u6B21\u9078\u64C7\u4E00\u500B\u5E33\u865F\u5099\u4EFD\u3002",
    fileTooLarge: "\u6A94\u6848\u8D85\u904E 8 MB\uFF0C\u8ACB\u9078\u64C7\u5E33\u865F\u5099\u4EFD\uFF0C\u4E0D\u8981\u9078\u64C7\u904A\u6232\u5B89\u88DD\u5305\u3002",
    readFailed: "\u7121\u6CD5\u8B80\u53D6\u5099\u4EFD\uFF0C\u8ACB\u91CD\u65B0\u9078\u64C7\u539F\u59CB\u6A94\u6848\u3002",
    convertFailed: "\u8F49\u63DB\u7D50\u679C\u672A\u901A\u904E\u9A57\u8B49\uFF0C\u8ACB\u91CD\u65B0\u8B80\u53D6\u539F\u59CB\u5099\u4EFD\u5F8C\u518D\u8A66\u3002",
    converting: "\u6B63\u5728\u672C\u6A5F\u8F49\u63DB\u2026",
    convertedStatus: "\u8F49\u63DB\u5B8C\u6210\u3002\u82E5\u672A\u81EA\u52D5\u4E0B\u8F09\uFF0C\u8ACB\u9EDE\u9078\u5132\u5B58\u9023\u7D50\u3002",
    saveFile: "\u5132\u5B58 {filename}",
    resultNote: "\u8F49\u63DB\u524D\u5F8C\u8EAB\u5206\u6307\u7D0B\u4E00\u81F4\u3002\u8ACB\u4F9D\u4E0B\u65B9 {platform} \u6559\u5B78\u532F\u5165\u3002",
    jsonTooLarge: "JSON \u8D85\u904E 64 KB\uFF0C\u8ACB\u9078\u64C7\u55AE\u4E00\u5E33\u865F\u5099\u4EFD\u3002",
    invalidJson: "JSON \u683C\u5F0F\u7121\u6548\u6216\u542B\u6709\u91CD\u8907\u6B04\u4F4D\uFF0C\u8ACB\u91CD\u65B0\u532F\u51FA\u5E33\u865F\u5099\u4EFD\u3002",
    invalidLogin: "\u9700\u8981\u5B8C\u6574\u7684 username\u300164 \u4F4D\u5341\u516D\u9032\u4F4D token \u8207 udid\u3002\u50C5\u6709\u73A9\u5BB6\u7DE8\u865F\u6216 Steam ID \u7121\u6CD5\u8F49\u63DB\u3002",
    credentialConflict: "\u5099\u4EFD\u4E2D\u7684 token \u8207\u820A\u7248 password \u4E0D\u4E00\u81F4\uFF0C\u672A\u7522\u751F\u6A94\u6848\u3002",
    invalidZip: "ZIP \u640D\u58DE\u6216\u683C\u5F0F\u4E0D\u652F\u63F4\uFF0C\u8ACB\u91CD\u65B0\u532F\u51FA\u5E33\u865F\u5099\u4EFD ZIP\uFF0C\u4E0D\u8981\u9078\u64C7\u904A\u6232\u8CC7\u6E90\u5305\u3002",
    unsupportedZip: "\u6B64\u700F\u89BD\u5668\u7121\u6CD5\u89E3\u58D3\u7E2E\u8A72 ZIP\u3002\u8ACB\u5148\u5728\u88DD\u7F6E\u4E0A\u89E3\u58D3\u7E2E\uFF0C\u518D\u9078\u64C7 login.json\u3002",
    invalidNightfall: "Nightfall \u5FEB\u7167\u4E0D\u5B8C\u6574\u6216\u9A57\u8B49\u5931\u6557\uFF0C\u8ACB\u5F9E\u555F\u52D5\u5668\u91CD\u65B0\u532F\u51FA\u3002",
    largeBackup: "\u5099\u4EFD\u904E\u5927\u6216\u5FEB\u7167\u904E\u591A\uFF0C\u8ACB\u55AE\u7368\u532F\u51FA\u9700\u8981\u7684\u5E33\u865F\u3002",
    guideLinkAndroid: "Android \u5B89\u88DD\u8207\u5E33\u865F\u6559\u5B78",
    guideLinkIOS: "iOS \u5B89\u88DD\u5165\u53E3",
    guideLinkPC: "PC \u5E33\u865F\u5099\u4EFD\u8207\u9084\u539F\u6559\u5B78"
  },
  en: {
    title: "SMC Save Bridge \xB7 Porphyrin's Toolbox",
    description: "Convert SMC Crows account backups for PC, Android and iOS in your browser.",
    brand: "\u535F\u5549\u541B",
    brandSub: "TOOLBOX / SMC",
    navGuides: "Import guides",
    navPrivacy: "Privacy",
    language: "Language",
    hero1: "New device.",
    hero2: "Same ",
    hero3: "mecha journey.",
    heroText: "Bring your SMC Crows account between PC, Android and iOS. Choose a backup, convert its format, and take it back into the game.",
    localBadge: "Processed in your browser. No account uploads.",
    sourceTitle: "Choose your backup",
    demo: "Try a demo",
    clear: "Clear",
    localNotice: "Files are read and converted on your device. Files and account credentials are not uploaded.",
    viewStatement: "Privacy details",
    chooseDrop: "Choose a file, or drop it here",
    acceptedFiles: "Account JSON / Nightfall backup ZIP \xB7 up to 8 MB",
    chooseFile: "Choose backup",
    pasteSummary: "Paste JSON instead",
    jsonLabel: "Account JSON",
    jsonPlaceholder: "Paste your account backup JSON here",
    readContent: "Read JSON",
    chooseSnapshot: "Choose a snapshot to convert",
    targetTitle: "Where are you taking it?",
    sameAccount: "Same account",
    android: "Android",
    ios: "iPhone / iPad",
    pc: "Windows PC",
    outputLabel: "Output file",
    keepIdentity: "Keeps the original username, token and udid.",
    nativeKeep: "Keeps the original PC profiles and account credentials.",
    nativeGenerate: "Creates local PC profiles using Nightfall's original rules. Your account credentials stay unchanged.",
    nativeOption: "Native Nightfall ZIP (uncheck for generic JSON)",
    convert: "Convert locally & download",
    downloadLocal: "Your browser creates the output on your device. Follow the import guide below.",
    privacyHeading: "Your account stays with you.",
    privacyLead: "This tool does not collect, upload or store your game credentials or save contents on a server.",
    privacyTitle: "Privacy statement",
    privacyData: "Selected files, pasted JSON, account credentials (username, token, udid and legacy password), identity fingerprints and conversion results are processed in your current browser on your device. They are not sent to a server.",
    privacyRetention: "There is no account-upload endpoint. Account contents are not written to databases, persistent browser storage, analytics or error logs. Clear or leaving the page removes displayed account data, releases references and revokes download links. Files you have saved remain yours to manage.",
    privacyPreference: "\u201CDo not show again\u201D stores only a community-prompt preference on this device, never account contents.",
    networkSummary: "Network access and checking for yourself",
    networkText: "The public website needs no registration or sign-in. Opening it produces normal page-load and hosting access records; account conversion runs locally. Tutorial, Bilibili and community links open their respective external websites.",
    verifyText: "After the page has loaded, you can disconnect and convert, or download the offline edition. The offline file includes all conversion code and styles, with no conversion components to load from a server.",
    offlineDownload: "Download offline edition",
    offlineNote: "Save it, open it in a browser, and convert without a connection.",
    offlineReady: "Offline edition \xB7 all conversion code included",
    offlineLocalNote: "Files stay on your device. Conversion needs no connection.",
    nextEyebrow: "NEXT STOP",
    guideTitle: "Downloaded? Here is the next step.",
    step: "STEP {count}",
    steamHeading: "Signing in through Steam?",
    steamText: "Steam credentials cannot be converted into a mobile account file. Create a working Crows account on Android or iOS, then use the official account-merge feature to move game progress.",
    steamLink: "Open the official account page",
    aboutHeading: "What does this convert?",
    aboutText: "It converts login backups for Crows online accounts. Character progress lives on the game server. Offline character saves, old official-server saves and merging two accounts need the relevant tools or official website features.",
    formatSummary: "About the Nightfall PC format",
    formatText: "Convert Android or iOS account JSON to and from native Nightfall backup ZIPs. Mobile-to-PC conversion creates two matching local profiles using the original script rules; existing PC backups retain their profiles. username, token and udid stay unchanged. Login compatibility depends on launcher and server versions.",
    footerName: "Porphyrin's Toolbox \xB7 SMC Save Bridge",
    footerCompatibility: "Format reference: Crows accounts / Nightfall 1.8.1 \xB7 2026-11-29",
    communityOpen: "Follow \u535F\u5549\u541B / Join the community",
    promoTitle: "Come play with \u535F\u5549\u541B",
    promoText: "Follow for tutorials, streams and tool updates, and join the \u201C\u535F\u5549\u541B\u7684\u4FEE\u9970\u57FA\u56E2\u201D fan community.",
    bilibili: "Follow \u535F\u5549\u541B on Bilibili",
    channel: "Join the fan channel",
    dontShow: "Do not show this again",
    continueConvert: "Continue conversion",
    close: "Close",
    empty: "No file selected yet",
    reading: "Reading and checking your backup\u2026",
    ready: "Backup checked. Ready to convert.",
    multipleStatus: "Found {count} snapshots. Choose one to convert.",
    snapshotCount: "Found {count} account snapshots",
    selectAccount: "Choose the account you need",
    selectNote: "Select the correct account before converting.",
    savedTime: "Snapshot saved: {time}",
    knownCredentials: "Complete account credentials recognized. The token is not displayed.",
    identityLabel: "Identity fingerprint",
    kindGeneric: "Generic account JSON",
    kindLegacy: "Legacy account JSON",
    kindNightfall: "Nightfall account snapshot",
    kindZip: "Account JSON inside ZIP",
    demoKind: "Demo data \xB7 use your own backup",
    demoStatus: "This is demo data. Load your own backup to move your account.",
    oneFile: "Choose one account backup at a time.",
    fileTooLarge: "This file exceeds 8 MB. Choose an account backup, not the game installer.",
    readFailed: "Could not read this backup. Choose the original file again.",
    convertFailed: "The output could not be validated. Reload the original backup and try again.",
    converting: "Converting on your device\u2026",
    convertedStatus: "Conversion complete. Use the save link if the download did not start.",
    saveFile: "Save {filename}",
    resultNote: "The identity fingerprint is unchanged. Follow the {platform} guide below to import.",
    jsonTooLarge: "JSON exceeds 64 KB. Choose a single account backup.",
    invalidJson: "Invalid JSON or duplicate fields. Export a fresh account backup.",
    invalidLogin: "A complete username, 64-character hexadecimal token and udid are required. A player number or Steam ID alone cannot be converted.",
    credentialConflict: "The token and legacy password do not match. No output was created.",
    invalidZip: "The ZIP is damaged or unsupported. Export an account backup ZIP rather than choosing game resources.",
    unsupportedZip: "This browser cannot decompress the ZIP. Unzip it on your device and choose login.json instead.",
    invalidNightfall: "The Nightfall snapshot is incomplete or failed validation. Export it again from the launcher.",
    largeBackup: "The backup is too large or has too many snapshots. Export the account you need separately.",
    guideLinkAndroid: "Android setup and account guide",
    guideLinkIOS: "iOS setup page",
    guideLinkPC: "PC account backup and restore guide"
  },
  ja: {
    title: "SMC \u30BB\u30FC\u30D6\u4E2D\u7D99\u6240 \xB7 \u535F\u5549\u541B\u306E\u30C4\u30FC\u30EB\u7BB1",
    description: "SMC Crows \u306E PC\u30FBAndroid\u30FBiOS \u30A2\u30AB\u30A6\u30F3\u30C8\u30D0\u30C3\u30AF\u30A2\u30C3\u30D7\u3092\u30D6\u30E9\u30A6\u30B6\u30FC\u5185\u3067\u5909\u63DB\u3002",
    brand: "\u535F\u5549\u541B",
    brandSub: "\u30C4\u30FC\u30EB\u7BB1 / SMC",
    navGuides: "\u30A4\u30F3\u30DD\u30FC\u30C8\u624B\u9806",
    navPrivacy: "\u30D7\u30E9\u30A4\u30D0\u30B7\u30FC",
    language: "\u8A00\u8A9E",
    hero1: "\u30C7\u30D0\u30A4\u30B9\u3092\u5909\u3048\u3066\u3082\u3001",
    hero2: "\u30E1\u30AB\u306E\u65C5\u306F",
    hero3: "\u7D9A\u304F\u3002",
    heroText: "PC\u30FBAndroid\u30FBiOS \u306E\u9593\u3067 SMC Crows \u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u3092\u6301\u3061\u904B\u3079\u307E\u3059\u3002\u30D0\u30C3\u30AF\u30A2\u30C3\u30D7\u3092\u9078\u3073\u3001\u5F62\u5F0F\u3092\u5909\u63DB\u3057\u3066\u30B2\u30FC\u30E0\u306B\u623B\u3057\u307E\u3057\u3087\u3046\u3002",
    localBadge: "\u30D6\u30E9\u30A6\u30B6\u30FC\u5185\u3067\u51E6\u7406\u3002\u30A2\u30AB\u30A6\u30F3\u30C8\u306E\u30A2\u30C3\u30D7\u30ED\u30FC\u30C9\u306A\u3057",
    sourceTitle: "\u30D0\u30C3\u30AF\u30A2\u30C3\u30D7\u3092\u9078\u629E",
    demo: "\u30C7\u30E2\u3092\u8A66\u3059",
    clear: "\u30AF\u30EA\u30A2",
    localNotice: "\u8AAD\u307F\u8FBC\u307F\u3068\u5909\u63DB\u306F\u7AEF\u672B\u5185\u3067\u884C\u3044\u307E\u3059\u3002\u30D5\u30A1\u30A4\u30EB\u3084\u30A2\u30AB\u30A6\u30F3\u30C8\u8A8D\u8A3C\u60C5\u5831\u306F\u30A2\u30C3\u30D7\u30ED\u30FC\u30C9\u3057\u307E\u305B\u3093\u3002",
    viewStatement: "\u8A73\u3057\u304F\u898B\u308B",
    chooseDrop: "\u30D5\u30A1\u30A4\u30EB\u3092\u9078\u629E\u3001\u307E\u305F\u306F\u3053\u3053\u306B\u30C9\u30ED\u30C3\u30D7",
    acceptedFiles: "\u30A2\u30AB\u30A6\u30F3\u30C8 JSON / Nightfall \u30D0\u30C3\u30AF\u30A2\u30C3\u30D7 ZIP \xB7 \u6700\u5927 8 MB",
    chooseFile: "\u30D0\u30C3\u30AF\u30A2\u30C3\u30D7\u3092\u9078\u629E",
    pasteSummary: "JSON \u3092\u8CBC\u308A\u4ED8\u3051\u308B",
    jsonLabel: "\u30A2\u30AB\u30A6\u30F3\u30C8 JSON",
    jsonPlaceholder: "\u30A2\u30AB\u30A6\u30F3\u30C8\u30D0\u30C3\u30AF\u30A2\u30C3\u30D7\u306E JSON \u3092\u8CBC\u308A\u4ED8\u3051\u3066\u304F\u3060\u3055\u3044",
    readContent: "JSON \u3092\u8AAD\u307F\u8FBC\u3080",
    chooseSnapshot: "\u5909\u63DB\u3059\u308B\u30B9\u30CA\u30C3\u30D7\u30B7\u30E7\u30C3\u30C8\u3092\u9078\u629E",
    targetTitle: "\u3069\u306E\u30C7\u30D0\u30A4\u30B9\u3067\u4F7F\u3044\u307E\u3059\u304B\uFF1F",
    sameAccount: "\u540C\u3058\u30A2\u30AB\u30A6\u30F3\u30C8",
    android: "Android",
    ios: "iPhone / iPad",
    pc: "Windows PC",
    outputLabel: "\u51FA\u529B\u30D5\u30A1\u30A4\u30EB",
    keepIdentity: "\u5143\u306E username\u30FBtoken\u30FBudid \u3092\u4FDD\u6301\u3057\u307E\u3059\u3002",
    nativeKeep: "\u5143\u306E PC \u8A2D\u5B9A\u3068\u30A2\u30AB\u30A6\u30F3\u30C8\u8A8D\u8A3C\u60C5\u5831\u3092\u4FDD\u6301\u3057\u307E\u3059\u3002",
    nativeGenerate: "Nightfall \u306E\u5143\u306E\u898F\u5247\u3067 PC \u306E\u30ED\u30FC\u30AB\u30EB\u8A2D\u5B9A\u3092\u751F\u6210\u3057\u307E\u3059\u3002\u30A2\u30AB\u30A6\u30F3\u30C8\u8A8D\u8A3C\u60C5\u5831\u306F\u5909\u66F4\u3057\u307E\u305B\u3093\u3002",
    nativeOption: "Nightfall \u6A19\u6E96 ZIP\uFF08\u30AA\u30D5\u3067\u6C4E\u7528 JSON \u3092\u51FA\u529B\uFF09",
    convert: "\u7AEF\u672B\u5185\u3067\u5909\u63DB\u3057\u3066\u30C0\u30A6\u30F3\u30ED\u30FC\u30C9",
    downloadLocal: "\u51FA\u529B\u306F\u3053\u306E\u7AEF\u672B\u306E\u30D6\u30E9\u30A6\u30B6\u30FC\u3067\u751F\u6210\u3055\u308C\u307E\u3059\u3002\u30C0\u30A6\u30F3\u30ED\u30FC\u30C9\u5F8C\u3001\u4E0B\u306E\u624B\u9806\u3067\u30A4\u30F3\u30DD\u30FC\u30C8\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
    privacyHeading: "\u30A2\u30AB\u30A6\u30F3\u30C8\u306F\u3042\u306A\u305F\u306E\u624B\u5143\u306B\u3002",
    privacyLead: "\u30B2\u30FC\u30E0\u306E\u8A8D\u8A3C\u60C5\u5831\u3084\u30BB\u30FC\u30D6\u5185\u5BB9\u3092\u53CE\u96C6\u30FB\u30A2\u30C3\u30D7\u30ED\u30FC\u30C9\u3057\u305F\u308A\u3001\u30B5\u30FC\u30D0\u30FC\u306B\u4FDD\u5B58\u3057\u305F\u308A\u3057\u307E\u305B\u3093\u3002",
    privacyTitle: "\u30D7\u30E9\u30A4\u30D0\u30B7\u30FC\u306B\u3064\u3044\u3066",
    privacyData: "\u9078\u629E\u3057\u305F\u30D5\u30A1\u30A4\u30EB\u3001\u8CBC\u308A\u4ED8\u3051\u305F JSON\u3001\u8A8D\u8A3C\u60C5\u5831\uFF08username\u30FBtoken\u30FBudid\u30FB\u65E7\u5F62\u5F0F\u306E password\uFF09\u3001\u8B58\u5225\u7528\u30D5\u30A3\u30F3\u30AC\u30FC\u30D7\u30EA\u30F3\u30C8\u3068\u5909\u63DB\u7D50\u679C\u306F\u3001\u3053\u306E\u7AEF\u672B\u306E\u30D6\u30E9\u30A6\u30B6\u30FC\u5185\u3067\u51E6\u7406\u3057\u3001\u30B5\u30FC\u30D0\u30FC\u306B\u306F\u9001\u4FE1\u3057\u307E\u305B\u3093\u3002",
    privacyRetention: "\u30A2\u30AB\u30A6\u30F3\u30C8\u3092\u30A2\u30C3\u30D7\u30ED\u30FC\u30C9\u3059\u308B\u6A5F\u80FD\u306F\u3042\u308A\u307E\u305B\u3093\u3002\u5185\u5BB9\u3092\u30C7\u30FC\u30BF\u30D9\u30FC\u30B9\u3001\u30D6\u30E9\u30A6\u30B6\u30FC\u306E\u6C38\u7D9A\u30B9\u30C8\u30EC\u30FC\u30B8\u3001\u30A2\u30AF\u30BB\u30B9\u89E3\u6790\u3001\u30A8\u30E9\u30FC\u30ED\u30B0\u306B\u4FDD\u5B58\u3057\u307E\u305B\u3093\u3002\u300C\u30AF\u30EA\u30A2\u300D\u307E\u305F\u306F\u30DA\u30FC\u30B8\u3092\u96E2\u308C\u308B\u3068\u8868\u793A\u5185\u5BB9\u3068\u53C2\u7167\u3092\u524A\u9664\u3057\u3001\u30C0\u30A6\u30F3\u30ED\u30FC\u30C9\u30EA\u30F3\u30AF\u3092\u7121\u52B9\u306B\u3057\u307E\u3059\u3002\u4FDD\u5B58\u6E08\u307F\u30D5\u30A1\u30A4\u30EB\u306F\u3054\u81EA\u8EAB\u3067\u7BA1\u7406\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
    privacyPreference: "\u300C\u6B21\u56DE\u304B\u3089\u8868\u793A\u3057\u306A\u3044\u300D\u306F\u3001\u3053\u306E\u7AEF\u672B\u306B\u30B3\u30DF\u30E5\u30CB\u30C6\u30A3\u6848\u5185\u306E\u8A2D\u5B9A\u3060\u3051\u3092\u4FDD\u5B58\u3057\u307E\u3059\u3002\u30A2\u30AB\u30A6\u30F3\u30C8\u5185\u5BB9\u306F\u4FDD\u5B58\u3057\u307E\u305B\u3093\u3002",
    networkSummary: "\u901A\u4FE1\u306E\u7BC4\u56F2\u3068\u78BA\u8A8D\u65B9\u6CD5",
    networkText: "\u516C\u958B\u30A6\u30A7\u30D6\u7248\u306F\u767B\u9332\u30FB\u30ED\u30B0\u30A4\u30F3\u4E0D\u8981\u3067\u3059\u3002\u30DA\u30FC\u30B8\u8868\u793A\u306B\u306F\u901A\u5E38\u306E\u8AAD\u307F\u8FBC\u307F\u3084\u30DB\u30B9\u30C6\u30A3\u30F3\u30B0\u306E\u30A2\u30AF\u30BB\u30B9\u8A18\u9332\u304C\u767A\u751F\u3057\u307E\u3059\u304C\u3001\u5909\u63DB\u306F\u7AEF\u672B\u5185\u3067\u884C\u3044\u307E\u3059\u3002\u624B\u9806\u30FBBilibili\u30FB\u30B3\u30DF\u30E5\u30CB\u30C6\u30A3\u306E\u30EA\u30F3\u30AF\u306F\u5916\u90E8\u30B5\u30A4\u30C8\u3092\u958B\u304D\u307E\u3059\u3002",
    verifyText: "\u30DA\u30FC\u30B8\u306E\u8AAD\u307F\u8FBC\u307F\u5F8C\u306B\u901A\u4FE1\u3092\u5207\u3063\u3066\u5909\u63DB\u3059\u308B\u304B\u3001\u30AA\u30D5\u30E9\u30A4\u30F3\u7248\u3092\u3054\u5229\u7528\u304F\u3060\u3055\u3044\u3002\u30AA\u30D5\u30E9\u30A4\u30F3\u30D5\u30A1\u30A4\u30EB\u306B\u306F\u5909\u63DB\u30B3\u30FC\u30C9\u3068\u30B9\u30BF\u30A4\u30EB\u304C\u3059\u3079\u3066\u542B\u307E\u308C\u3001\u5909\u63DB\u7528\u90E8\u54C1\u3092\u30B5\u30FC\u30D0\u30FC\u304B\u3089\u53D6\u5F97\u3059\u308B\u5FC5\u8981\u306F\u3042\u308A\u307E\u305B\u3093\u3002",
    offlineDownload: "\u30AA\u30D5\u30E9\u30A4\u30F3\u7248\u3092\u30C0\u30A6\u30F3\u30ED\u30FC\u30C9",
    offlineNote: "\u4FDD\u5B58\u5F8C\u306B\u30D6\u30E9\u30A6\u30B6\u30FC\u3067\u958B\u304F\u3068\u3001\u901A\u4FE1\u306A\u3057\u3067\u5909\u63DB\u3067\u304D\u307E\u3059\u3002",
    offlineReady: "\u30AA\u30D5\u30E9\u30A4\u30F3\u7248 \xB7 \u5909\u63DB\u30B3\u30FC\u30C9\u3092\u3059\u3079\u3066\u540C\u68B1",
    offlineLocalNote: "\u30D5\u30A1\u30A4\u30EB\u306F\u7AEF\u672B\u5185\u3067\u51E6\u7406\u3057\u3001\u5909\u63DB\u306B\u901A\u4FE1\u306F\u4E0D\u8981\u3067\u3059\u3002",
    nextEyebrow: "\u6B21\u306E\u30B9\u30C6\u30C3\u30D7",
    guideTitle: "\u30C0\u30A6\u30F3\u30ED\u30FC\u30C9\u5F8C\u306E\u30A4\u30F3\u30DD\u30FC\u30C8\u624B\u9806",
    step: "\u624B\u9806 {count}",
    steamHeading: "Steam \u30ED\u30B0\u30A4\u30F3\u3092\u4F7F\u3063\u3066\u3044\u307E\u3059\u304B\uFF1F",
    steamText: "Steam \u306E\u8A8D\u8A3C\u60C5\u5831\u3092\u30E2\u30D0\u30A4\u30EB\u7528\u30D5\u30A1\u30A4\u30EB\u306B\u306F\u5909\u63DB\u3067\u304D\u307E\u305B\u3093\u3002Android \u307E\u305F\u306F iOS \u3067\u30ED\u30B0\u30A4\u30F3\u53EF\u80FD\u306A Crows \u30A2\u30AB\u30A6\u30F3\u30C8\u3092\u4F5C\u308A\u3001\u516C\u5F0F\u30B5\u30A4\u30C8\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u7D71\u5408\u6A5F\u80FD\u3067\u9032\u884C\u72B6\u6CC1\u3092\u79FB\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
    steamLink: "\u516C\u5F0F\u30A2\u30AB\u30A6\u30F3\u30C8\u30DA\u30FC\u30B8\u3092\u958B\u304F",
    aboutHeading: "\u4F55\u3092\u5909\u63DB\u3059\u308B\u30C4\u30FC\u30EB\u3067\u3059\u304B\uFF1F",
    aboutText: "Crows \u30AA\u30F3\u30E9\u30A4\u30F3\u30A2\u30AB\u30A6\u30F3\u30C8\u306E\u30ED\u30B0\u30A4\u30F3\u30D0\u30C3\u30AF\u30A2\u30C3\u30D7\u3092\u5909\u63DB\u3057\u307E\u3059\u3002\u30AD\u30E3\u30E9\u30AF\u30BF\u30FC\u306E\u9032\u884C\u72B6\u6CC1\u306F\u30B2\u30FC\u30E0\u30B5\u30FC\u30D0\u30FC\u306B\u4FDD\u5B58\u3055\u308C\u3066\u3044\u307E\u3059\u3002\u30AA\u30D5\u30E9\u30A4\u30F3\u7248\u306E\u30AD\u30E3\u30E9\u30AF\u30BF\u30FC\u3001\u65E7\u516C\u5F0F\u30B5\u30FC\u30D0\u30FC\u306E\u30BB\u30FC\u30D6\u30012 \u30A2\u30AB\u30A6\u30F3\u30C8\u306E\u7D71\u5408\u306B\u306F\u5BFE\u5FDC\u3059\u308B\u30C4\u30FC\u30EB\u3084\u516C\u5F0F\u6A5F\u80FD\u304C\u5FC5\u8981\u3067\u3059\u3002",
    formatSummary: "PC Nightfall \u5F62\u5F0F\u306B\u3064\u3044\u3066",
    formatText: "Android\u30FBiOS \u306E\u30A2\u30AB\u30A6\u30F3\u30C8 JSON \u3068 Nightfall \u6A19\u6E96\u30D0\u30C3\u30AF\u30A2\u30C3\u30D7 ZIP \u3092\u76F8\u4E92\u5909\u63DB\u3067\u304D\u307E\u3059\u3002\u30E2\u30D0\u30A4\u30EB\u304B\u3089 PC \u3078\u306E\u5909\u63DB\u3067\u306F\u5143\u306E\u30B9\u30AF\u30EA\u30D7\u30C8\u306E\u898F\u5247\u3067\u540C\u3058\u30ED\u30FC\u30AB\u30EB\u8A2D\u5B9A\u3092 2 \u3064\u751F\u6210\u3057\u3001\u65E2\u5B58\u306E PC \u30D0\u30C3\u30AF\u30A2\u30C3\u30D7\u306F\u5143\u306E\u8A2D\u5B9A\u3092\u4FDD\u6301\u3057\u307E\u3059\u3002username\u30FBtoken\u30FBudid \u306F\u5909\u308F\u308A\u307E\u305B\u3093\u3002\u30ED\u30B0\u30A4\u30F3\u4E92\u63DB\u6027\u306F\u30E9\u30F3\u30C1\u30E3\u30FC\u3068\u30B5\u30FC\u30D0\u30FC\u306E\u30D0\u30FC\u30B8\u30E7\u30F3\u306B\u4F9D\u5B58\u3057\u307E\u3059\u3002",
    footerName: "\u535F\u5549\u541B\u306E\u30C4\u30FC\u30EB\u7BB1 \xB7 SMC \u30BB\u30FC\u30D6\u4E2D\u7D99\u6240",
    footerCompatibility: "\u5F62\u5F0F\u53C2\u7167\uFF1ACrows \u30A2\u30AB\u30A6\u30F3\u30C8 / Nightfall 1.8.1 \xB7 2026-11-29",
    communityOpen: "\u535F\u5549\u541B\u3092\u30D5\u30A9\u30ED\u30FC / \u30B3\u30DF\u30E5\u30CB\u30C6\u30A3",
    promoTitle: "\u535F\u5549\u541B\u3068\u4E00\u7DD2\u306B\u904A\u307C\u3046",
    promoText: "\u624B\u9806\u30FB\u914D\u4FE1\u30FB\u30C4\u30FC\u30EB\u66F4\u65B0\u3092\u30C1\u30A7\u30C3\u30AF\u3002\u300C\u535F\u5549\u541B\u7684\u4FEE\u9970\u57FA\u56E2\u300D\u30D5\u30A1\u30F3\u30B3\u30DF\u30E5\u30CB\u30C6\u30A3\u306B\u3082\u305C\u3072\u3054\u53C2\u52A0\u304F\u3060\u3055\u3044\u3002",
    bilibili: "Bilibili \u3067\u535F\u5549\u541B\u3092\u30D5\u30A9\u30ED\u30FC",
    channel: "\u30D5\u30A1\u30F3\u30C1\u30E3\u30F3\u30CD\u30EB\u306B\u53C2\u52A0",
    dontShow: "\u6B21\u56DE\u304B\u3089\u8868\u793A\u3057\u306A\u3044",
    continueConvert: "\u5909\u63DB\u3092\u7D9A\u3051\u308B",
    close: "\u9589\u3058\u308B",
    empty: "\u30D5\u30A1\u30A4\u30EB\u306F\u307E\u3060\u9078\u629E\u3055\u308C\u3066\u3044\u307E\u305B\u3093",
    reading: "\u30D0\u30C3\u30AF\u30A2\u30C3\u30D7\u3092\u8AAD\u307F\u8FBC\u307F\u30FB\u691C\u8A3C\u4E2D\u2026",
    ready: "\u30D0\u30C3\u30AF\u30A2\u30C3\u30D7\u3092\u78BA\u8A8D\u3057\u307E\u3057\u305F\u3002\u5909\u63DB\u3067\u304D\u307E\u3059\u3002",
    multipleStatus: "{count} \u500B\u306E\u30B9\u30CA\u30C3\u30D7\u30B7\u30E7\u30C3\u30C8\u304C\u898B\u3064\u304B\u308A\u307E\u3057\u305F\u3002\u9078\u629E\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
    snapshotCount: "{count} \u500B\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u30B9\u30CA\u30C3\u30D7\u30B7\u30E7\u30C3\u30C8",
    selectAccount: "\u4F7F\u7528\u3059\u308B\u30A2\u30AB\u30A6\u30F3\u30C8\u3092\u9078\u629E",
    selectNote: "\u5909\u63DB\u524D\u306B\u6B63\u3057\u3044\u30A2\u30AB\u30A6\u30F3\u30C8\u3092\u9078\u629E\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
    savedTime: "\u4FDD\u5B58\u65E5\u6642\uFF1A{time}",
    knownCredentials: "\u5B8C\u5168\u306A\u8A8D\u8A3C\u60C5\u5831\u3092\u78BA\u8A8D\u3057\u307E\u3057\u305F\u3002token \u306F\u8868\u793A\u3057\u307E\u305B\u3093\u3002",
    identityLabel: "\u8B58\u5225\u7528\u30D5\u30A3\u30F3\u30AC\u30FC\u30D7\u30EA\u30F3\u30C8",
    kindGeneric: "\u6C4E\u7528\u30A2\u30AB\u30A6\u30F3\u30C8 JSON",
    kindLegacy: "\u65E7\u5F62\u5F0F\u30A2\u30AB\u30A6\u30F3\u30C8 JSON",
    kindNightfall: "Nightfall \u30B9\u30CA\u30C3\u30D7\u30B7\u30E7\u30C3\u30C8",
    kindZip: "ZIP \u5185\u306E\u30A2\u30AB\u30A6\u30F3\u30C8 JSON",
    demoKind: "\u30C7\u30E2\u30C7\u30FC\u30BF \xB7 \u81EA\u5206\u306E\u30D0\u30C3\u30AF\u30A2\u30C3\u30D7\u306B\u5909\u66F4\u3057\u3066\u304F\u3060\u3055\u3044",
    demoStatus: "\u3053\u308C\u306F\u30C7\u30E2\u30C7\u30FC\u30BF\u3067\u3059\u3002\u30A2\u30AB\u30A6\u30F3\u30C8\u3092\u79FB\u3059\u306B\u306F\u81EA\u5206\u306E\u30D0\u30C3\u30AF\u30A2\u30C3\u30D7\u3092\u8AAD\u307F\u8FBC\u3093\u3067\u304F\u3060\u3055\u3044\u3002",
    oneFile: "\u4E00\u5EA6\u306B 1 \u3064\u306E\u30D0\u30C3\u30AF\u30A2\u30C3\u30D7\u3092\u9078\u629E\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
    fileTooLarge: "8 MB \u3092\u8D85\u3048\u3066\u3044\u307E\u3059\u3002\u30B2\u30FC\u30E0\u306E\u30A4\u30F3\u30B9\u30C8\u30FC\u30E9\u30FC\u3067\u306F\u306A\u304F\u30A2\u30AB\u30A6\u30F3\u30C8\u30D0\u30C3\u30AF\u30A2\u30C3\u30D7\u3092\u9078\u629E\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
    readFailed: "\u8AAD\u307F\u8FBC\u3081\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u5143\u306E\u30D0\u30C3\u30AF\u30A2\u30C3\u30D7\u3092\u9078\u3073\u76F4\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
    convertFailed: "\u5909\u63DB\u7D50\u679C\u3092\u691C\u8A3C\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u5143\u306E\u30D0\u30C3\u30AF\u30A2\u30C3\u30D7\u3092\u8AAD\u307F\u8FBC\u307F\u76F4\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
    converting: "\u7AEF\u672B\u5185\u3067\u5909\u63DB\u4E2D\u2026",
    convertedStatus: "\u5909\u63DB\u304C\u5B8C\u4E86\u3057\u307E\u3057\u305F\u3002\u81EA\u52D5\u30C0\u30A6\u30F3\u30ED\u30FC\u30C9\u3055\u308C\u306A\u3044\u5834\u5408\u306F\u4FDD\u5B58\u30EA\u30F3\u30AF\u3092\u4F7F\u3063\u3066\u304F\u3060\u3055\u3044\u3002",
    saveFile: "{filename} \u3092\u4FDD\u5B58",
    resultNote: "\u8B58\u5225\u7528\u30D5\u30A3\u30F3\u30AC\u30FC\u30D7\u30EA\u30F3\u30C8\u306F\u5909\u308F\u3063\u3066\u3044\u307E\u305B\u3093\u3002\u4E0B\u306E {platform} \u624B\u9806\u3067\u30A4\u30F3\u30DD\u30FC\u30C8\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
    jsonTooLarge: "JSON \u304C 64 KB \u3092\u8D85\u3048\u3066\u3044\u307E\u3059\u3002\u5358\u4E00\u30A2\u30AB\u30A6\u30F3\u30C8\u306E\u30D0\u30C3\u30AF\u30A2\u30C3\u30D7\u3092\u9078\u3093\u3067\u304F\u3060\u3055\u3044\u3002",
    invalidJson: "JSON \u306E\u5F62\u5F0F\u304C\u7121\u52B9\u3001\u307E\u305F\u306F\u9805\u76EE\u304C\u91CD\u8907\u3057\u3066\u3044\u307E\u3059\u3002\u30D0\u30C3\u30AF\u30A2\u30C3\u30D7\u3092\u518D\u5EA6\u30A8\u30AF\u30B9\u30DD\u30FC\u30C8\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
    invalidLogin: "username\u300164 \u6841\u306E 16 \u9032 token\u3001udid \u304C\u5FC5\u8981\u3067\u3059\u3002\u30D7\u30EC\u30A4\u30E4\u30FC\u756A\u53F7\u3084 Steam ID \u3060\u3051\u3067\u306F\u5909\u63DB\u3067\u304D\u307E\u305B\u3093\u3002",
    credentialConflict: "token \u3068\u65E7\u5F62\u5F0F password \u304C\u4E00\u81F4\u3057\u306A\u3044\u305F\u3081\u3001\u51FA\u529B\u3092\u751F\u6210\u3057\u307E\u305B\u3093\u3067\u3057\u305F\u3002",
    invalidZip: "ZIP \u304C\u7834\u640D\u3057\u3066\u3044\u308B\u304B\u672A\u5BFE\u5FDC\u5F62\u5F0F\u3067\u3059\u3002\u30B2\u30FC\u30E0\u30EA\u30BD\u30FC\u30B9\u3067\u306F\u306A\u304F\u30A2\u30AB\u30A6\u30F3\u30C8\u306E\u30D0\u30C3\u30AF\u30A2\u30C3\u30D7 ZIP \u3092\u9078\u3093\u3067\u304F\u3060\u3055\u3044\u3002",
    unsupportedZip: "\u3053\u306E\u30D6\u30E9\u30A6\u30B6\u30FC\u3067\u306F ZIP \u3092\u5C55\u958B\u3067\u304D\u307E\u305B\u3093\u3002\u7AEF\u672B\u3067\u5C55\u958B\u3057\u3066 login.json \u3092\u9078\u629E\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
    invalidNightfall: "Nightfall \u30B9\u30CA\u30C3\u30D7\u30B7\u30E7\u30C3\u30C8\u304C\u4E0D\u5B8C\u5168\u3001\u307E\u305F\u306F\u691C\u8A3C\u306B\u5931\u6557\u3057\u307E\u3057\u305F\u3002\u30E9\u30F3\u30C1\u30E3\u30FC\u304B\u3089\u518D\u5EA6\u30A8\u30AF\u30B9\u30DD\u30FC\u30C8\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
    largeBackup: "\u30D0\u30C3\u30AF\u30A2\u30C3\u30D7\u304C\u5927\u304D\u3059\u304E\u308B\u304B\u30B9\u30CA\u30C3\u30D7\u30B7\u30E7\u30C3\u30C8\u304C\u591A\u3059\u304E\u307E\u3059\u3002\u5FC5\u8981\u306A\u30A2\u30AB\u30A6\u30F3\u30C8\u3092\u500B\u5225\u306B\u30A8\u30AF\u30B9\u30DD\u30FC\u30C8\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
    guideLinkAndroid: "Android \u306E\u30A4\u30F3\u30B9\u30C8\u30FC\u30EB\u30FB\u30A2\u30AB\u30A6\u30F3\u30C8\u624B\u9806",
    guideLinkIOS: "iOS \u30A4\u30F3\u30B9\u30C8\u30FC\u30EB\u30DA\u30FC\u30B8",
    guideLinkPC: "PC \u306E\u30D0\u30C3\u30AF\u30A2\u30C3\u30D7\u30FB\u5FA9\u5143\u624B\u9806"
  },
  ko: {
    title: "SMC \uC138\uC774\uBE0C \uBE0C\uB9AC\uC9C0 \xB7 \u535F\u5549\u541B \uB3C4\uAD6C\uD568",
    description: "\uBE0C\uB77C\uC6B0\uC800\uC5D0\uC11C SMC Crows\uC758 PC, Android, iOS \uACC4\uC815 \uBC31\uC5C5\uC744 \uB85C\uCEEC\uB85C \uBCC0\uD658\uD569\uB2C8\uB2E4.",
    brand: "\u535F\u5549\u541B",
    brandSub: "\uB3C4\uAD6C\uD568 / SMC",
    navGuides: "\uAC00\uC838\uC624\uAE30 \uC548\uB0B4",
    navPrivacy: "\uAC1C\uC778\uC815\uBCF4 \uC548\uB0B4",
    language: "\uC5B8\uC5B4",
    hero1: "\uAE30\uAE30\uB97C \uBC14\uAFD4\uB3C4,",
    hero2: "\uBA54\uCE74\uC640\uC758 \uC5EC\uC815\uC740",
    hero3: "\uACC4\uC18D\uB429\uB2C8\uB2E4.",
    heroText: "PC, Android, iOS \uC0AC\uC774\uC5D0\uC11C SMC Crows \uACC4\uC815\uC744 \uC62E\uACA8 \uBCF4\uC138\uC694. \uBC31\uC5C5\uC744 \uC120\uD0DD\uD558\uACE0 \uD615\uC2DD\uC744 \uBCC0\uD658\uD55C \uB4A4 \uAC8C\uC784\uC73C\uB85C \uAC00\uC838\uC624\uBA74 \uB429\uB2C8\uB2E4.",
    localBadge: "\uBE0C\uB77C\uC6B0\uC800 \uC548\uC5D0\uC11C \uCC98\uB9AC\uD558\uBA70 \uACC4\uC815\uC744 \uC5C5\uB85C\uB4DC\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4",
    sourceTitle: "\uBC31\uC5C5 \uC120\uD0DD",
    demo: "\uC608\uC81C \uC0AC\uC6A9",
    clear: "\uBE44\uC6B0\uAE30",
    localNotice: "\uD30C\uC77C \uC77D\uAE30\uC640 \uBCC0\uD658\uC740 \uC774 \uAE30\uAE30\uC5D0\uC11C \uC774\uB8E8\uC5B4\uC9D1\uB2C8\uB2E4. \uD30C\uC77C\uACFC \uACC4\uC815 \uC778\uC99D \uC815\uBCF4\uB97C \uC11C\uBC84\uC5D0 \uC5C5\uB85C\uB4DC\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.",
    viewStatement: "\uC548\uB0B4 \uBCF4\uAE30",
    chooseDrop: "\uD30C\uC77C\uC744 \uC120\uD0DD\uD558\uAC70\uB098 \uC5EC\uAE30\uC5D0 \uB193\uC73C\uC138\uC694",
    acceptedFiles: "\uACC4\uC815 JSON / Nightfall \uBC31\uC5C5 ZIP \xB7 \uCD5C\uB300 8 MB",
    chooseFile: "\uBC31\uC5C5 \uD30C\uC77C \uC120\uD0DD",
    pasteSummary: "JSON \uB0B4\uC6A9 \uBD99\uC5EC\uB123\uAE30",
    jsonLabel: "\uACC4\uC815 JSON",
    jsonPlaceholder: "\uACC4\uC815 \uBC31\uC5C5 JSON\uC744 \uC5EC\uAE30\uC5D0 \uBD99\uC5EC \uB123\uC73C\uC138\uC694",
    readContent: "JSON \uC77D\uAE30",
    chooseSnapshot: "\uBCC0\uD658\uD560 \uC2A4\uB0C5\uC0F7 \uC120\uD0DD",
    targetTitle: "\uC5B4\uB290 \uAE30\uAE30\uC5D0\uC11C \uC0AC\uC6A9\uD560\uAE4C\uC694?",
    sameAccount: "\uAC19\uC740 \uACC4\uC815",
    android: "Android",
    ios: "iPhone / iPad",
    pc: "Windows PC",
    outputLabel: "\uCD9C\uB825 \uD30C\uC77C",
    keepIdentity: "\uC6D0\uB798 username, token, udid\uB97C \uC720\uC9C0\uD569\uB2C8\uB2E4.",
    nativeKeep: "\uAE30\uC874 PC \uC124\uC815\uACFC \uACC4\uC815 \uC778\uC99D \uC815\uBCF4\uB97C \uC720\uC9C0\uD569\uB2C8\uB2E4.",
    nativeGenerate: "Nightfall\uC758 \uC6D0\uB798 \uADDC\uCE59\uC73C\uB85C PC \uB85C\uCEEC \uC124\uC815\uC744 \uB9CC\uB4ED\uB2C8\uB2E4. \uACC4\uC815 \uC778\uC99D \uC815\uBCF4\uB294 \uBC14\uB00C\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.",
    nativeOption: "Nightfall \uAE30\uBCF8 ZIP (\uD574\uC81C\uD558\uBA74 \uC77C\uBC18 JSON \uB0B4\uBCF4\uB0B4\uAE30)",
    convert: "\uB85C\uCEEC \uBCC0\uD658 \uBC0F \uB2E4\uC6B4\uB85C\uB4DC",
    downloadLocal: "\uC774 \uAE30\uAE30\uC758 \uBE0C\uB77C\uC6B0\uC800\uC5D0\uC11C \uACB0\uACFC\uB97C \uC0DD\uC131\uD569\uB2C8\uB2E4. \uB2E4\uC6B4\uB85C\uB4DC\uD55C \uB4A4 \uC544\uB798 \uC548\uB0B4\uC5D0 \uB530\uB77C \uAC00\uC838\uC624\uC138\uC694.",
    privacyHeading: "\uACC4\uC815\uC740 \uC5EC\uB7EC\uBD84\uC758 \uAE30\uAE30\uC5D0 \uB0A8\uC2B5\uB2C8\uB2E4.",
    privacyLead: "\uC774 \uB3C4\uAD6C\uB294 \uAC8C\uC784 \uACC4\uC815 \uC778\uC99D \uC815\uBCF4\uC640 \uC138\uC774\uBE0C \uB0B4\uC6A9\uC744 \uC218\uC9D1, \uC5C5\uB85C\uB4DC\uD558\uAC70\uB098 \uC11C\uBC84\uC5D0 \uC800\uC7A5\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.",
    privacyTitle: "\uAC1C\uC778\uC815\uBCF4 \uCC98\uB9AC \uC548\uB0B4",
    privacyData: "\uC120\uD0DD\uD55C \uD30C\uC77C, \uBD99\uC5EC \uB123\uC740 JSON, \uACC4\uC815 \uC778\uC99D \uC815\uBCF4(username, token, udid \uBC0F \uAD6C\uD615 password), \uC2DD\uBCC4 \uC9C0\uBB38\uACFC \uBCC0\uD658 \uACB0\uACFC\uB294 \uD604\uC7AC \uAE30\uAE30\uC758 \uBE0C\uB77C\uC6B0\uC800\uC5D0\uC11C\uB9CC \uCC98\uB9AC\uD558\uBA70 \uC11C\uBC84\uC5D0 \uC804\uC1A1\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.",
    privacyRetention: "\uACC4\uC815 \uC5C5\uB85C\uB4DC \uAE30\uB2A5\uC774 \uC5C6\uC2B5\uB2C8\uB2E4. \uACC4\uC815 \uB0B4\uC6A9\uC744 \uB370\uC774\uD130\uBCA0\uC774\uC2A4, \uBE0C\uB77C\uC6B0\uC800 \uC601\uAD6C \uC800\uC7A5\uC18C, \uD1B5\uACC4 \uB610\uB294 \uC624\uB958 \uB85C\uADF8\uC5D0 \uC800\uC7A5\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4. \uBE44\uC6B0\uAE30\uB97C \uB204\uB974\uAC70\uB098 \uD398\uC774\uC9C0\uB97C \uB5A0\uB098\uBA74 \uD45C\uC2DC \uB0B4\uC6A9\uACFC \uBA54\uBAA8\uB9AC \uCC38\uC870\uB97C \uC9C0\uC6B0\uACE0 \uB2E4\uC6B4\uB85C\uB4DC \uB9C1\uD06C\uB97C \uD574\uC81C\uD569\uB2C8\uB2E4. \uC774\uBBF8 \uC800\uC7A5\uD55C \uD30C\uC77C\uC740 \uC9C1\uC811 \uAD00\uB9AC\uD574 \uC8FC\uC138\uC694.",
    privacyPreference: "\u201C\uB2E4\uC2DC \uD45C\uC2DC\uD558\uC9C0 \uC54A\uAE30\u201D\uB294 \uC774 \uAE30\uAE30\uC5D0 \uCEE4\uBBA4\uB2C8\uD2F0 \uC548\uB0B4 \uC124\uC815 \uD558\uB098\uB9CC \uC800\uC7A5\uD558\uBA70 \uACC4\uC815 \uB0B4\uC6A9\uC740 \uC800\uC7A5\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.",
    networkSummary: "\uB124\uD2B8\uC6CC\uD06C \uC0AC\uC6A9 \uBC94\uC704\uC640 \uD655\uC778 \uBC29\uBC95",
    networkText: "\uACF5\uAC1C \uC6F9 \uBC84\uC804\uC740 \uAC00\uC785\uC774\uB098 \uB85C\uADF8\uC778\uC774 \uD544\uC694 \uC5C6\uC2B5\uB2C8\uB2E4. \uD398\uC774\uC9C0\uB97C \uC5F4\uBA74 \uC77C\uBC18\uC801\uC778 \uC6F9 \uB85C\uB529 \uBC0F \uD638\uC2A4\uD305 \uC811\uC18D \uAE30\uB85D\uC774 \uBC1C\uC0DD\uD558\uC9C0\uB9CC \uACC4\uC815 \uBCC0\uD658\uC740 \uB85C\uCEEC\uC5D0\uC11C \uC774\uB8E8\uC5B4\uC9D1\uB2C8\uB2E4. \uC548\uB0B4, Bilibili, \uCC44\uB110 \uB9C1\uD06C\uB294 \uD574\uB2F9 \uC678\uBD80 \uC6F9\uC0AC\uC774\uD2B8\uB97C \uC5FD\uB2C8\uB2E4.",
    verifyText: "\uD398\uC774\uC9C0 \uB85C\uB529 \uD6C4 \uB124\uD2B8\uC6CC\uD06C\uB97C \uB04A\uACE0 \uBCC0\uD658\uD558\uAC70\uB098 \uC624\uD504\uB77C\uC778 \uBC84\uC804\uC744 \uB2E4\uC6B4\uB85C\uB4DC\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uC624\uD504\uB77C\uC778 \uD30C\uC77C\uC5D0\uB294 \uBAA8\uB4E0 \uBCC0\uD658 \uCF54\uB4DC\uC640 \uC2A4\uD0C0\uC77C\uC774 \uD3EC\uD568\uB418\uC5B4 \uC11C\uBC84\uC5D0\uC11C \uBCC0\uD658 \uAD6C\uC131 \uC694\uC18C\uB97C \uBD88\uB7EC\uC62C \uD544\uC694\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4.",
    offlineDownload: "\uC624\uD504\uB77C\uC778 \uBC84\uC804 \uB2E4\uC6B4\uB85C\uB4DC",
    offlineNote: "\uC800\uC7A5\uD55C \uD30C\uC77C\uC744 \uBE0C\uB77C\uC6B0\uC800\uB85C \uC5F4\uBA74 \uC778\uD130\uB137 \uC5C6\uC774 \uBCC0\uD658\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.",
    offlineReady: "\uC624\uD504\uB77C\uC778 \uBC84\uC804 \xB7 \uBAA8\uB4E0 \uBCC0\uD658 \uCF54\uB4DC \uD3EC\uD568",
    offlineLocalNote: "\uD30C\uC77C\uC740 \uAE30\uAE30\uC5D0\uC11C \uCC98\uB9AC\uD558\uBA70 \uBCC0\uD658\uC5D0 \uC778\uD130\uB137\uC774 \uD544\uC694 \uC5C6\uC2B5\uB2C8\uB2E4.",
    nextEyebrow: "\uB2E4\uC74C \uB2E8\uACC4",
    guideTitle: "\uB2E4\uC6B4\uB85C\uB4DC \uD6C4\uC5D0\uB294 \uC774\uB807\uAC8C \uD558\uC138\uC694",
    step: "\uB2E8\uACC4 {count}",
    steamHeading: "Steam\uC73C\uB85C \uB85C\uADF8\uC778\uD558\uB098\uC694?",
    steamText: "Steam \uC778\uC99D \uC815\uBCF4\uB294 \uBAA8\uBC14\uC77C \uACC4\uC815 \uD30C\uC77C\uB85C \uBCC0\uD658\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4. Android \uB610\uB294 iOS\uC5D0\uC11C \uB85C\uADF8\uC778 \uAC00\uB2A5\uD55C Crows \uACC4\uC815\uC744 \uB9CC\uB4E0 \uB4A4 \uACF5\uC2DD \uC0AC\uC774\uD2B8\uC758 \uACC4\uC815 \uBCD1\uD569 \uAE30\uB2A5\uC73C\uB85C \uAC8C\uC784 \uC9C4\uD589 \uC0C1\uD669\uC744 \uC62E\uACA8 \uC8FC\uC138\uC694.",
    steamLink: "\uACF5\uC2DD \uACC4\uC815 \uD398\uC774\uC9C0 \uC5F4\uAE30",
    aboutHeading: "\uBB34\uC5C7\uC744 \uBCC0\uD658\uD558\uB098\uC694?",
    aboutText: "Crows \uC628\uB77C\uC778 \uACC4\uC815\uC758 \uB85C\uADF8\uC778 \uBC31\uC5C5\uC744 \uBCC0\uD658\uD569\uB2C8\uB2E4. \uCE90\uB9AD\uD130 \uC9C4\uD589 \uC0C1\uD669\uC740 \uAC8C\uC784 \uC11C\uBC84\uC5D0 \uC800\uC7A5\uB429\uB2C8\uB2E4. \uC624\uD504\uB77C\uC778 \uCE90\uB9AD\uD130 \uC138\uC774\uBE0C, \uACFC\uAC70 \uACF5\uC2DD \uC11C\uBC84 \uC138\uC774\uBE0C, \uB450 \uACC4\uC815\uC758 \uC9C4\uD589 \uC0C1\uD669 \uBCD1\uD569\uC5D0\uB294 \uD574\uB2F9 \uB3C4\uAD6C\uB098 \uACF5\uC2DD \uC0AC\uC774\uD2B8 \uAE30\uB2A5\uC774 \uD544\uC694\uD569\uB2C8\uB2E4.",
    formatSummary: "PC Nightfall \uD615\uC2DD \uC548\uB0B4",
    formatText: "Android \uBC0F iOS \uACC4\uC815 JSON\uACFC Nightfall \uAE30\uBCF8 \uBC31\uC5C5 ZIP\uC744 \uC591\uBC29\uD5A5\uC73C\uB85C \uBCC0\uD658\uD569\uB2C8\uB2E4. \uBAA8\uBC14\uC77C\uC5D0\uC11C PC\uB85C \uBCC0\uD658\uD560 \uB54C\uB294 \uC6D0\uB798 \uC2A4\uD06C\uB9BD\uD2B8 \uADDC\uCE59\uC73C\uB85C \uB3D9\uC77C\uD55C \uB85C\uCEEC \uC124\uC815 \uB450 \uAC1C\uB97C \uB9CC\uB4E4\uBA70, \uAE30\uC874 PC \uBC31\uC5C5\uC758 \uC124\uC815\uC740 \uC720\uC9C0\uD569\uB2C8\uB2E4. username, token, udid\uB294 \uBC14\uB00C\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4. \uB85C\uADF8\uC778 \uD638\uD658\uC131\uC740 \uB7F0\uCC98\uC640 \uC11C\uBC84 \uBC84\uC804\uC5D0 \uB530\uB77C \uB2EC\uB77C\uC9D1\uB2C8\uB2E4.",
    footerName: "\u535F\u5549\u541B \uB3C4\uAD6C\uD568 \xB7 SMC \uC138\uC774\uBE0C \uBE0C\uB9AC\uC9C0",
    footerCompatibility: "\uD615\uC2DD \uAE30\uC900: Crows \uACC4\uC815 / Nightfall 1.8.1 \xB7 2026-11-29",
    communityOpen: "\u535F\u5549\u541B \uD314\uB85C\uC6B0 / \uCC44\uB110 \uCC38\uC5EC",
    promoTitle: "\u535F\u5549\u541B\uACFC \uD568\uAED8 \uC990\uACA8\uC694",
    promoText: "\uC0C8 \uC548\uB0B4, \uBC29\uC1A1, \uB3C4\uAD6C \uC5C5\uB370\uC774\uD2B8\uB97C \uD655\uC778\uD558\uACE0 \u201C\u535F\u5549\u541B\u7684\u4FEE\u9970\u57FA\u56E2\u201D \uD32C \uCC44\uB110\uC5D0\uB3C4 \uCC38\uC5EC\uD574 \uC8FC\uC138\uC694.",
    bilibili: "Bilibili\uC5D0\uC11C \u535F\u5549\u541B \uD314\uB85C\uC6B0",
    channel: "\uD32C \uCC44\uB110 \uCC38\uC5EC",
    dontShow: "\uC774 \uC548\uB0B4 \uB2E4\uC2DC \uD45C\uC2DC\uD558\uC9C0 \uC54A\uAE30",
    continueConvert: "\uBCC0\uD658 \uACC4\uC18D\uD558\uAE30",
    close: "\uB2EB\uAE30",
    empty: "\uC544\uC9C1 \uD30C\uC77C\uC744 \uC120\uD0DD\uD558\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4",
    reading: "\uBC31\uC5C5\uC744 \uC77D\uACE0 \uD655\uC778\uD558\uB294 \uC911\u2026",
    ready: "\uBC31\uC5C5 \uD655\uC778 \uC644\uB8CC. \uBCC0\uD658\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.",
    multipleStatus: "\uC2A4\uB0C5\uC0F7 {count}\uAC1C\uB97C \uCC3E\uC558\uC2B5\uB2C8\uB2E4. \uBCC0\uD658\uD560 \uD56D\uBAA9\uC744 \uC120\uD0DD\uD558\uC138\uC694.",
    snapshotCount: "\uACC4\uC815 \uC2A4\uB0C5\uC0F7 {count}\uAC1C",
    selectAccount: "\uD544\uC694\uD55C \uACC4\uC815 \uC120\uD0DD",
    selectNote: "\uBCC0\uD658\uD558\uAE30 \uC804\uC5D0 \uC62C\uBC14\uB978 \uACC4\uC815\uC744 \uC120\uD0DD\uD558\uC138\uC694.",
    savedTime: "\uC2A4\uB0C5\uC0F7 \uC800\uC7A5 \uC2DC\uAC01: {time}",
    knownCredentials: "\uC804\uCCB4 \uACC4\uC815 \uC778\uC99D \uC815\uBCF4\uB97C \uD655\uC778\uD588\uC2B5\uB2C8\uB2E4. token\uC740 \uD45C\uC2DC\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.",
    identityLabel: "\uACC4\uC815 \uC2DD\uBCC4 \uC9C0\uBB38",
    kindGeneric: "\uC77C\uBC18 \uACC4\uC815 JSON",
    kindLegacy: "\uAD6C\uD615 \uACC4\uC815 JSON",
    kindNightfall: "Nightfall \uACC4\uC815 \uC2A4\uB0C5\uC0F7",
    kindZip: "ZIP \uC548\uC758 \uACC4\uC815 JSON",
    demoKind: "\uC608\uC81C \uB370\uC774\uD130 \xB7 \uBCF8\uC778 \uBC31\uC5C5\uC744 \uC0AC\uC6A9\uD558\uC138\uC694",
    demoStatus: "\uD604\uC7AC \uC608\uC81C \uB370\uC774\uD130\uC785\uB2C8\uB2E4. \uACC4\uC815\uC744 \uC62E\uAE30\uB824\uBA74 \uBCF8\uC778\uC758 \uBC31\uC5C5\uC744 \uBD88\uB7EC\uC624\uC138\uC694.",
    oneFile: "\uACC4\uC815 \uBC31\uC5C5\uC740 \uD55C \uBC88\uC5D0 \uD558\uB098\uC529 \uC120\uD0DD\uD558\uC138\uC694.",
    fileTooLarge: "\uD30C\uC77C\uC774 8 MB\uB97C \uCD08\uACFC\uD569\uB2C8\uB2E4. \uAC8C\uC784 \uC124\uCE58 \uD30C\uC77C\uC774 \uC544\uB2CC \uACC4\uC815 \uBC31\uC5C5\uC744 \uC120\uD0DD\uD558\uC138\uC694.",
    readFailed: "\uBC31\uC5C5\uC744 \uC77D\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \uC6D0\uBCF8 \uD30C\uC77C\uC744 \uB2E4\uC2DC \uC120\uD0DD\uD558\uC138\uC694.",
    convertFailed: "\uBCC0\uD658 \uACB0\uACFC\uB97C \uD655\uC778\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \uC6D0\uBCF8 \uBC31\uC5C5\uC744 \uB2E4\uC2DC \uBD88\uB7EC\uC640 \uC2DC\uB3C4\uD558\uC138\uC694.",
    converting: "\uAE30\uAE30\uC5D0\uC11C \uBCC0\uD658\uD558\uB294 \uC911\u2026",
    convertedStatus: "\uBCC0\uD658 \uC644\uB8CC. \uC790\uB3D9 \uB2E4\uC6B4\uB85C\uB4DC\uAC00 \uC2DC\uC791\uB418\uC9C0 \uC54A\uC73C\uBA74 \uC800\uC7A5 \uB9C1\uD06C\uB97C \uB204\uB974\uC138\uC694.",
    saveFile: "{filename} \uC800\uC7A5",
    resultNote: "\uBCC0\uD658 \uC804\uD6C4 \uACC4\uC815 \uC2DD\uBCC4 \uC9C0\uBB38\uC774 \uAC19\uC2B5\uB2C8\uB2E4. \uC544\uB798 {platform} \uC548\uB0B4\uC5D0 \uB530\uB77C \uAC00\uC838\uC624\uC138\uC694.",
    jsonTooLarge: "JSON\uC774 64 KB\uB97C \uCD08\uACFC\uD569\uB2C8\uB2E4. \uB2E8\uC77C \uACC4\uC815 \uBC31\uC5C5\uC744 \uC120\uD0DD\uD558\uC138\uC694.",
    invalidJson: "JSON \uD615\uC2DD\uC774 \uC798\uBABB\uB418\uC5C8\uAC70\uB098 \uC911\uBCF5 \uD544\uB4DC\uAC00 \uC788\uC2B5\uB2C8\uB2E4. \uACC4\uC815 \uBC31\uC5C5\uC744 \uB2E4\uC2DC \uB0B4\uBCF4\uB0B4\uC138\uC694.",
    invalidLogin: "username, 64\uC790\uB9AC 16\uC9C4\uC218 token, udid\uAC00 \uD544\uC694\uD569\uB2C8\uB2E4. \uD50C\uB808\uC774\uC5B4 \uBC88\uD638\uB098 Steam ID\uB9CC\uC73C\uB85C\uB294 \uBCC0\uD658\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.",
    credentialConflict: "token\uACFC \uAD6C\uD615 password\uAC00 \uC77C\uCE58\uD558\uC9C0 \uC54A\uC544 \uD30C\uC77C\uC744 \uC0DD\uC131\uD558\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4.",
    invalidZip: "ZIP\uC774 \uC190\uC0C1\uB418\uC5C8\uAC70\uB098 \uC9C0\uC6D0\uD558\uC9C0 \uC54A\uB294 \uD615\uC2DD\uC785\uB2C8\uB2E4. \uAC8C\uC784 \uB9AC\uC18C\uC2A4\uAC00 \uC544\uB2CC \uACC4\uC815 \uBC31\uC5C5 ZIP\uC744 \uC120\uD0DD\uD558\uC138\uC694.",
    unsupportedZip: "\uC774 \uBE0C\uB77C\uC6B0\uC800\uB294 \uD574\uB2F9 ZIP\uC744 \uD480 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4. \uAE30\uAE30\uC5D0\uC11C \uC555\uCD95\uC744 \uD47C \uB4A4 login.json\uC744 \uC120\uD0DD\uD558\uC138\uC694.",
    invalidNightfall: "Nightfall \uC2A4\uB0C5\uC0F7\uC774 \uBD88\uC644\uC804\uD558\uAC70\uB098 \uAC80\uC99D\uC5D0 \uC2E4\uD328\uD588\uC2B5\uB2C8\uB2E4. \uB7F0\uCC98\uC5D0\uC11C \uB2E4\uC2DC \uB0B4\uBCF4\uB0B4\uC138\uC694.",
    largeBackup: "\uBC31\uC5C5\uC774 \uB108\uBB34 \uD06C\uAC70\uB098 \uC2A4\uB0C5\uC0F7\uC774 \uB108\uBB34 \uB9CE\uC2B5\uB2C8\uB2E4. \uD544\uC694\uD55C \uACC4\uC815\uB9CC \uB530\uB85C \uB0B4\uBCF4\uB0B4\uC138\uC694.",
    guideLinkAndroid: "Android \uC124\uCE58 \uBC0F \uACC4\uC815 \uC548\uB0B4",
    guideLinkIOS: "iOS \uC124\uCE58 \uD398\uC774\uC9C0",
    guideLinkPC: "PC \uACC4\uC815 \uBC31\uC5C5 \uBC0F \uBCF5\uC6D0 \uC548\uB0B4"
  }
};
var GUIDES = {
  "zh-CN": {
    android: [["\u5148\u5907\u4EFD\u5F53\u524D\u8D26\u53F7", "\u5173\u95ED\u6E38\u620F\uFF0C\u5728 Crows Setup \u4E2D\u4F7F\u7528 Back up my account \u4FDD\u5B58\u5F53\u524D\u8D26\u53F7\u3002"], ["\u5BFC\u5165\u8F6C\u6362\u540E\u7684\u6587\u4EF6", "\u6253\u5F00 Setup \u7684 Import account backup\uFF0C\u9009\u62E9\u4E0B\u8F7D\u7684 smc_login.json\u3002\u624B\u52A8\u5B89\u88C5\u5305\u7684\u8DEF\u5F84\u4E3A Android/data/com.netease.g93na/files/netease/smc/Documents/smc_login.json\u3002"], ["\u8FDB\u6E38\u620F\u6838\u5BF9\u89D2\u8272", "\u91CD\u65B0\u6253\u5F00 Crows\uFF0C\u786E\u8BA4\u73A9\u5BB6\u6635\u79F0\u4E0E\u7F16\u53F7\uFF0C\u518D\u7EE7\u7EED\u6E38\u620F\u3002"]],
    ios: [["\u5173\u95ED\u6E38\u620F\u5E76\u4FDD\u7559\u65E7\u5907\u4EFD", "\u4ECE\u591A\u4EFB\u52A1\u754C\u9762\u9000\u51FA\u6E38\u620F\uFF0C\u5728\u201C\u6587\u4EF6\u201DApp \u4E2D\u628A\u73B0\u6709 smc_login.json \u53E6\u5B58\u4E00\u4EFD\u3002"], ["\u653E\u5165\u6E38\u620F\u6587\u7A3F\u76EE\u5F55", "\u5728\u201C\u6587\u4EF6\u201DApp \u6253\u5F00\u201C\u6211\u7684 iPhone / iPad\u201D\u4E2D\u7684 Super Mecha Champions \u6587\u4EF6\u5939\uFF0C\u7528\u4E0B\u8F7D\u7684 smc_login.json \u66FF\u6362\u540C\u540D\u6587\u4EF6\uFF0C\u4E0D\u8981\u653E\u8FDB\u5B50\u6587\u4EF6\u5939\u3002"], ["\u91CD\u65B0\u542F\u52A8\u6E38\u620F", "\u6838\u5BF9\u73A9\u5BB6\u6635\u79F0\u4E0E\u7F16\u53F7\u3002\u5982\u679C\u201C\u6587\u4EF6\u201D\u4E2D\u6CA1\u6709\u6E38\u620F\u6587\u4EF6\u5939\uFF0C\u5148\u542F\u52A8\u4E00\u6B21\u5BF9\u5E94\u5B89\u88C5\u5305\u3002"]],
    pc: [["\u5148\u4FDD\u5B58\u7535\u8111\u4E0A\u7684\u8D26\u53F7", "\u5173\u95ED\u6E38\u620F\uFF0C\u4F7F\u7528 Nightfall \u7684\u8D26\u53F7\u5907\u4EFD\u529F\u80FD\u4FDD\u5B58\u5F53\u524D\u8D26\u53F7 ZIP\u3002"], ["\u5BFC\u5165 Nightfall \u5907\u4EFD", "\u5728\u8D26\u53F7\u6062\u590D\u7A97\u53E3\u70B9\u51FB Import backup ZIP\uFF0C\u9009\u62E9\u4E0B\u8F7D\u7684 smc-nightfall-account.zip\u3002"], ["\u9009\u62E9\u8D26\u53F7\u5E76\u6062\u590D", "\u9009\u4E2D\u5BFC\u5165\u7684\u8D26\u53F7\uFF0C\u70B9\u51FB Restore selected\uFF0C\u518D\u8FDB\u6E38\u620F\u6838\u5BF9\u6635\u79F0\u4E0E\u7F16\u53F7\u3002\u901A\u7528 JSON \u7528\u4E8E package/Documents/smc_login.json\uFF0C\u4E0D\u80FD\u76F4\u63A5\u7528\u4E8E ZIP \u5BFC\u5165\u3002"]]
  },
  "zh-TW": {
    android: [["\u5148\u5099\u4EFD\u76EE\u524D\u5E33\u865F", "\u95DC\u9589\u904A\u6232\uFF0C\u5728 Crows Setup \u4F7F\u7528 Back up my account \u5132\u5B58\u76EE\u524D\u5E33\u865F\u3002"], ["\u532F\u5165\u8F49\u63DB\u5F8C\u7684\u6A94\u6848", "\u958B\u555F Setup \u7684 Import account backup\uFF0C\u9078\u64C7\u4E0B\u8F09\u7684 smc_login.json\u3002\u624B\u52D5\u5B89\u88DD\u5305\u7684\u8DEF\u5F91\u70BA Android/data/com.netease.g93na/files/netease/smc/Documents/smc_login.json\u3002"], ["\u9032\u904A\u6232\u6838\u5C0D\u89D2\u8272", "\u91CD\u65B0\u958B\u555F Crows\uFF0C\u78BA\u8A8D\u73A9\u5BB6\u66B1\u7A31\u8207\u7DE8\u865F\u5F8C\u518D\u7E7C\u7E8C\u904A\u6232\u3002"]],
    ios: [["\u95DC\u9589\u904A\u6232\u4E26\u4FDD\u7559\u820A\u5099\u4EFD", "\u5F9E\u591A\u5DE5\u756B\u9762\u9000\u51FA\u904A\u6232\uFF0C\u5728\u300C\u6A94\u6848\u300DApp \u5C07\u73FE\u6709 smc_login.json \u53E6\u5B58\u4E00\u4EFD\u3002"], ["\u653E\u5165\u904A\u6232\u6587\u4EF6\u76EE\u9304", "\u5728\u300C\u6A94\u6848\u300DApp \u958B\u555F\u300C\u6211\u7684 iPhone / iPad\u300D\u4E2D\u7684 Super Mecha Champions \u8CC7\u6599\u593E\uFF0C\u4EE5\u4E0B\u8F09\u7684 smc_login.json \u53D6\u4EE3\u540C\u540D\u6A94\u6848\uFF0C\u4E0D\u8981\u653E\u5165\u5B50\u8CC7\u6599\u593E\u3002"], ["\u91CD\u65B0\u555F\u52D5\u904A\u6232", "\u6838\u5C0D\u73A9\u5BB6\u66B1\u7A31\u8207\u7DE8\u865F\u3002\u82E5\u300C\u6A94\u6848\u300D\u4E2D\u6C92\u6709\u904A\u6232\u8CC7\u6599\u593E\uFF0C\u8ACB\u5148\u555F\u52D5\u4E00\u6B21\u5C0D\u61C9\u5B89\u88DD\u5305\u3002"]],
    pc: [["\u5148\u5132\u5B58\u96FB\u8166\u4E0A\u7684\u5E33\u865F", "\u95DC\u9589\u904A\u6232\uFF0C\u4F7F\u7528 Nightfall \u7684\u5E33\u865F\u5099\u4EFD\u529F\u80FD\u5132\u5B58\u76EE\u524D\u5E33\u865F ZIP\u3002"], ["\u532F\u5165 Nightfall \u5099\u4EFD", "\u5728\u5E33\u865F\u9084\u539F\u8996\u7A97\u9EDE\u9078 Import backup ZIP\uFF0C\u9078\u64C7\u4E0B\u8F09\u7684 smc-nightfall-account.zip\u3002"], ["\u9078\u64C7\u5E33\u865F\u4E26\u9084\u539F", "\u9078\u53D6\u532F\u5165\u7684\u5E33\u865F\uFF0C\u9EDE\u9078 Restore selected\uFF0C\u518D\u9032\u904A\u6232\u6838\u5C0D\u66B1\u7A31\u8207\u7DE8\u865F\u3002\u901A\u7528 JSON \u7528\u65BC package/Documents/smc_login.json\uFF0C\u4E0D\u80FD\u76F4\u63A5\u7528\u65BC ZIP \u532F\u5165\u3002"]]
  },
  en: {
    android: [["Back up the current account", "Close the game. In Crows Setup, use Back up my account to save the account currently on this device."], ["Import the converted file", "Open Import account backup in Setup and choose the downloaded smc_login.json. Manual installs use Android/data/com.netease.g93na/files/netease/smc/Documents/smc_login.json."], ["Check your character in game", "Reopen Crows and confirm the player name and number before continuing."]],
    ios: [["Close the game and keep a backup", "Quit the game from the app switcher. In Files, save a separate copy of the existing smc_login.json."], ["Place it in the game documents folder", "In Files, open On My iPhone / iPad, then Super Mecha Champions. Replace smc_login.json with the downloaded file; do not put it in a subfolder."], ["Reopen the game", "Check the player name and number. If the game folder is missing from Files, launch the installed game once first."]],
    pc: [["Back up the account on this PC", "Close the game and use Nightfall to save the current account as a backup ZIP."], ["Import the Nightfall backup", "In the account restore window, choose Import backup ZIP and select the downloaded smc-nightfall-account.zip."], ["Select the account and restore", "Choose the imported account and select Restore selected. Check the player name and number in game. Generic JSON is for package/Documents/smc_login.json and cannot be used with ZIP import."]]
  },
  ja: {
    android: [["\u73FE\u5728\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u3092\u30D0\u30C3\u30AF\u30A2\u30C3\u30D7", "\u30B2\u30FC\u30E0\u3092\u9589\u3058\u3001Crows Setup \u306E Back up my account \u3067\u73FE\u5728\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u3092\u4FDD\u5B58\u3057\u307E\u3059\u3002"], ["\u5909\u63DB\u3057\u305F\u30D5\u30A1\u30A4\u30EB\u3092\u30A4\u30F3\u30DD\u30FC\u30C8", "Setup \u306E Import account backup \u3092\u958B\u304D\u3001\u30C0\u30A6\u30F3\u30ED\u30FC\u30C9\u3057\u305F smc_login.json \u3092\u9078\u3073\u307E\u3059\u3002\u624B\u52D5\u30A4\u30F3\u30B9\u30C8\u30FC\u30EB\u7248\u306E\u4FDD\u5B58\u5148\u306F Android/data/com.netease.g93na/files/netease/smc/Documents/smc_login.json \u3067\u3059\u3002"], ["\u30B2\u30FC\u30E0\u3067\u30AD\u30E3\u30E9\u30AF\u30BF\u30FC\u3092\u78BA\u8A8D", "Crows \u3092\u958B\u304D\u76F4\u3057\u3001\u30D7\u30EC\u30A4\u30E4\u30FC\u540D\u3068\u756A\u53F7\u3092\u78BA\u8A8D\u3057\u3066\u304B\u3089\u7D9A\u3051\u3066\u304F\u3060\u3055\u3044\u3002"]],
    ios: [["\u30B2\u30FC\u30E0\u3092\u9589\u3058\u3066\u5143\u306E\u30D0\u30C3\u30AF\u30A2\u30C3\u30D7\u3092\u4FDD\u5B58", "\u30A2\u30D7\u30EA\u5207\u308A\u66FF\u3048\u753B\u9762\u304B\u3089\u30B2\u30FC\u30E0\u3092\u7D42\u4E86\u3057\u3001\u300C\u30D5\u30A1\u30A4\u30EB\u300D\u3067\u65E2\u5B58\u306E smc_login.json \u3092\u5225\u540D\u4FDD\u5B58\u3057\u307E\u3059\u3002"], ["\u30B2\u30FC\u30E0\u306E\u66F8\u985E\u30D5\u30A9\u30EB\u30C0\u30FC\u306B\u914D\u7F6E", "\u300C\u30D5\u30A1\u30A4\u30EB\u300D\u306E\u300C\u3053\u306E iPhone / iPad \u5185\u300D\u304B\u3089 Super Mecha Champions \u3092\u958B\u304D\u3001smc_login.json \u3092\u30C0\u30A6\u30F3\u30ED\u30FC\u30C9\u3057\u305F\u30D5\u30A1\u30A4\u30EB\u306B\u7F6E\u304D\u63DB\u3048\u307E\u3059\u3002\u30B5\u30D6\u30D5\u30A9\u30EB\u30C0\u30FC\u306B\u306F\u5165\u308C\u306A\u3044\u3067\u304F\u3060\u3055\u3044\u3002"], ["\u30B2\u30FC\u30E0\u3092\u518D\u8D77\u52D5", "\u30D7\u30EC\u30A4\u30E4\u30FC\u540D\u3068\u756A\u53F7\u3092\u78BA\u8A8D\u3057\u307E\u3059\u3002\u300C\u30D5\u30A1\u30A4\u30EB\u300D\u306B\u30D5\u30A9\u30EB\u30C0\u30FC\u304C\u306A\u3051\u308C\u3070\u3001\u5148\u306B\u30B2\u30FC\u30E0\u3092\u4E00\u5EA6\u8D77\u52D5\u3057\u3066\u304F\u3060\u3055\u3044\u3002"]],
    pc: [["PC \u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u3092\u30D0\u30C3\u30AF\u30A2\u30C3\u30D7", "\u30B2\u30FC\u30E0\u3092\u9589\u3058\u3001Nightfall \u3067\u73FE\u5728\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u3092 ZIP \u306B\u4FDD\u5B58\u3057\u307E\u3059\u3002"], ["Nightfall \u30D0\u30C3\u30AF\u30A2\u30C3\u30D7\u3092\u30A4\u30F3\u30DD\u30FC\u30C8", "\u30A2\u30AB\u30A6\u30F3\u30C8\u5FA9\u5143\u753B\u9762\u3067 Import backup ZIP \u3092\u9078\u3073\u3001smc-nightfall-account.zip \u3092\u958B\u304D\u307E\u3059\u3002"], ["\u30A2\u30AB\u30A6\u30F3\u30C8\u3092\u9078\u629E\u3057\u3066\u5FA9\u5143", "\u30A4\u30F3\u30DD\u30FC\u30C8\u3057\u305F\u30A2\u30AB\u30A6\u30F3\u30C8\u3092\u9078\u3073 Restore selected \u3092\u62BC\u3057\u307E\u3059\u3002\u30B2\u30FC\u30E0\u5185\u3067\u540D\u524D\u3068\u756A\u53F7\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002\u6C4E\u7528 JSON \u306F package/Documents/smc_login.json \u7528\u3067\u3001ZIP \u30A4\u30F3\u30DD\u30FC\u30C8\u306B\u306F\u4F7F\u3048\u307E\u305B\u3093\u3002"]]
  },
  ko: {
    android: [["\uD604\uC7AC \uACC4\uC815 \uBA3C\uC800 \uBC31\uC5C5", "\uAC8C\uC784\uC744 \uB2EB\uACE0 Crows Setup\uC758 Back up my account\uB85C \uD604\uC7AC \uAE30\uAE30\uC758 \uACC4\uC815\uC744 \uC800\uC7A5\uD558\uC138\uC694."], ["\uBCC0\uD658\uD55C \uD30C\uC77C \uAC00\uC838\uC624\uAE30", "Setup\uC758 Import account backup\uC5D0\uC11C \uB2E4\uC6B4\uB85C\uB4DC\uD55C smc_login.json\uC744 \uC120\uD0DD\uD558\uC138\uC694. \uC218\uB3D9 \uC124\uCE58 \uACBD\uB85C\uB294 Android/data/com.netease.g93na/files/netease/smc/Documents/smc_login.json\uC785\uB2C8\uB2E4."], ["\uAC8C\uC784\uC5D0\uC11C \uCE90\uB9AD\uD130 \uD655\uC778", "Crows\uB97C \uB2E4\uC2DC \uC5F4\uACE0 \uD50C\uB808\uC774\uC5B4 \uC774\uB984\uACFC \uBC88\uD638\uB97C \uD655\uC778\uD55C \uB4A4 \uACC4\uC18D\uD558\uC138\uC694."]],
    ios: [["\uAC8C\uC784 \uC885\uB8CC \uBC0F \uAE30\uC874 \uBC31\uC5C5 \uBCF4\uAD00", "\uC571 \uC804\uD658 \uD654\uBA74\uC5D0\uC11C \uAC8C\uC784\uC744 \uC885\uB8CC\uD55C \uB4A4 \uD30C\uC77C \uC571\uC5D0\uC11C \uAE30\uC874 smc_login.json\uC758 \uC0AC\uBCF8\uC744 \uB530\uB85C \uC800\uC7A5\uD558\uC138\uC694."], ["\uAC8C\uC784 \uBB38\uC11C \uD3F4\uB354\uC5D0 \uB123\uAE30", "\uD30C\uC77C \uC571\uC758 \uB098\uC758 iPhone / iPad\uC5D0\uC11C Super Mecha Champions \uD3F4\uB354\uB97C \uC5F4\uACE0 \uB2E4\uC6B4\uB85C\uB4DC\uD55C smc_login.json\uC73C\uB85C \uAC19\uC740 \uC774\uB984\uC758 \uD30C\uC77C\uC744 \uAD50\uCCB4\uD558\uC138\uC694. \uD558\uC704 \uD3F4\uB354\uC5D0\uB294 \uB123\uC9C0 \uB9C8\uC138\uC694."], ["\uAC8C\uC784 \uB2E4\uC2DC \uC2E4\uD589", "\uD50C\uB808\uC774\uC5B4 \uC774\uB984\uACFC \uBC88\uD638\uB97C \uD655\uC778\uD558\uC138\uC694. \uD30C\uC77C \uC571\uC5D0 \uAC8C\uC784 \uD3F4\uB354\uAC00 \uC5C6\uB2E4\uBA74 \uC124\uCE58\uD55C \uAC8C\uC784\uC744 \uBA3C\uC800 \uD55C \uBC88 \uC2E4\uD589\uD558\uC138\uC694."]],
    pc: [["PC\uC758 \uD604\uC7AC \uACC4\uC815 \uBC31\uC5C5", "\uAC8C\uC784\uC744 \uB2EB\uACE0 Nightfall \uACC4\uC815 \uBC31\uC5C5 \uAE30\uB2A5\uC73C\uB85C \uD604\uC7AC \uACC4\uC815\uC744 ZIP\uC73C\uB85C \uC800\uC7A5\uD558\uC138\uC694."], ["Nightfall \uBC31\uC5C5 \uAC00\uC838\uC624\uAE30", "\uACC4\uC815 \uBCF5\uC6D0 \uCC3D\uC5D0\uC11C Import backup ZIP\uC744 \uB204\uB974\uACE0 smc-nightfall-account.zip\uC744 \uC120\uD0DD\uD558\uC138\uC694."], ["\uACC4\uC815 \uC120\uD0DD \uBC0F \uBCF5\uC6D0", "\uAC00\uC838\uC628 \uACC4\uC815\uC744 \uC120\uD0DD\uD558\uACE0 Restore selected\uB97C \uB204\uB978 \uB4A4 \uAC8C\uC784\uC5D0\uC11C \uC774\uB984\uACFC \uBC88\uD638\uB97C \uD655\uC778\uD558\uC138\uC694. \uC77C\uBC18 JSON\uC740 package/Documents/smc_login.json\uC6A9\uC774\uBA70 ZIP \uAC00\uC838\uC624\uAE30\uC5D0 \uC0AC\uC6A9\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4."]]
  }
};
function detectLocale(languages, requested) {
  if (LOCALES.some((item) => item[0] === requested)) return requested;
  for (const language of languages || []) {
    const value = language.toLowerCase();
    if (/^zh-(tw|hk|mo|hant)/.test(value)) return "zh-TW";
    if (value.startsWith("zh")) return "zh-CN";
    if (value.startsWith("ja")) return "ja";
    if (value.startsWith("ko")) return "ko";
    if (value.startsWith("en")) return "en";
  }
  return "en";
}
function translate(locale2, key, values = {}) {
  const template = MESSAGES[locale2]?.[key] ?? MESSAGES.en[key] ?? key;
  return template.replace(/\{(\w+)\}/g, (_, name) => String(values[name] ?? ""));
}
function errorKey(error) {
  const message = error?.name === "SaveError" ? error.message : "";
  if (/JSON 文件超过/.test(message)) return "jsonTooLarge";
  if (/超过 8 MB/.test(message)) return "fileTooLarge";
  if (/过大|过多|太多/.test(message)) return "largeBackup";
  if (/不能解压/.test(message)) return "unsupportedZip";
  if (/token 与 password/.test(message)) return "credentialConflict";
  if (/username|token|udid|密码字段|账号备份应/.test(message)) return "invalidLogin";
  if (/Nightfall/.test(message)) return "invalidNightfall";
  if (/ZIP/.test(message)) return "invalidZip";
  if (/JSON|UTF-8/.test(message)) return "invalidJson";
  return "convertFailed";
}

// web/preferences.js
var KEY = "smc-save-bridge:hide-community-prompt";
function readCommunityPreference() {
  try {
    return window.localStorage.getItem(KEY) === "1";
  } catch {
    return false;
  }
}
function saveCommunityPreference(hide) {
  try {
    if (hide === true) window.localStorage.setItem(KEY, "1");
    else window.localStorage.removeItem(KEY);
  } catch {
  }
}

// web/app.js
var $ = (id) => document.getElementById(id);
var locale = detectLocale(navigator.languages, new URLSearchParams(location.search).get("lang"));
var records = [];
var selected = -1;
var target = "android";
var generation = 0;
var busy = false;
var downloadData = null;
var demoMode = false;
var statusState = { key: "empty", values: {}, error: false };
var hideCommunity = readCommunityPreference();
var pendingConversion = false;
var t = (key, values) => translate(locale, key, values);
var platformKey = { android: "android", ios: "ios", pc: "pc" };
var kindKey = { "\u901A\u7528\u8D26\u53F7 JSON": "kindGeneric", "\u65E7\u7248\u8D26\u53F7 JSON": "kindLegacy", "Nightfall \u8D26\u53F7\u5FEB\u7167": "kindNightfall", "ZIP \u5185\u8D26\u53F7 JSON": "kindZip" };
var guideLinks = { android: ["https://smc.horsecock.art/android", "guideLinkAndroid"], ios: ["https://smc.horsecock.art/", "guideLinkIOS"], pc: ["https://irfanfahmi.com/smc/accounts/", "guideLinkPC"] };
function renderStatus() {
  $("status").textContent = locale === "zh-CN" && statusState.raw ? statusState.raw : t(statusState.key, statusState.values);
  $("status").classList.toggle("error", statusState.error);
}
function status(key, values = {}, error = false) {
  statusState = { key, values, error };
  renderStatus();
}
function statusError(error, fallback = "convertFailed") {
  statusState = { key: error?.name === "SaveError" ? errorKey(error) : fallback, values: {}, error: true, raw: error?.name === "SaveError" ? error.message : null };
  renderStatus();
}
function savedTime(value) {
  const date = new Date(value);
  return Number.isNaN(date.valueOf()) ? value : new Intl.DateTimeFormat(locale, { dateStyle: "medium", timeStyle: "short" }).format(date);
}
function renderGuide() {
  $("guide-platform").textContent = t(platformKey[target]);
  $("guide").replaceChildren();
  GUIDES[locale][target].forEach(([title, body], i) => {
    const card = document.createElement("article");
    card.className = "guide-card";
    const step = document.createElement("div");
    step.className = "guide-step";
    step.textContent = t("step", { count: String(i + 1).padStart(2, "0") });
    const h = document.createElement("h3");
    h.textContent = title;
    const p = document.createElement("p");
    p.textContent = body;
    card.append(step, h, p);
    $("guide").append(card);
  });
  const link = document.createElement("a");
  link.className = "guide-links";
  link.href = guideLinks[target][0];
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.textContent = t(guideLinks[target][1]);
  $("guide").append(link);
}
function renderTarget() {
  const record = records[selected];
  $("nightfall-option").hidden = target !== "pc";
  if (target !== "pc") $("nightfall").checked = false;
  $("output-name").textContent = $("nightfall").checked ? "smc-nightfall-account.zip" : "smc_login.json";
  $("output-note").textContent = t(target === "pc" && $("nightfall").checked ? record?.profiles ? "nativeKeep" : "nativeGenerate" : "keepIdentity");
  $("convert").disabled = !record || busy;
  $("read-json").disabled = busy;
  document.querySelectorAll("[data-target]").forEach((b) => {
    const active = b.dataset.target === target;
    b.classList.toggle("active", active);
    b.setAttribute("aria-pressed", String(active));
    b.disabled = busy;
  });
  $("account").disabled = busy;
  $("nightfall").disabled = busy || !record;
  renderGuide();
}
function renderChoices() {
  $("account").replaceChildren(new Option(t("chooseSnapshot"), ""));
  records.forEach((r, i) => $("account").append(new Option(maskedUsername(r.login.username) + " \xB7 " + (r.saved ? savedTime(r.saved) : t(kindKey[r.kind] || "kindGeneric")), String(i))));
  $("account").value = selected >= 0 ? String(selected) : "";
  $("account").hidden = $("pick-label").hidden = records.length < 2;
}
async function renderIdentity(ticket = generation) {
  const record = records[selected];
  if (!record) {
    if (records.length) {
      $("identity").hidden = false;
      $("kind").textContent = t("snapshotCount", { count: records.length });
      $("username").textContent = t("selectAccount");
      $("fingerprint").textContent = "\u2014";
      $("source-note").textContent = t("selectNote");
    }
    return;
  }
  const fp = await fingerprint(record.login);
  if (ticket !== generation || record !== records[selected]) return;
  $("identity").hidden = false;
  $("kind").textContent = t(demoMode ? "demoKind" : kindKey[record.kind] || "kindGeneric");
  $("username").textContent = maskedUsername(record.login.username);
  $("fingerprint").textContent = fp;
  $("source-note").textContent = record.saved ? t("savedTime", { time: savedTime(record.saved) }) : t("knownCredentials");
}
function renderResult() {
  $("result").replaceChildren();
  $("result").hidden = !downloadData;
  if (!downloadData) return;
  const a = document.createElement("a");
  a.href = downloadData.url;
  a.download = downloadData.filename;
  a.textContent = t("saveFile", { filename: downloadData.filename });
  const p = document.createElement("p");
  p.textContent = t("resultNote", { platform: t(platformKey[downloadData.target]) });
  $("result").append(a, p);
}
function discardDownload() {
  if (downloadData) URL.revokeObjectURL(downloadData.url);
  downloadData = null;
  renderResult();
}
function clearIdentity() {
  $("identity").hidden = true;
  $("account").replaceChildren();
  for (const id of ["kind", "username", "fingerprint", "source-note"]) $(id).textContent = "";
}
function closeCommunity(run = false) {
  const shouldConvert = run && pendingConversion;
  pendingConversion = false;
  const dialog = $("community-dialog");
  if (typeof dialog.close === "function") dialog.close();
  else dialog.removeAttribute("open");
  if (shouldConvert) convertSelected();
}
function clear() {
  generation++;
  records = [];
  selected = -1;
  demoMode = false;
  clearIdentity();
  $("json").value = "";
  $("file").value = "";
  discardDownload();
  busy = false;
  pendingConversion = false;
  if ($("community-dialog").open) closeCommunity();
  status("empty");
  renderTarget();
}
async function ingest(data, name, demo = false) {
  const ticket = ++generation;
  records = [];
  selected = -1;
  demoMode = demo;
  busy = true;
  clearIdentity();
  discardDownload();
  renderTarget();
  status("reading");
  try {
    const parsed = await readBackup(data, name);
    if (ticket !== generation) return;
    records = parsed;
    selected = records.length === 1 ? 0 : -1;
    renderChoices();
    await renderIdentity(ticket);
    status(demo ? "demoStatus" : records.length === 1 ? "ready" : "multipleStatus", { count: records.length });
  } catch (error) {
    if (ticket === generation) statusError(error, "readFailed");
  } finally {
    if (ticket === generation) {
      busy = false;
      renderTarget();
    }
  }
}
async function readFile(file) {
  if (!file) return;
  const ticket = ++generation;
  records = [];
  selected = -1;
  demoMode = false;
  clearIdentity();
  discardDownload();
  if (file.size > LIMITS.input) {
    busy = false;
    status("fileTooLarge", {}, true);
    renderTarget();
    return;
  }
  busy = true;
  renderTarget();
  status("reading");
  try {
    const data = new Uint8Array(await file.arrayBuffer());
    if (ticket === generation) await ingest(data, file.name);
  } catch (error) {
    if (ticket === generation) {
      busy = false;
      statusError(error, "readFailed");
      renderTarget();
    }
  }
}
async function convertSelected() {
  if (busy || selected < 0) return;
  const ticket = generation, record = records[selected], destination = target, useNative = $("nightfall").checked;
  busy = true;
  renderTarget();
  status("converting");
  try {
    const output = useNative ? await exportNightfall(record) : await exportJSON(record, destination);
    if (ticket !== generation) return;
    discardDownload();
    downloadData = { url: URL.createObjectURL(new Blob([output.data], { type: output.mime })), filename: output.filename, target: destination };
    renderResult();
    $("result").querySelector("a").click();
    status("convertedStatus");
  } catch (error) {
    if (ticket === generation) statusError(error);
  } finally {
    if (ticket === generation) {
      busy = false;
      renderTarget();
    }
  }
}
function openCommunity(forConversion) {
  pendingConversion = forConversion;
  $("hide-community").checked = hideCommunity;
  $("promo-continue").textContent = t(forConversion ? "continueConvert" : "close");
  const dialog = $("community-dialog");
  if (typeof dialog.showModal === "function") dialog.showModal();
  else dialog.setAttribute("open", "");
}
function applyLocale() {
  document.documentElement.lang = locale;
  document.title = t("title");
  document.querySelector('meta[name="description"]').content = t("description");
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((el) => el.setAttribute("aria-label", t(el.dataset.i18nAria)));
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => el.setAttribute("placeholder", t(el.dataset.i18nPlaceholder)));
  $("locale").value = locale;
  renderTarget();
  renderChoices();
  renderIdentity();
  renderStatus();
  renderResult();
  if ($("community-dialog").open) $("promo-continue").textContent = t(pendingConversion ? "continueConvert" : "close");
}
$("locale").replaceChildren(...LOCALES.map(([value, label]) => new Option(label, value)));
$("locale").addEventListener("change", () => {
  locale = $("locale").value;
  applyLocale();
});
$("file").addEventListener("change", (event) => readFile(event.target.files[0]));
$("read-json").addEventListener("click", () => ingest(bytes($("json").value), "pasted JSON"));
$("clear").addEventListener("click", clear);
$("account").addEventListener("change", () => {
  selected = $("account").value === "" ? -1 : Number($("account").value);
  discardDownload();
  renderIdentity();
  renderTarget();
});
document.querySelectorAll("[data-target]").forEach((b) => b.addEventListener("click", () => {
  target = b.dataset.target;
  $("nightfall").checked = target === "pc";
  discardDownload();
  renderTarget();
}));
$("nightfall").addEventListener("change", () => {
  discardDownload();
  renderTarget();
});
$("demo").addEventListener("click", () => ingest(bytes(JSON.stringify({ username: "demo_pilot_only", token: "a".repeat(64), udid: "smc-demo-not-a-real-account" })), "demo", true));
var drop = $("drop");
["dragenter", "dragover"].forEach((type) => drop.addEventListener(type, (event) => {
  event.preventDefault();
  drop.classList.add("dragover");
}));
["dragleave", "drop"].forEach((type) => drop.addEventListener(type, (event) => {
  event.preventDefault();
  drop.classList.remove("dragover");
}));
drop.addEventListener("drop", (event) => {
  if (event.dataTransfer.files.length !== 1) {
    clear();
    status("oneFile", {}, true);
    return;
  }
  readFile(event.dataTransfer.files[0]);
});
$("convert").addEventListener("click", () => {
  if (busy || selected < 0) return;
  if (hideCommunity) convertSelected();
  else openCommunity(true);
});
$("community-open").addEventListener("click", () => openCommunity(false));
$("hide-community").addEventListener("change", () => {
  hideCommunity = $("hide-community").checked;
  saveCommunityPreference(hideCommunity);
});
$("promo-continue").addEventListener("click", () => closeCommunity(true));
$("promo-close").addEventListener("click", () => closeCommunity());
$("community-dialog").addEventListener("cancel", () => {
  pendingConversion = false;
});
window.addEventListener("pagehide", clear);
applyLocale();
