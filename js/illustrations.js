/* =========================================================
   Ilustrasi & ikon SVG asli — Saya Sihat
   Semua grafik dilukis sendiri (tiada aset luar, tiada logo rasmi KKM).
   Reka bentuk oleh Dr Syaiful Aris (PKD Segamat)
   ========================================================= */
(function () {
  'use strict';
  var S = (window.SST = window.SST || {});

  /* ---- Laluan ikon garis (24×24) ---- */
  var P = {
    search: '<circle cx="11" cy="11" r="7"/><path d="m20.5 20.5-4.2-4.2"/>',
    book: '<path d="M2.5 4.5h6a3.5 3.5 0 0 1 3.5 3.5v12a2.6 2.6 0 0 0-2.6-2.6H2.5z"/><path d="M21.5 4.5h-6A3.5 3.5 0 0 0 12 8v12a2.6 2.6 0 0 1 2.6-2.6h6.9z"/>',
    game: '<rect x="2" y="6.5" width="20" height="11.5" rx="5.75"/><path d="M6.5 12.2h4M8.5 10.2v4"/><circle cx="15.3" cy="11.2" r="1.1"/><circle cx="17.8" cy="13.6" r="1.1"/>',
    pulse: '<path d="M19.3 13.8c1.4-1.5 2.7-3.2 2.7-5.3A5.4 5.4 0 0 0 16.6 3c-1.8 0-3.1.6-4.6 2.1C10.5 3.6 9.2 3 7.4 3A5.4 5.4 0 0 0 2 8.5c0 2.1 1.3 3.8 2.7 5.3L12 21z"/><path d="M3.5 12h4.6l1.6-3 2.3 6 1.7-3h6.6"/>',
    pill: '<path d="m10.6 20.4 9.8-9.8a4.9 4.9 0 0 0-7-7l-9.8 9.8a4.9 4.9 0 1 0 7 7z"/><path d="m8.6 8.6 7 7"/>',
    check: '<circle cx="12" cy="12" r="9.5"/><path d="m8 12.2 2.8 2.8 5.4-5.6"/>',
    siren: '<path d="M7 18v-6a5 5 0 0 1 10 0v6"/><path d="M4.5 21.5h15v-1.8a1.7 1.7 0 0 0-1.7-1.7H6.2a1.7 1.7 0 0 0-1.7 1.7z"/><path d="M12 2v1.5M3.2 6.2l1.1 1.1M20.8 6.2l-1.1 1.1M1.5 13h1.5M21 13h1.5M12 12v6"/>',
    clinic: '<path d="M3 21.5h18"/><path d="M5 21.5V8.5L12 4l7 4.5v13"/><path d="M12 9v5M9.5 11.5h5"/><path d="M10 21.5v-4h4v4"/>',
    bulb: '<path d="M15.2 14.2c.2-1 .7-1.7 1.5-2.5A5.8 5.8 0 1 0 6.3 8c0 1.4.5 2.6 1.6 3.7.7.7 1.2 1.5 1.4 2.5"/><path d="M9 18h6M10 21.5h4"/>',
    home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9v11.5h5V15h4v5.5h5V9"/>',
    sliders: '<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1.5 14h5M9.5 8h5M17.5 16h5"/>',
    volume: '<path d="M11 5 6 9H2.5v6H6l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.8 5.2a9.6 9.6 0 0 1 0 13.6"/>',
    stop: '<rect x="5" y="5" width="14" height="14" rx="2.5"/>',
    play: '<path d="M8 5.5v13l10.5-6.5z"/>',
    pause: '<rect x="6.5" y="5" width="3.6" height="14" rx="1.2"/><rect x="13.9" y="5" width="3.6" height="14" rx="1.2"/>',
    calc: '<rect x="5" y="2.5" width="14" height="19" rx="2.5"/><path d="M8.5 6.5h7v3h-7zM8.5 13h.01M12 13h.01M15.5 13h.01M8.5 16.5h.01M12 16.5h.01M15.5 16.5h.01"/>',
    phone: '<path d="M21.7 16.8v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 2.2 4.5 2 2 0 0 1 4.2 2.3h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.2 10.1a16 16 0 0 0 5.7 5.7l1.2-1.2a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>',
    arrowLeft: '<path d="M19 12H5M11.5 5.5 5 12l6.5 6.5"/>',
    arrowRight: '<path d="M5 12h14M12.5 5.5 19 12l-6.5 6.5"/>',
    chev: '<path d="m9 5.5 6.5 6.5L9 18.5"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    award: '<circle cx="12" cy="8.5" r="6"/><path d="M8.6 13.5 7 22l5-3 5 3-1.6-8.5"/>',
    star: '<path d="m12 2.8 2.9 5.9 6.4.9-4.7 4.6 1.1 6.4L12 17.6l-5.7 3 1.1-6.4L2.7 9.6l6.4-.9z"/>',
    refresh: '<path d="M3 12a9 9 0 0 1 15.4-6.4L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15.4 6.4L3 16"/><path d="M8 16H3v5"/>',
    text: '<path d="M4 20 9.5 5h1L16 20M6.2 14.5h7.6"/><path d="M15.5 20l3-8h.5l3 8M16.4 17.5h4.2"/>',
    contrast: '<circle cx="12" cy="12" r="9.5"/><path d="M12 2.5v19A9.5 9.5 0 0 0 12 2.5z" fill="currentColor"/>',
    globe: '<circle cx="12" cy="12" r="9.5"/><path d="M2.5 12h19M12 2.5c2.6 2.6 3.9 5.8 3.9 9.5s-1.3 6.9-3.9 9.5c-2.6-2.6-3.9-5.8-3.9-9.5S9.4 5.1 12 2.5z"/>',
    info: '<circle cx="12" cy="12" r="9.5"/><path d="M12 11v6M12 7.5h.01"/>',
    shield: '<path d="M12 21.5s8-3.6 8-10V5.2L12 2.5 4 5.2v6.3c0 6.4 8 10 8 10z"/><path d="m8.7 11.8 2.3 2.3 4.4-4.5"/>',
    trash: '<path d="M3.5 6h17M9 6V3.8h6V6M18.5 6l-1 14.2a1.6 1.6 0 0 1-1.6 1.5H8.1a1.6 1.6 0 0 1-1.6-1.5L5.5 6M10 10.5v7M14 10.5v7"/>',
    printer: '<path d="M6 9V2.5h12V9"/><rect x="2.5" y="9" width="19" height="8" rx="2"/><path d="M6 14h12v7.5H6z"/>',
    qr: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM18 18h3v3h-3zM14 20h1.5M20 14v1.5"/>',
    clock: '<circle cx="12" cy="12" r="9.5"/><path d="M12 6.5V12l3.5 2"/>',
    drop: '<path d="M12 2.8s6.5 7 6.5 11.7a6.5 6.5 0 0 1-13 0C5.5 9.8 12 2.8 12 2.8z"/>',
    thermo: '<path d="M14 14.8V4.5a2 2 0 0 0-4 0v10.3a4 4 0 1 0 4 0z"/><path d="M12 9v7.5"/>',
    scale: '<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M8 9.5a6 6 0 0 1 8 0L13.5 13h-3z"/>',
    ruler: '<path d="M3.5 16.5 16.5 3.5l4 4-13 13z"/><path d="m7.5 12.5 2 2M10.5 9.5l2 2M13.5 6.5l2 2"/>',
    lungs: '<path d="M12 3.5v8.5M12 9.5c-1.4 1.6-3 2.4-3 2.4"/><path d="M12 9.5c1.4 1.6 3 2.4 3 2.4"/><path d="M8.5 6.5C5.2 7.2 2.8 12 2.8 17.2c0 1.8 1.2 3 3 2.9 2.2-.1 4.7-1.4 4.7-4.2V8.4c0-1.2-.9-2.1-2-1.9zM15.5 6.5c3.3.7 5.7 5.5 5.7 10.7 0 1.8-1.2 3-3 2.9-2.2-.1-4.7-1.4-4.7-4.2V8.4c0-1.2.9-2.1 2-1.9z"/>',
    brain: '<path d="M9.5 3.5a3 3 0 0 0-3 2.6 3 3 0 0 0-2.3 4.6 3.3 3.3 0 0 0 .6 5.4A3.2 3.2 0 0 0 9.5 20a2.5 2.5 0 0 0 2.5-2.5V5.8a2.4 2.4 0 0 0-2.5-2.3zM14.5 3.5a3 3 0 0 1 3 2.6 3 3 0 0 1 2.3 4.6 3.3 3.3 0 0 1-.6 5.4 3.2 3.2 0 0 1-4.7 3.9 2.5 2.5 0 0 1-2.5-2.5"/>',
    baby: '<circle cx="12" cy="8.5" r="5.5"/><path d="M10 8h.01M14 8h.01M10.2 10.6c1 .8 2.6.8 3.6 0"/><path d="M6.5 21.5c0-3.4 2.5-5.5 5.5-5.5s5.5 2.1 5.5 5.5"/><path d="M12 3c-.8-.6-1-1.4-.3-2"/>',
    tooth: '<path d="M7.4 3.2c1.5-.5 2.9.3 4.6.3s3.1-.8 4.6-.3c2.4.8 3.4 3.6 2.6 6.4-.6 2-1.1 3.7-1.4 6.2-.3 2.5-.8 5.2-2.2 5.2-1.6 0-1.4-3.6-3.6-3.6s-2 3.6-3.6 3.6c-1.4 0-1.9-2.7-2.2-5.2-.3-2.5-.8-4.2-1.4-6.2-.8-2.8.2-5.6 2.6-6.4z"/>',
    factory: '<path d="M2.5 21.5V10l6 3.5V10l6 3.5V6.5h3v-4h2.5v19z"/><path d="M6 17.5h1.5M10.5 17.5H12M15 17.5h1.5"/>',
    virus: '<circle cx="12" cy="12" r="5.5"/><path d="M12 2.5v4M12 17.5v4M2.5 12h4M17.5 12h4M5.3 5.3l2.8 2.8M15.9 15.9l2.8 2.8M18.7 5.3l-2.8 2.8M8.1 15.9l-2.8 2.8"/><circle cx="10.5" cy="10.8" r=".9"/><circle cx="13.6" cy="13.2" r=".9"/>',
    heart: '<path d="M19.3 13.8c1.4-1.5 2.7-3.2 2.7-5.3A5.4 5.4 0 0 0 16.6 3c-1.8 0-3.1.6-4.6 2.1C10.5 3.6 9.2 3 7.4 3A5.4 5.4 0 0 0 2 8.5c0 2.1 1.3 3.8 2.7 5.3L12 21z"/>',
    smile: '<circle cx="12" cy="12" r="9.5"/><path d="M8.2 14.2a5 5 0 0 0 7.6 0M9 9.5h.01M15 9.5h.01"/>',
    leaf: '<path d="M11 20.5A7.5 7.5 0 0 1 4 13c0-6.5 5.5-9.5 16-10 .3 9.6-3.4 17.5-9 17.5z"/><path d="M3 21.5c3.5-5.5 7-8.5 11-10.5"/>',
    hand: '<path d="M18 11.5V6.2a1.7 1.7 0 0 0-3.4 0V11M14.6 10.5V4.2a1.7 1.7 0 0 0-3.4 0v6.3M11.2 10.5V5.7a1.7 1.7 0 0 0-3.4 0v8.8"/><path d="M18 9.2a1.7 1.7 0 0 1 3.4 0v4.8a8 8 0 0 1-8 8h-1.8a8 8 0 0 1-5.7-2.4l-3.2-3.3a1.7 1.7 0 0 1 2.4-2.4l2.7 2.6"/>',
    utensils: '<path d="M4 2.5v7a3 3 0 0 0 3 3v9M10 2.5v7a3 3 0 0 1-3 3M7 2.5v5"/><path d="M20 15.5V2.5a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3zm0 0v6"/>',
    bug: '<path d="M12 7.5c-2.8 0-4.5 2.4-4.5 5.6S9.2 20.5 12 20.5s4.5-4.2 4.5-7.4S14.8 7.5 12 7.5z"/><path d="M12 7.5V20M9.2 5.2 10.5 7.5M14.8 5.2 13.5 7.5M3.5 9.5l4 2M20.5 9.5l-4 2M3.5 15h4M20.5 15h-4M4.5 20l3.5-2.5M19.5 20 16 17.5"/>',
    users: '<circle cx="9" cy="7.5" r="3.5"/><path d="M2.5 20.5c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6"/><circle cx="17.2" cy="8.5" r="2.7"/><path d="M16 14.6c3.1-.4 5.5 1.8 5.5 5"/>',
    elder: '<circle cx="10" cy="4.5" r="2.5"/><path d="M10 7.5v6.5l-2.5 7.5M10 14l3 7.5M10 9.5l-3.5 3M10 9.5l4 2.5M17 12v9.5M14 11.5c0-1.5 1.3-2.5 3-2.5"/>',
    pregnant: '<circle cx="11" cy="4.5" r="2.5"/><path d="M11 7.5c-1.6 0-2.5 1.4-2.5 3.2V14l1 7.5h4.5l.5-4.5c2.3-.4 3.5-2 3.5-3.8 0-2.2-1.7-3.7-3.8-3.7h-.7c-.4-1.2-1.3-2-2.5-2z"/>',
    ear: '<path d="M6 8.5a6 6 0 0 1 12 0c0 3.2-2.5 4.4-3.5 6-.9 1.5-.7 3.3-1.8 4.9A3.4 3.4 0 0 1 7 18.4"/><path d="M15 8.6a3 3 0 0 0-6 0c0 1.2.8 1.8 1.5 2.4"/>',
    sun: '<circle cx="12" cy="12" r="4.5"/><path d="M12 1.8v2.4M12 19.8v2.4M1.8 12h2.4M19.8 12h2.4M4.8 4.8l1.7 1.7M17.5 17.5l1.7 1.7M19.2 4.8l-1.7 1.7M6.5 17.5l-1.7 1.7"/>',
    water: '<path d="M7 3.5h10l-1.5 17.8a1.4 1.4 0 0 1-1.4 1.2H9.9a1.4 1.4 0 0 1-1.4-1.2z"/><path d="M7.5 9c1.6-.8 3.1-.8 4.5 0s2.9.8 4.5 0"/>',
    bed: '<path d="M2.5 19.5V5M2.5 15h19v4.5M21.5 15v-3a3 3 0 0 0-3-3h-8v6"/><circle cx="6.5" cy="11.5" r="2"/>',
    run: '<circle cx="14.5" cy="4" r="2"/><path d="m6.5 21 3.5-5 3 2 1-5.5 3.5 3H20"/><path d="M8 11.5l2.5-3.5h4l1 5"/><path d="M13 18.5 10 16"/>',
    syringe: '<path d="m18 2.5 3.5 3.5M16 4.5l3.5 3.5M17.7 6.3 8.5 15.5l-2.5.5.5-2.5 9.2-9.2"/><path d="m11 9 1.5 1.5M8.8 11.2l1.5 1.5M6 16l-3.5 3.5"/>',
    inhaler: '<path d="M9.5 2.5h4l1 7H8.5z"/><path d="M7.5 9.5h9a1 1 0 0 1 1 1V19a2.5 2.5 0 0 1-2.5 2.5h-5A2.5 2.5 0 0 1 7.5 19z"/><path d="M11 21.5v-5h5"/>',
    bandage: '<rect x="2.5" y="8" width="19" height="8" rx="4" transform="rotate(-45 12 12)"/><path d="M10.5 10.5h.01M13.5 13.5h.01M13.5 10.5h.01M10.5 13.5h.01"/>',
    calendar: '<rect x="3" y="4.5" width="18" height="17" rx="2.5"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4M8 14h2M14 14h2M8 17.5h2"/>',
    clipboard: '<rect x="5" y="4" width="14" height="17.5" rx="2"/><path d="M9 4V2.5h6V4M8.5 10.5h7M8.5 14h7M8.5 17.5h4"/>',
    cigarette: '<path d="M2.5 15h15v4h-15zM19.5 15v4M21.5 15v4"/><path d="M17 11.5c0-2 2-2 2-4s-2-2-2-4M20.5 11.5c0-2 1.5-2 1.5-4"/>',
    apple: '<path d="M12 7.5c-1.5-1-5.5-1.5-7 2s.3 9.6 3.5 11.5c1.3.8 2.4.3 3.5-.2 1.1.5 2.2 1 3.5.2 3.2-1.9 5-8 3.5-11.5s-5.5-3-7-2z"/><path d="M12 7.5c0-2 .8-3.5 2.5-4.5"/>',
    medkit: '<rect x="2.5" y="6.5" width="19" height="14" rx="2.5"/><path d="M8.5 6.5V4.5a1.5 1.5 0 0 1 1.5-1.5h4a1.5 1.5 0 0 1 1.5 1.5v2M12 10v7M8.5 13.5h7"/>',
    eye: '<path d="M1.8 12S5.5 5 12 5s10.2 7 10.2 7-3.7 7-10.2 7S1.8 12 1.8 12z"/><circle cx="12" cy="12" r="3"/>',
    lock: '<rect x="4.5" y="10.5" width="15" height="11" rx="2.5"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/>',
    target: '<circle cx="12" cy="12" r="9.5"/><circle cx="12" cy="12" r="5.5"/><circle cx="12" cy="12" r="1.5"/>',
    wheel: '<circle cx="12" cy="12" r="9.5"/><circle cx="12" cy="12" r="2"/><path d="M12 2.5V10M12 14v7.5M2.5 12H10M14 12h7.5M5.3 5.3l5.3 5.3M13.4 13.4l5.3 5.3M18.7 5.3l-5.3 5.3M10.6 13.4l-5.3 5.3"/>',
    detective: '<circle cx="10" cy="10" r="6.5"/><path d="m20.5 20.5-5.6-5.6"/><path d="M7.5 9.5a2.8 2.8 0 0 1 2.5-2"/>',
    puzzle: '<path d="M4 7.5h3.2a2 2 0 1 1 3.6 0H14v3.2a2 2 0 1 1 0 3.6V17.5H10.8a2 2 0 1 0-3.6 0H4v-3.2a2 2 0 1 0 0-3.6z"/><path d="M14 10.5h3.5V20H14"/>',
    timer: '<circle cx="12" cy="13.5" r="8"/><path d="M12 9.5v4l2.5 1.5M9.5 2.5h5M19 6l1.5-1.5"/>',
    face: '<circle cx="12" cy="12" r="9.5"/><path d="M8.5 10h.01M15.5 10h.01M8 15.5c1.8 1.2 4.5 1.4 8-.5"/>',
    mosquito: '<ellipse cx="12" cy="13" rx="2.2" ry="5"/><circle cx="12" cy="6.5" r="1.8"/><path d="M12 4.8 12 2M10 11 4 7.5M14 11l6-3.5M10.2 14.5 5 17.5M13.8 14.5l5 3M10.5 17l-2.5 4M13.5 17l2.5 4"/>',
    plate: '<circle cx="12" cy="12" r="9.5"/><circle cx="12" cy="12" r="6.5"/><path d="M12 5.5v13M12 12h6.5"/>',
    wash: '<path d="M7 3.5v3M17 3.5v3M5 6.5h14"/><path d="M8 12c0-1.7 1.8-3 4-3s4 1.3 4 3v8.5H8z"/><path d="M12 14v3"/>',
    chat: '<path d="M21 12a8.5 8.5 0 0 1-12.4 7.6L3 21l1.4-5.1A8.5 8.5 0 1 1 21 12z"/><path d="M8 11h.01M12 11h.01M16 11h.01"/>',
    mail: '<rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="m3 6.5 9 6.5 9-6.5"/>',
    kidney: '<path d="M8 3.5C4.5 3.5 2.5 7.2 2.5 11s1.7 9.5 6 9.5c2.5 0 3-2 3-4 0-1.5-1.5-2.3-1.5-4.5s1.5-3 1.5-4.5S10.8 3.5 8 3.5zM16 3.5c3.5 0 5.5 3.7 5.5 7.5s-1.7 9.5-6 9.5c-2.5 0-3-2-3-4 0-1.5 1.5-2.3 1.5-4.5s-1.5-3-1.5-4.5S13.2 3.5 16 3.5z"/>',
    bone: '<path d="M17 10c1.7-.3 3.4-1.5 3.4-3.3a2.5 2.5 0 0 0-4.6-1.3 2.5 2.5 0 0 0-4.4 2L7.5 11.3A2.5 2.5 0 0 0 5.4 15.6 2.5 2.5 0 0 0 4 20a2.5 2.5 0 0 0 4.6-1.3 2.5 2.5 0 0 0 4.4-2l3.9-3.9z"/>',
    gout: '<path d="M7 21.5c-2 0-3.5-1.3-3.5-3s1-3 3-3.5l5-1.5V3.5h5v10.5c3 .5 4.5 2.4 4.5 4.5 0 1.7-1.4 3-3.5 3z"/><path d="M16 17.5h.01"/>',
    hearing: '<path d="M6 8.5a6 6 0 0 1 12 0c0 3.2-2.5 4.4-3.5 6-.9 1.5-.7 3.3-1.8 4.9A3.4 3.4 0 0 1 7 18.4"/><path d="M19.5 3.5l2 2M21.5 3.5l-2 2"/>',
    flask: '<path d="M9 2.5h6M10 2.5v6L4 19a1.8 1.8 0 0 0 1.6 2.5h12.8A1.8 1.8 0 0 0 20 19L14 8.5v-6"/><path d="M6.5 15h11"/>',
    desk: '<path d="M2.5 9.5h19M4.5 9.5v12M19.5 9.5v12"/><rect x="8" y="2.5" width="8" height="5" rx="1"/><path d="M12 7.5v2"/>',
    family: '<circle cx="7" cy="5" r="2.2"/><circle cx="17" cy="5" r="2.2"/><circle cx="12" cy="11" r="1.8"/><path d="M3.5 21v-7.5a3.5 3.5 0 0 1 7 0M13.5 13.5a3.5 3.5 0 0 1 7 0V21M9.5 21v-4a2.5 2.5 0 0 1 5 0v4"/>',
    trophy: '<path d="M7 3.5h10v5a5 5 0 0 1-10 0z"/><path d="M7 5.5H3.5v1.5A3.5 3.5 0 0 0 7 10.5M17 5.5h3.5v1.5a3.5 3.5 0 0 1-3.5 3.5M12 13.5v4M8 21.5h8M9 17.5h6v4H9z"/>',
    flower: '<circle cx="12" cy="9" r="2.6"/><path d="M12 6.4c0-2.6 1.3-3.9 2.6-3.9s2.3 1.6 1.3 3.4M14.6 8.2c2.4-.9 4.1-.3 4.4 1s-.9 2.6-2.9 2.6M14.4 10.8c1.5 2 1.5 3.8.4 4.5s-2.6-.1-3.2-2M9.6 10.8c-1.5 2-1.5 3.8-.4 4.5s2.6-.1 3.2-2M9.4 8.2c-2.4-.9-4.1-.3-4.4 1s.9 2.6 2.9 2.6M12 6.4C12 3.8 10.7 2.5 9.4 2.5S7.1 4.1 8.1 5.9M12 13v9M12 18c-2.5-.2-4-1.5-4.5-3.5 2.3 0 3.8 1.2 4.5 3.5z"/>',
    sprout: '<path d="M12 21v-9"/><path d="M12 12C12 7.5 9 5 4.5 5c0 4.5 3 7 7.5 7zM12 14c0-4 2.6-6.5 7-6.5 0 4-2.6 6.5-7 6.5z"/><path d="M7 21h10"/>',
    medal: '<circle cx="12" cy="15" r="6"/><path d="M8.5 10 6 2.5h4l2 5 2-5h4L15.5 10"/><path d="m12 12.3.9 1.8 2 .3-1.5 1.4.4 2-1.8-1-1.8 1 .4-2-1.5-1.4 2-.3z"/>',
    chart: '<path d="M4 20h16"/><rect x="5.5" y="11" width="3" height="7" rx="1"/><rect x="10.5" y="6" width="3" height="12" rx="1"/><rect x="15.5" y="9" width="3" height="9" rx="1"/>',
    megaphone: '<path d="M4 10v4a1 1 0 0 0 1 1h2l8 4V5L7 9H5a1 1 0 0 0-1 1z"/><path d="M18.5 9.5a3.5 3.5 0 0 1 0 5"/><path d="M8 15l1.2 4.2a1 1 0 0 0 1 .8H11"/>',
    logout: '<path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4"/><path d="M10 16l-4-4 4-4"/><path d="M6 12h10"/>',
    key: '<circle cx="7.5" cy="15.5" r="4"/><path d="M10.4 12.6 20 3"/><path d="M16.5 6.5l3 3"/><path d="M13.8 9.2l2.4 2.4"/>',
    external: '<path d="M14 4h6v6"/><path d="M20 4 11 13"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
    share: '<path d="M12 3v12"/><path d="M8 7l4-4 4 4"/><path d="M5.5 11v8a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2v-8"/>',
    dots: '<circle cx="5" cy="12" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="19" cy="12" r="1.4"/>',
    dotsV: '<circle cx="12" cy="5" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="12" cy="19" r="1.4"/>',
    download: '<path d="M12 3v12"/><path d="M7 10l5 5 5-5"/><path d="M5 21h14"/>',
    plusSquare: '<rect x="3.5" y="3.5" width="17" height="17" rx="4"/><path d="M12 8v8M8 12h8"/>',
    mobile: '<rect x="6.5" y="2.5" width="11" height="19" rx="2.5"/><path d="M10.5 18.5h3"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M14 6l4 4"/>',
    copy: '<rect x="8" y="8" width="13" height="13" rx="2.5"/><path d="M16 8V5.5A2.5 2.5 0 0 0 13.5 3h-8A2.5 2.5 0 0 0 3 5.5v8A2.5 2.5 0 0 0 5.5 16H8"/>'
  };
  S.ICON_PATHS = P;

  S.icon = function (name, extra) {
    var p = P[name] || P.info;
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"' + (extra ? ' ' + extra : '') + '>' + p + '</svg>';
  };

  /* ---- Palet ton ---- */
  var TONES = {
    teal:   { bg: '#D7EFEC', mid: '#11807A', ink: '#0A5C57', acc: '#F28C28' },
    orange: { bg: '#FFE6CC', mid: '#F28C28', ink: '#8A4300', acc: '#11807A' },
    blue:   { bg: '#DCEBFA', mid: '#3B7FC4', ink: '#164A85', acc: '#F28C28' },
    purple: { bg: '#EDE5FA', mid: '#7E57C2', ink: '#4D2A8C', acc: '#F28C28' },
    green:  { bg: '#DDF3E3', mid: '#2E9150', ink: '#17602D', acc: '#F28C28' },
    red:    { bg: '#FBE3E1', mid: '#D9473D', ink: '#8E1B15', acc: '#F2B705' },
    yellow: { bg: '#FFF4CC', mid: '#E0A800', ink: '#6B4B00', acc: '#11807A' }
  };
  S.TONES = TONES;

  /* ---- Ikon 3D (Microsoft Fluent Emoji 3D, lesen MIT) ----
     Fail di assets/3d/<kunci>.webp. Imej hiasan sahaja (alt kosong). */
  var A3D = {
    search: 'search', book: 'books', game: 'game', pulse: 'stethoscope', pill: 'pill', clinic: 'hospital', bulb: 'bulb',
    award: 'trophy', sliders: 'gear', mobile: 'phone', heart: 'heart', virus: 'microbe', baby: 'baby', brain: 'brain',
    elder: 'older', tooth: 'tooth', factory: 'factory', drop: 'blood', sun: 'sun', lungs: 'lungs', water: 'droplet',
    utensils: 'plate', shield: 'shield', hand: 'hand', family: 'users', scale: 'scale', ruler: 'ruler', thermo: 'thermo',
    users: 'users', syringe: 'syringe', run: 'run', clipboard: 'clipboard', check: 'check', mosquito: 'mosquito',
    flower: 'hibiscus', plate: 'plate', puzzle: 'puzzle', wheel: 'wheel', timer: 'stopwatch', detective: 'detective',
    apple: 'salad', siren: 'ambulance', megaphone: 'megaphone', bell: 'bell', lock: 'lockkey', chart: 'barchart',
    calendar: 'calendar', star: 'star', medal: 'medal', sprout: 'seedling', key: 'key', user: 'bust'
  };
  S.A3D = A3D;
  /* Ikon 3D mengikut kunci fail (cth. 'hospital') atau nama ikon aplikasi (cth. 'clinic') */
  S.img3d = function (key, size, cls) {
    var f = A3D[key] || key;
    return '<img class="i3d' + (cls ? ' ' + cls : '') + '" src="assets/3d/' + f + '.webp" alt="" width="' + (size || 64) + '" height="' + (size || 64) + '" decoding="async" draggable="false">';
  };
  S.has3d = function (name) { return !!A3D[name]; };

  /* ---- Ilustrasi “spot” untuk kepala halaman ---- */
  S.spot = function (name, tone) {
    if (A3D[name]) return '<span class="spot3d spot3d--' + (TONES[tone] ? tone : 'teal') + '" aria-hidden="true">' + S.img3d(name, 120) + '</span>';
    return S.spotSvg(name, tone);
  };
  S.spotSvg = function (name, tone) {
    var c = TONES[tone] || TONES.teal;
    return '<svg viewBox="0 0 140 112" aria-hidden="true" focusable="false">' +
      '<path d="M18 34C26 10 66 2 94 10s46 28 40 58-34 40-64 38S6 92 8 66s2-22 10-32z" fill="' + c.bg + '"/>' +
      '<circle cx="118" cy="20" r="7" fill="' + c.acc + '" opacity=".85"/>' +
      '<circle cx="26" cy="20" r="3.5" fill="' + c.mid + '"/>' +
      '<path d="M18 90l5 5m0-5-5 5" stroke="' + c.mid + '" stroke-width="2.6" stroke-linecap="round"/>' +
      '<path d="M122 86h10m-5-5v10" stroke="' + c.acc + '" stroke-width="2.6" stroke-linecap="round"/>' +
      '<rect x="36" y="22" width="68" height="68" rx="20" fill="#fff" stroke="' + c.mid + '" stroke-width="3"/>' +
      '<rect x="44" y="84" width="52" height="8" rx="4" fill="' + c.mid + '" opacity=".25"/>' +
      '<g transform="translate(46 32) scale(2)" fill="none" stroke="' + c.ink + '" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' + (P[name] || P.info) + '</g>' +
      '</svg>';
  };

  /* ---- Pingat lencana ---- */
  S.medal = function (name, tone) {
    var c = TONES[tone] || TONES.teal;
    return '<svg viewBox="0 0 100 112" aria-hidden="true" focusable="false">' +
      '<path d="M32 66 22 106l15-7 8 12 6-35z" fill="' + c.acc + '"/>' +
      '<path d="M68 66l10 40-15-7-8 12-6-35z" fill="' + c.acc + '"/>' +
      '<path d="M32 66 22 106l15-7z" fill="#000" opacity=".12"/>' +
      '<circle cx="50" cy="46" r="40" fill="' + c.mid + '"/>' +
      '<circle cx="50" cy="46" r="40" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="3" stroke-dasharray="3 6"/>' +
      '<circle cx="50" cy="46" r="30" fill="#fff"/>' +
      '<circle cx="50" cy="46" r="30" fill="' + c.bg + '" opacity=".55"/>' +
      '<g transform="translate(32 28) scale(1.5)" fill="none" stroke="' + c.ink + '" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + (P[name] || P.star) + '</g>' +
      '<path d="M24 22a32 32 0 0 1 14-10" stroke="#fff" stroke-opacity=".7" stroke-width="4" stroke-linecap="round" fill="none"/>' +
      '</svg>';
  };

  /* ---- Logo aplikasi ---- */
  S.logo = function () {
    return '<svg viewBox="0 0 64 64" aria-hidden="true" focusable="false">' +
      '<rect x="2" y="2" width="60" height="60" rx="16" fill="#0E6E68"/>' +
      '<path d="M44.5 37.5c3-3.1 6-6.6 6-11.2A10.8 10.8 0 0 0 39.7 15.5c-3.4 0-5.8 1.1-8.7 4-2.9-2.9-5.3-4-8.7-4A10.8 10.8 0 0 0 11.5 26.3c0 4.6 3 8.1 6 11.2L31 50.5z" fill="#fff"/>' +
      '<path d="M14 29.5h8.5l3-5.5 4.5 11 3-6h6" fill="none" stroke="#0E6E68" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<circle cx="47" cy="46" r="11" fill="#F28C28" stroke="#fff" stroke-width="3"/>' +
      '<path d="M47 40.5V46l3.5 2.2" fill="none" stroke="#2B1600" stroke-width="2.6" stroke-linecap="round"/>' +
      '</svg>';
  };

  /* ---- Ilustrasi utama: menunggu giliran di klinik ---- */
  /* ---- Ilustrasi utama 3D: klinik dikelilingi objek kesihatan ---- */
  S.heroArt = function (label) {
    var o = [['stethoscope', 'o1'], ['pill', 'o2'], ['apple', 'o3'], ['heart', 'o4'], ['syringe', 'o5'], ['sparkles', 'o6']];
    return '<div class="scene3d" role="img" aria-label="' + (label || 'Ilustrasi 3D: Klinik Kesihatan dikelilingi stetoskop, ubat, epal dan jantung') + '">' +
      '<span class="scene3d__glow"></span><span class="scene3d__disc"></span>' +
      S.img3d('hospital', 220, 'scene3d__main') +
      o.map(function (x) { return S.img3d(x[0], 96, 'scene3d__o scene3d__' + x[1]); }).join('') +
      '</div>';
  };

  /* Ilustrasi 2D asal (simpanan) */
  S.heroArtSvg = function () {
    return '<svg viewBox="0 0 400 236" role="img" aria-label="Ilustrasi: pakcik dan makcik belajar kesihatan melalui telefon sambil menunggu giliran di Klinik Kesihatan" focusable="false">' +
      '<path d="M30 70C48 18 150 6 206 30s124 4 160 40 26 128-34 146-232 18-282-14S12 120 30 70z" fill="#E3F3F0"/>' +
      '<circle cx="352" cy="36" r="14" fill="#FFD9A8"/>' +
      // bangunan klinik
      '<g>' +
      '<rect x="228" y="78" width="146" height="122" rx="8" fill="#fff" stroke="#0A5C57" stroke-width="3"/>' +
      '<rect x="220" y="62" width="162" height="26" rx="8" fill="#0E6E68"/>' +
      '<text x="301" y="80" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="11" font-weight="700" fill="#fff" letter-spacing=".6">KLINIK KESIHATAN</text>' +
      '<circle cx="301" cy="112" r="15" fill="#E3F3F0" stroke="#0E6E68" stroke-width="2.5"/>' +
      '<path d="M297 102.5h8v5.5h5.5v8H305v5.5h-8V116h-5.5v-8h5.5z" fill="#0E6E68"/>' +
      '<rect x="242" y="134" width="32" height="25" rx="4" fill="#DCEBFA" stroke="#0A5C57" stroke-width="2"/>' +
      '<path d="M258 134v25M242 146.5h32" stroke="#0A5C57" stroke-width="1.6"/>' +
      '<rect x="328" y="134" width="32" height="25" rx="4" fill="#DCEBFA" stroke="#0A5C57" stroke-width="2"/>' +
      '<path d="M344 134v25M328 146.5h32" stroke="#0A5C57" stroke-width="1.6"/>' +
      '<rect x="286" y="148" width="30" height="52" rx="4" fill="#BFE1F7" stroke="#0A5C57" stroke-width="2"/>' +
      '<path d="M301 148v52" stroke="#0A5C57" stroke-width="1.6"/>' +
      '<circle cx="296" cy="176" r="1.8" fill="#0A5C57"/><circle cx="306" cy="176" r="1.8" fill="#0A5C57"/>' +
      '</g>' +
      // paparan giliran
      '<g>' +
      '<rect x="34" y="30" width="104" height="50" rx="11" fill="#132B29"/>' +
      '<rect x="40" y="36" width="92" height="38" rx="7" fill="#1E3B38"/>' +
      '<text x="86" y="50" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="9" font-weight="700" fill="#9FD9D2" letter-spacing="1.5">GILIRAN</text>' +
      '<text x="86" y="69" text-anchor="middle" font-family="Courier New,monospace" font-size="19" font-weight="700" fill="#F28C28">1024</text>' +
      '</g>' +
      // lantai
      '<rect x="16" y="199" width="372" height="11" rx="5.5" fill="#C9E3DF"/>' +
      // pokok pasu
      '<g>' +
      '<path d="M190 178h30l-4 21h-22z" fill="#F28C28"/>' +
      '<ellipse cx="198" cy="164" rx="7" ry="16" fill="#2E9150" transform="rotate(-20 198 164)"/>' +
      '<ellipse cx="212" cy="162" rx="7" ry="17" fill="#3FAE62" transform="rotate(18 212 162)"/>' +
      '<ellipse cx="205" cy="156" rx="6" ry="18" fill="#2E9150"/>' +
      '</g>' +
      // bangku
      '<rect x="30" y="126" width="152" height="9" rx="4.5" fill="#11807A"/>' +
      '<rect x="40" y="135" width="6" height="34" fill="#0A5C57"/><rect x="166" y="135" width="6" height="34" fill="#0A5C57"/>' +
      // makcik
      '<g>' +
      '<path d="M62 132c0-10 8-16 18-16s18 6 18 16l3 38H59z" fill="#F28C28"/>' +
      '<path d="M58 168h46l2 30H56z" fill="#C15F0F"/>' +
      '<path d="M57 197h20v4H54zM83 197h20l3 4H83z" fill="#132B29"/>' +
      '<path d="M63 101c0-12 8-20 17-20s17 8 17 20c0 6-1 11-3 15l6 14c-5 4-35 4-40 0l6-14c-2-4-3-9-3-15z" fill="#3B7FC4"/>' +
      '<ellipse cx="80" cy="101" rx="10.5" ry="12.5" fill="#EDBB92"/>' +
      '<path d="M74 99.5c1.3 1.2 2.7 1.2 4 0M82 99.5c1.3 1.2 2.7 1.2 4 0" stroke="#3A2416" stroke-width="1.6" fill="none" stroke-linecap="round"/>' +
      '<path d="M76.5 106c2.2 1.8 5 1.8 7 0" stroke="#B5543C" stroke-width="1.8" fill="none" stroke-linecap="round"/>' +
      '<circle cx="73.5" cy="104" r="2" fill="#F2A08A" opacity=".7"/><circle cx="86.5" cy="104" r="2" fill="#F2A08A" opacity=".7"/>' +
      '<path d="M66 134c4 8 10 13 16 14" stroke="#F28C28" stroke-width="8" stroke-linecap="round" fill="none"/>' +
      '<path d="M96 134c-2 8-6 12-12 14" stroke="#E07A18" stroke-width="8" stroke-linecap="round" fill="none"/>' +
      '<rect x="78" y="134" width="14" height="22" rx="3" fill="#132B29" transform="rotate(-12 85 145)"/>' +
      '<rect x="80" y="137" width="10" height="15" rx="1.5" fill="#7FE0D3" transform="rotate(-12 85 145)"/>' +
      '<circle cx="82" cy="149" r="4" fill="#EDBB92"/><circle cx="90" cy="148" r="4" fill="#EDBB92"/>' +
      '</g>' +
      // pakcik
      '<g>' +
      '<path d="M120 132c0-10 8-16 18-16s18 6 18 16l2 36h-40z" fill="#1F5FA8"/>' +
      '<path d="M120 130h36" stroke="#164A85" stroke-width="2"/>' +
      '<path d="M134 117l4 7 4-7" fill="#fff"/>' +
      '<path d="M119 166h40l-4 4h-13l-2 27h-6l-1-23h-4l-2 23h-6z" fill="#3E4A4A"/>' +
      '<path d="M120 164h38v8h-38z" fill="#3E4A4A"/>' +
      '<path d="M118 163h40v10h-40z" fill="#3E4A4A"/>' +
      '<path d="M126 197h14v4h-16zM142 197h14l2 4h-16z" fill="#132B29"/>' +
      '<ellipse cx="138" cy="100" rx="11" ry="13" fill="#C98E64"/>' +
      '<rect x="126" y="80" width="24" height="12" rx="2.5" fill="#1D1D1D"/>' +
      '<rect x="126" y="88" width="24" height="3" fill="#3A3A3A"/>' +
      '<path d="M132 98.5c1.2 1 2.6 1 3.8 0M140.2 98.5c1.2 1 2.6 1 3.8 0" stroke="#2A170C" stroke-width="1.6" fill="none" stroke-linecap="round"/>' +
      '<path d="M132.5 105c3.4-1.6 7.6-1.6 11 0" stroke="#E8E8E8" stroke-width="3" fill="none" stroke-linecap="round"/>' +
      '<path d="M134 109c2.4 1.4 5.6 1.4 8 0" stroke="#7A3E26" stroke-width="1.6" fill="none" stroke-linecap="round"/>' +
      '<path d="M124 134c-1 9 3 14 10 15" stroke="#1F5FA8" stroke-width="8" stroke-linecap="round" fill="none"/>' +
      '<path d="M153 134c1 9-3 14-10 15" stroke="#174E8C" stroke-width="8" stroke-linecap="round" fill="none"/>' +
      '<rect x="132" y="137" width="14" height="22" rx="3" fill="#132B29" transform="rotate(10 139 148)"/>' +
      '<rect x="134" y="140" width="10" height="15" rx="1.5" fill="#FFE1B8" transform="rotate(10 139 148)"/>' +
      '<circle cx="134" cy="150" r="4" fill="#C98E64"/><circle cx="144" cy="151" r="4" fill="#C98E64"/>' +
      '</g>' +
      // gelembung ilmu
      '<g>' +
      '<circle cx="104" cy="96" r="13" fill="#fff" stroke="#F28C28" stroke-width="2.5"/>' +
      '<path d="M98.5 95.5c0-3 2.2-4.8 4.8-4.8 1.6 0 2.8.7 3.7 1.8.9-1.1 2.1-1.8 3.7-1.8" fill="none"/>' +
      '<path d="M104 103.5l-5.4-5.3a3.4 3.4 0 0 1 4.8-4.8l.6.6.6-.6a3.4 3.4 0 0 1 4.8 4.8z" fill="#E0463A"/>' +
      '<circle cx="168" cy="92" r="13" fill="#fff" stroke="#11807A" stroke-width="2.5"/>' +
      '<path d="m162 92.5 4 4 7.5-8" stroke="#11807A" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<circle cx="188" cy="58" r="14" fill="#fff" stroke="#E0A800" stroke-width="2.5"/>' +
      '<path d="M191 62c.2-1 .6-1.6 1.3-2.3a5 5 0 1 0-8.6 0c.7.7 1.1 1.3 1.3 2.3M185.5 65.5h5" stroke="#6B4B00" stroke-width="2" fill="none" stroke-linecap="round"/>' +
      '<circle cx="112" cy="122" r="2.5" fill="#F28C28"/><circle cx="117" cy="113" r="2" fill="#F28C28" opacity=".7"/>' +
      '<circle cx="160" cy="118" r="2.5" fill="#11807A"/><circle cx="164" cy="108" r="2" fill="#11807A" opacity=".7"/>' +
      '<circle cx="180" cy="76" r="2.2" fill="#E0A800"/><circle cx="174" cy="84" r="1.8" fill="#E0A800" opacity=".7"/>' +
      '</g>' +
      '</svg>';
  };

  /* ---- Ambulans (halaman kecemasan) ---- */
  S.ambulanceArt = function () {
    return '<svg viewBox="0 0 140 112" aria-hidden="true" focusable="false">' +
      '<path d="M14 40C22 14 66 4 96 12s44 30 38 58-36 40-66 38S4 88 8 64z" fill="#FBE3E1"/>' +
      '<rect x="18" y="46" width="70" height="40" rx="6" fill="#fff" stroke="#8E1B15" stroke-width="3"/>' +
      '<path d="M88 56h18l14 16v14H88z" fill="#fff" stroke="#8E1B15" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M94 61h10l9 10H94z" fill="#BFE1F7" stroke="#8E1B15" stroke-width="2"/>' +
      '<rect x="18" y="72" width="102" height="6" fill="#D9473D"/>' +
      '<path d="M47 52h8v6h6v8h-6v6h-8v-6h-6v-8h6z" fill="#3B7FC4"/>' +
      '<rect x="44" y="38" width="16" height="9" rx="3" fill="#F2B705" stroke="#8E1B15" stroke-width="2"/>' +
      '<path d="M40 34l-4-4M64 34l4-4M52 31v-5" stroke="#F2B705" stroke-width="3" stroke-linecap="round"/>' +
      '<circle cx="38" cy="88" r="9" fill="#132B29"/><circle cx="38" cy="88" r="3.5" fill="#fff"/>' +
      '<circle cx="104" cy="88" r="9" fill="#132B29"/><circle cx="104" cy="88" r="3.5" fill="#fff"/>' +
      '<text x="70" y="106" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="12" font-weight="800" fill="#8E1B15">999</text>' +
      '</svg>';
  };

  /* ---- Kad FAST (strok) ---- */
  S.fastArt = function (k) {
    var face = '<circle cx="50" cy="46" r="30" fill="#EDBB92" stroke="#7A3E26" stroke-width="2.5"/>';
    if (k === 'F') {
      return '<svg viewBox="0 0 100 92" aria-hidden="true">' + face +
        '<path d="M36 40c2 1.5 5 1.5 7 0" stroke="#2A170C" stroke-width="2.6" fill="none" stroke-linecap="round"/>' +
        '<path d="M57 44c2 .8 5 .8 7-.6" stroke="#2A170C" stroke-width="2.6" fill="none" stroke-linecap="round"/>' +
        '<path d="M37 60c5-2 10-2 14-.5 4 1.5 8 5 12 7" stroke="#8E1B15" stroke-width="3" fill="none" stroke-linecap="round"/>' +
        '<path d="M70 22l8-6M74 30l9-2" stroke="#D9473D" stroke-width="3" stroke-linecap="round"/></svg>';
    }
    if (k === 'A') {
      return '<svg viewBox="0 0 100 92" aria-hidden="true">' +
        '<circle cx="50" cy="20" r="11" fill="#EDBB92" stroke="#7A3E26" stroke-width="2"/>' +
        '<path d="M38 36h24l2 32H36z" fill="#3B7FC4"/>' +
        '<path d="M38 40 12 34" stroke="#3B7FC4" stroke-width="8" stroke-linecap="round"/>' +
        '<path d="M62 40l24 16" stroke="#3B7FC4" stroke-width="8" stroke-linecap="round"/>' +
        '<path d="M80 62l4 8 4-8" stroke="#D9473D" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<path d="M42 68v18M58 68v18" stroke="#3E4A4A" stroke-width="7" stroke-linecap="round"/></svg>';
    }
    if (k === 'S') {
      return '<svg viewBox="0 0 100 92" aria-hidden="true">' +
        '<circle cx="28" cy="52" r="20" fill="#EDBB92" stroke="#7A3E26" stroke-width="2.5"/>' +
        '<path d="M22 48h.01M33 48h.01" stroke="#2A170C" stroke-width="4" stroke-linecap="round"/>' +
        '<path d="M22 60c4-1 7 0 11 3" stroke="#8E1B15" stroke-width="2.6" fill="none" stroke-linecap="round"/>' +
        '<path d="M50 14h42a6 6 0 0 1 6 6v24a6 6 0 0 1-6 6H64l-12 10 2-10h-4a6 6 0 0 1-6-6V20a6 6 0 0 1 6-6z" fill="#fff" stroke="#8E1B15" stroke-width="2.5"/>' +
        '<text x="71" y="38" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="15" font-weight="800" fill="#D9473D">?#~&amp;</text></svg>';
    }
    return '<svg viewBox="0 0 100 92" aria-hidden="true">' +
      '<circle cx="34" cy="46" r="26" fill="#fff" stroke="#8E1B15" stroke-width="3"/>' +
      '<path d="M34 30v16l10 6" stroke="#132B29" stroke-width="3.5" fill="none" stroke-linecap="round"/>' +
      '<rect x="64" y="18" width="28" height="52" rx="6" fill="#132B29"/>' +
      '<rect x="67" y="24" width="22" height="36" rx="2" fill="#D9473D"/>' +
      '<text x="78" y="47" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="11" font-weight="900" fill="#fff">999</text></svg>';
  };

  /* ---- Avatar watak (Detektif Kesihatan) ---- */
  S.avatar = function (emoji, tone) {
    var c = TONES[tone] || TONES.teal;
    return '<span class="avatar" style="display:inline-grid;place-items:center;width:3.4rem;height:3.4rem;border-radius:50%;background:' + c.bg + ';border:3px solid ' + c.mid + ';font-size:1.9rem;line-height:1" aria-hidden="true">' + emoji + '</span>';
  };

  /* ---- Ilustrasi keputusan permainan ---- */
  S.trophyArt = function () {
    return '<svg viewBox="0 0 140 120" aria-hidden="true">' +
      '<path d="M16 44C24 18 64 6 94 14s44 30 38 58-36 40-66 38S6 92 10 68z" fill="#FFF4CC"/>' +
      '<path d="M48 26h44v22a22 22 0 0 1-44 0z" fill="#F2B705" stroke="#6B4B00" stroke-width="3"/>' +
      '<path d="M48 32H36v6a12 12 0 0 0 12 12M92 32h12v6a12 12 0 0 1-12 12" fill="none" stroke="#6B4B00" stroke-width="3"/>' +
      '<path d="M64 70h12v12H64z" fill="#E0A800" stroke="#6B4B00" stroke-width="3"/>' +
      '<rect x="50" y="82" width="40" height="12" rx="3" fill="#0E6E68" stroke="#063F3B" stroke-width="3"/>' +
      '<path d="m70 34 3 6 6.5 1-4.7 4.5 1.1 6.4-5.9-3.1-5.9 3.1 1.1-6.4-4.7-4.5 6.5-1z" fill="#fff"/>' +
      '<path d="M22 24l4 4m0-4-4 4M116 30h8m-4-4v8M30 96h6m-3-3v6" stroke="#F28C28" stroke-width="2.6" stroke-linecap="round"/>' +
      '<circle cx="112" cy="90" r="4" fill="#11807A"/><circle cx="24" cy="66" r="3" fill="#11807A"/>' +
      '</svg>';
  };
})();
