/* =========================================================
   Kebolehcapaian: saiz tulisan, kontras, pergerakan, bahasa,
   dan bacaan suara (Web Speech API terbina dalam pelayar).
   ========================================================= */
(function () {
  'use strict';
  var S = (window.SST = window.SST || {});

  S.applyPrefs = function () {
    var p = S.store.prefs();
    S.prefs = p;
    var html = document.documentElement;
    html.setAttribute('data-font', p.font || 'normal');
    html.setAttribute('data-contrast', p.contrast ? 'high' : 'normal');
    html.setAttribute('data-motion', p.motion ? 'reduce' : 'normal');
    html.setAttribute('lang', p.lang === 'en' ? 'en' : 'ms');
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', p.contrast ? '#000000' : '#0E6E68');
  };
  S.reducedMotion = function () {
    return (S.prefs && S.prefs.motion) || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  };

  /* ---------- Bacaan suara ---------- */
  var synth = window.speechSynthesis;
  var supported = !!(synth && window.SpeechSynthesisUtterance);
  var voices = [];
  function loadVoices() { if (supported) voices = synth.getVoices() || []; }
  if (supported) {
    loadVoices();
    if (typeof synth.onvoiceschanged !== 'undefined') synth.onvoiceschanged = loadVoices;
  }
  function pickVoice(lang) {
    if (!voices.length) loadVoices();
    var want = lang === 'en' ? ['en-GB', 'en-US', 'en'] : ['ms-MY', 'ms', 'id-ID', 'id'];
    for (var i = 0; i < want.length; i++) {
      for (var j = 0; j < voices.length; j++) {
        if ((voices[j].lang || '').toLowerCase().indexOf(want[i].toLowerCase()) === 0) return { voice: voices[j], exact: i < 2 };
      }
    }
    return { voice: null, exact: false };
  }
  /* Pecahkan teks kepada ayat pendek — elak pepijat Chrome bagi teks panjang */
  function chunks(text) {
    var parts = text.replace(/\s+/g, ' ').match(/[^.!?。]+[.!?。]?/g) || [text];
    var out = []; var buf = '';
    parts.forEach(function (p) {
      if ((buf + p).length > 220) { if (buf) out.push(buf); buf = p; } else { buf += p; }
    });
    if (buf.trim()) out.push(buf);
    return out;
  }

  var state = { speaking: false, onEnd: null };
  S.tts = {
    supported: supported,
    speak: function (text, onStatus) {
      if (!supported) { onStatus && onStatus('unsupported'); return; }
      S.tts.stop();
      var lang = S.lang();
      var pick = pickVoice(lang);
      var list = chunks(text);
      state.speaking = true;
      onStatus && onStatus(pick.exact || lang === 'en' ? 'reading' : 'noMalay');
      var i = 0;
      function next() {
        if (!state.speaking || i >= list.length) { state.speaking = false; onStatus && onStatus('done'); return; }
        var u = new SpeechSynthesisUtterance(list[i++]);
        u.lang = lang === 'en' ? 'en-GB' : (pick.voice ? pick.voice.lang : 'ms-MY');
        if (pick.voice) u.voice = pick.voice;
        u.rate = 0.92; u.pitch = 1;
        u.onend = next;
        u.onerror = function (ev) {
          var wasSpeaking = state.speaking; state.speaking = false;
          if (ev && (ev.error === 'interrupted' || ev.error === 'canceled')) { onStatus && onStatus('done'); return; }
          onStatus && onStatus(wasSpeaking ? 'error' : 'done');
        };
        synth.speak(u);
      }
      next();
    },
    stop: function () {
      state.speaking = false;
      if (supported) { try { synth.cancel(); } catch (e) { } }
    },
    isSpeaking: function () { return state.speaking; }
  };

  /* Teks untuk dibaca: kandungan #readable kecuali [data-tts-skip] */
  S.readableText = function (root) {
    if (!root) return '';
    var clone = root.cloneNode(true);
    Array.prototype.forEach.call(clone.querySelectorAll('[data-tts-skip], script, style, svg, button'), function (n) { n.remove(); });
    // Buka semua <details> supaya kandungan dibaca
    return (clone.innerText || clone.textContent || '').replace(/\n{2,}/g, '. ').replace(/\s+/g, ' ').trim();
  };

  /* ---------- Bunyi permainan (dimatikan secara lalai) ---------- */
  var actx = null;
  S.beep = function (ok) {
    if (!S.prefs || !S.prefs.sound) return;
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      var o = actx.createOscillator(); var gn = actx.createGain();
      o.type = 'sine'; o.frequency.value = ok ? 660 : 260;
      gn.gain.setValueAtTime(0.0001, actx.currentTime);
      gn.gain.exponentialRampToValueAtTime(0.15, actx.currentTime + 0.02);
      gn.gain.exponentialRampToValueAtTime(0.0001, actx.currentTime + 0.25);
      o.connect(gn); gn.connect(actx.destination); o.start(); o.stop(actx.currentTime + 0.27);
    } catch (e) { }
  };
})();
