/* =========================================================
   Pelanggan REST Firestore yang ringan (tanpa SDK).
   Digunakan oleh aplikasi pesakit (statistik tanpa nama &
   pengumuman) dan halaman pendaftar (dengan token log masuk).
   Keselamatan sebenar dikuatkuasakan oleh firestore.rules.
   ========================================================= */
(function () {
  'use strict';
  var S = (window.SST = window.SST || {});
  var FB = (S.config && S.config.firebase) || {};
  var READY = !!(FB.projectId && FB.apiKey);
  var ROOT = 'projects/' + FB.projectId + '/databases/(default)/documents';
  var HOST = 'https://firestore.googleapis.com';
  var BASE = HOST + '/v1/' + ROOT;
  function enc1(path) { return String(path).split('/').map(encodeURIComponent).join('/'); }

  function enc(v) {
    if (v === null || v === undefined) return { nullValue: null };
    if (v instanceof Date) return { timestampValue: v.toISOString() };
    if (typeof v === 'boolean') return { booleanValue: v };
    if (typeof v === 'number') return Number.isInteger(v) ? { integerValue: String(v) } : { doubleValue: v };
    if (typeof v === 'string') return { stringValue: v };
    if (Array.isArray(v)) return { arrayValue: { values: v.map(enc) } };
    if (typeof v === 'object') return { mapValue: { fields: encFields(v) } };
    return { stringValue: String(v) };
  }
  function encFields(o) { var f = {}; Object.keys(o).forEach(function (k) { if (o[k] !== undefined) f[k] = enc(o[k]); }); return f; }
  function dec(v) {
    if (!v) return null;
    if ('stringValue' in v) return v.stringValue;
    if ('booleanValue' in v) return v.booleanValue;
    if ('integerValue' in v) return Number(v.integerValue);
    if ('doubleValue' in v) return v.doubleValue;
    if ('timestampValue' in v) return new Date(v.timestampValue);
    if ('nullValue' in v) return null;
    if ('arrayValue' in v) return (v.arrayValue.values || []).map(dec);
    if ('mapValue' in v) return decFields(v.mapValue.fields || {});
    return null;
  }
  function decFields(f) { var o = {}; Object.keys(f || {}).forEach(function (k) { o[k] = dec(f[k]); }); return o; }
  function decDoc(d) { var o = decFields(d.fields || {}); o._id = d.name.split('/').pop(); o._name = d.name; return o; }

  function req(method, url, body, token) {
    var h = { 'Content-Type': 'application/json' };
    if (token) h.Authorization = 'Bearer ' + token;
    var sep = url.indexOf('?') > -1 ? '&' : '?';
    return fetch(url + sep + 'key=' + encodeURIComponent(FB.apiKey), {
      method: method, headers: h, body: body ? JSON.stringify(body) : undefined,
      credentials: 'omit', referrerPolicy: 'no-referrer', cache: 'no-store'
    }).then(function (r) {
      return r.text().then(function (txt) {
        var data = null; try { data = txt ? JSON.parse(txt) : null; } catch (e) { data = null; }
        if (!r.ok) {
          var err = new Error((data && data.error && data.error.message) || ('HTTP ' + r.status));
          err.status = r.status; err.code = data && data.error && data.error.status; throw err;
        }
        return data;
      });
    });
  }

  function rid() {
    var a = new Uint8Array(15), c = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789', s = '';
    (window.crypto || window.msCrypto).getRandomValues(a);
    for (var i = 0; i < a.length; i++) s += c[a[i] % 62];
    return s + Date.now().toString(36).slice(-5);
  }

  S.fs = {
    ready: READY,
    projectId: FB.projectId || '',
    enc: enc, encFields: encFields, dec: dec, decDoc: decDoc, rid: rid,
    docName: function (path) { return ROOT + '/' + path; },
    /* Cipta dokumen dengan cap masa pelayan pada medan tertentu */
    create: function (coll, id, data, serverTimeFields, token) {
      return req('POST', BASE + ':commit', {
        writes: [{
          update: { name: ROOT + '/' + coll + '/' + (id || rid()), fields: encFields(data) },
          currentDocument: { exists: false },
          updateTransforms: (serverTimeFields || []).map(function (f) { return { fieldPath: f, setToServerValue: 'REQUEST_TIME' }; })
        }]
      }, token);
    },
    /* Kemas kini medan tertentu sahaja (mask) */
    update: function (path, data, serverTimeFields, token) {
      return req('POST', BASE + ':commit', {
        writes: [{
          update: { name: ROOT + '/' + path, fields: encFields(data) },
          updateMask: { fieldPaths: Object.keys(data) },
          currentDocument: { exists: true },
          updateTransforms: (serverTimeFields || []).map(function (f) { return { fieldPath: f, setToServerValue: 'REQUEST_TIME' }; })
        }]
      }, token);
    },
    set: function (path, data, serverTimeFields, token) {
      return req('POST', BASE + ':commit', {
        writes: [{
          update: { name: ROOT + '/' + path, fields: encFields(data) },
          updateTransforms: (serverTimeFields || []).map(function (f) { return { fieldPath: f, setToServerValue: 'REQUEST_TIME' }; })
        }]
      }, token);
    },
    get: function (path, token) {
      return req('GET', BASE + '/' + enc1(path), null, token).then(decDoc).catch(function (e) { if (e.status === 404) return null; throw e; });
    },
    remove: function (path, token) { return req('DELETE', BASE + '/' + enc1(path), null, token); },
    query: function (sq, token) {
      return req('POST', BASE + ':runQuery', { structuredQuery: sq }, token).then(function (rows) {
        return (rows || []).filter(function (r) { return r.document; }).map(function (r) { return decDoc(r.document); });
      });
    },
    count: function (sq, token) {
      return req('POST', BASE + ':runAggregationQuery', { structuredAggregationQuery: { structuredQuery: sq, aggregations: [{ alias: 'n', count: {} }] } }, token).then(function (rows) {
        var r = (rows || [])[0]; return r && r.result ? Number(r.result.aggregateFields.n.integerValue) : 0;
      });
    }
  };
})();
