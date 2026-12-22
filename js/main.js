/* Destino Click — header, footer, íconos, imágenes y efectos de viaje compartidos */
(function () {
  const DC = window.DC;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const wide = () => matchMedia('(min-width: 901px)').matches;

  /* ---------- Íconos (trazo estilo lucide) ---------- */
  const P = {
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    'arrow-left': '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    'arrow-up-right': '<path d="M7 17 17 7M8 7h9v9"/>',
    plane: '<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>',
    pin: '<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11Z"/><circle cx="12" cy="10" r="2.5"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
    ship: '<path d="M2 21c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1s1.2 1 2.5 1c2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M19.4 17 21 12l-9-4-9 4 1.6 5M12 8V3M8 5h8v5"/>',
    suitcase: '<rect x="4" y="7" width="16" height="13" rx="2"/><path d="M9 7V4h6v3M9 11v5M15 11v5"/>',
    headset: '<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="2.5" y="14" width="4" height="6" rx="1.5"/><rect x="17.5" y="14" width="4" height="6" rx="1.5"/><path d="M20 20a4 4 0 0 1-4 2h-3"/>',
    shield: '<path d="M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6l-8-3Z"/><path d="m9 12 2 2 4-4"/>',
    handshake: '<path d="m11 17 2 2a1 1 0 1 0 3-3"/><path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.9-3.9a3 3 0 0 0-4.2 0l-.9.9a1 1 0 1 1-3-3l2.8-2.8a5 5 0 0 1 6 0l.6.4 2.1-.6"/><path d="m21 3 1 11h-2M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3M3 4h8"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><circle cx="17" cy="9" r="2.6"/><path d="M16 14.2A5.5 5.5 0 0 1 21.5 20"/>',
    heart: '<path d="M12 20s-7.5-4.6-9.2-9.3C1.6 7.2 4 4 7.3 4c2 0 3.5 1.1 4.7 2.7C13.2 5.1 14.7 4 16.7 4 20 4 22.4 7.2 21.2 10.7 19.5 15.4 12 20 12 20Z"/>',
    mountain: '<path d="m8 3 4 8 5-5 5 15H2L8 3Z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    camera: '<path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1Z"/><circle cx="12" cy="13.5" r="3.5"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5 5-2Z"/>',
    briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"/>',
    bed: '<path d="M3 18V6M3 14h18v4M21 14v-3a3 3 0 0 0-3-3h-7v6"/><circle cx="7" cy="10.5" r="1.8"/>',
    tag: '<path d="M3 12V4a1 1 0 0 1 1-1h8l9 9-9 9-9-9Z"/><circle cx="8" cy="8" r="1.5"/>',
    file: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9Z"/><path d="M14 3v6h6M8 13h8M8 17h5"/>',
    bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z"/>',
    chat: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z"/>',
    check: '<path d="m5 12 5 5 9-10"/>',
    star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3Z"/>',
    sparkle: '<path d="M12 3c.6 4.6 2.4 6.4 7 7-4.6.6-6.4 2.4-7 7-.6-4.6-2.4-6.4-7-7 4.6-.6 6.4-2.4 7-7Z"/>',
    phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"/>',
    whatsapp: '<path d="M3.5 20.5 5 16a8.5 8.5 0 1 1 3 3l-4.5 1.5Z"/><path d="M9 9.5c.3 2 2.5 4.3 4.5 4.8l1.2-1.2 1.8.9c-.2 1-1 1.7-2 1.7-3 0-6.5-3.5-6.5-6.5 0-1 .7-1.8 1.7-2l.9 1.8L9 9.5Z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 6.5 8.5 7 8.5-7"/>',
    instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r=".8" fill="currentColor"/>',
    facebook: '<path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8Z"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    send: '<path d="M21 3 10 14M21 3l-7 18-4-7-7-4 18-7Z"/>',
    pointer: '<path d="M5 3l13 8-6 1.5L9.5 19 5 3Z"/>',
    radio: '<circle cx="12" cy="12" r="2"/><path d="M7.8 7.8a6 6 0 0 0 0 8.4M16.2 7.8a6 6 0 0 1 0 8.4M5 5a10 10 0 0 0 0 14M19 5a10 10 0 0 1 0 14"/>'
  };
  DC.icon = (name, cls) => '<svg class="ico ' + (cls || '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (P[name] || '') + '</svg>';
  DC.paintIcons = (root) => (root || document).querySelectorAll('i[data-icon]').forEach(el => { el.outerHTML = DC.icon(el.dataset.icon, el.className); });

  /* Avión de silueta (vista superior, apunta a la derecha) */
  DC.planeTop = '<svg class="plane-top" viewBox="-24 -24 48 48" aria-hidden="true"><path d="M22 0c0-1.6-1.4-2.4-3-2.4H6L-4-18h-4l5 15.6h-9l-3.4-4.6h-3l2 7-2 7h3l3.4-4.6h9L-8 18h4L6 2.4h13C20.6 2.4 22 1.6 22 0Z"/></svg>';

  /* ---------- Monograma DC (aproximación SVG — reemplazable por el logo oficial) ---------- */
  DC.mark = '<svg class="dc-mark" viewBox="0 0 52 40" aria-hidden="true">' +
    '<path d="M7 9v22h6a11 11 0 0 0 0-22Z" fill="none" stroke="var(--mark-d, #3D4148)" stroke-width="5.5" stroke-linejoin="round"/>' +
    '<path d="M27.5 2.5a6.5 6.5 0 0 0-6.5 6.5c0 4.8 6.5 11.5 6.5 11.5S34 13.8 34 9a6.5 6.5 0 0 0-6.5-6.5Z" fill="var(--teal-500)"/>' +
    '<circle cx="27.5" cy="9" r="2.4" fill="var(--mark-hole, #fff)"/>' +
    '<path d="M48 14.5a10 10 0 1 0 0 13" fill="none" stroke="var(--teal-500)" stroke-width="5.5" stroke-linecap="round"/></svg>';
  DC.logo = (cls) => '<a href="index.html" class="logo ' + (cls || '') + '" aria-label="Destino Click, inicio">' + DC.mark +
    '<span class="logo__txt"><span>Destino<b>click</b></span><small>By Destinos y Cruceros selectos</small></span></a>';

  /* ---------- Escenas SVG para huecos de imagen ---------- */
  const SCENES = {
    beach: '<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="sb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8FDDF2"/><stop offset="1" stop-color="#D9F4FA"/></linearGradient><linearGradient id="sw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2BC2C9"/><stop offset="1" stop-color="#0F9E9A"/></linearGradient></defs><rect width="400" height="300" fill="url(#sb)"/><circle cx="310" cy="80" r="34" fill="#FFF3C4"/><path d="M0 170q50-12 100 0t100 0 100 0 100 0V300H0Z" fill="url(#sw)"/><path d="M0 230q60-18 140-6t260-12V300H0Z" fill="#F3E3C3"/><path class="sc-wave" d="M0 190q25-8 50 0t50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0" stroke="#fff" stroke-opacity=".5" stroke-width="2" fill="none"/><path d="M70 240q4-60 22-104" stroke="#2F5D50" stroke-width="5" fill="none" stroke-linecap="round"/><g fill="#2F7F6A"><path d="M92 136q-30-10-46 8 22-4 46-8Z"/><path d="M92 136q28-14 48 2-24-2-48-2Z"/><path d="M92 136q-12-26-36-26 18 10 36 26Z"/><path d="M92 136q10-28 34-30-16 12-34 30Z"/></g></svg>',
    city: '<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="sc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFD9B0"/><stop offset="1" stop-color="#FFF1E0"/></linearGradient></defs><rect width="400" height="300" fill="url(#sc)"/><circle cx="120" cy="110" r="40" fill="#FFB877" opacity=".7"/><g fill="#1E7FB8" opacity=".35"><rect x="20" y="150" width="40" height="150"/><rect x="70" y="120" width="30" height="180"/><rect x="250" y="140" width="44" height="160"/><rect x="340" y="110" width="40" height="190"/></g><g fill="#0F3A7D" opacity=".75"><path d="M190 300V150l-8-6 18-80 18 80-8 6v150Z"/><rect x="110" y="190" width="54" height="110"/><rect x="230" y="200" width="70" height="100"/><path d="M300 300V180h50v120Z"/></g></svg>',
    mountain: '<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="sm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#BFE9F5"/><stop offset="1" stop-color="#F2FBFD"/></linearGradient></defs><rect width="400" height="300" fill="url(#sm)"/><path d="M0 230 110 90l60 70 50-60 180 160v40H0Z" fill="#1E7FB8" opacity=".55"/><path d="M110 90l22 26-14-4-10 12-10-10-12 8Z" fill="#fff"/><path d="M0 260 80 190l70 50 90-80 160 110v30H0Z" fill="#0F9E9A"/><path d="M0 300v-30q100-30 200-10t200-10v50Z" fill="#0A6E6B"/></svg>',
    cruise: '<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="sq" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9BD8F0"/><stop offset="1" stop-color="#E6F7FC"/></linearGradient></defs><rect width="400" height="300" fill="url(#sq)"/><path d="M0 190h400v110H0Z" fill="#1A9FC4"/><g class="sc-boat"><path d="M110 190h200l-24 28H136Z" fill="#fff"/><rect x="140" y="158" width="140" height="32" rx="3" fill="#fff"/><rect x="160" y="136" width="90" height="22" rx="3" fill="#fff"/><g fill="#0F3A7D"><rect x="150" y="168" width="120" height="5" rx="2"/><rect x="170" y="144" width="70" height="4" rx="2"/></g><rect x="226" y="118" width="14" height="18" fill="#0F9E9A"/></g><path class="sc-wave" d="M0 222q25-6 50 0t50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0" stroke="#fff" stroke-opacity=".5" stroke-width="2" fill="none"/></svg>',
    balloon: '<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="sa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFC9A0"/><stop offset="1" stop-color="#FFEBD6"/></linearGradient></defs><rect width="400" height="300" fill="url(#sa)"/><path d="M0 240q60-50 120-20t110-30 170 30v80H0Z" fill="#D99A6C" opacity=".7"/><g class="sc-float"><ellipse cx="140" cy="100" rx="30" ry="36" fill="#E2554F"/><path d="M118 120l14 20h16l14-20" fill="none" stroke="#7a3b2a"/><rect x="132" y="140" width="16" height="10" fill="#7a3b2a"/></g><g class="sc-float" style="animation-delay:-2s"><ellipse cx="270" cy="70" rx="22" ry="27" fill="#0F9E9A"/><rect x="264" y="103" width="12" height="8" fill="#7a3b2a"/></g><g class="sc-float" style="animation-delay:-4s"><ellipse cx="330" cy="140" rx="16" ry="20" fill="#F2B544"/><rect x="326" y="164" width="9" height="6" fill="#7a3b2a"/></g></svg>',
    people: '<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="sp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#CDEFF6"/><stop offset="1" stop-color="#F4FBFC"/></linearGradient></defs><rect width="400" height="300" fill="url(#sp)"/><path d="M0 220q100-30 200 0t200 0v80H0Z" fill="#2BC2C9" opacity=".5"/><g fill="#0F3A7D" opacity=".85"><circle cx="170" cy="130" r="20"/><path d="M135 230a35 50 0 0 1 70 0Z"/><circle cx="235" cy="140" r="17"/><path d="M205 230a30 42 0 0 1 60 0Z"/></g></svg>',
    plane: '<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="sl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#35B9DE"/><stop offset="1" stop-color="#BFEAF6"/></linearGradient></defs><rect width="400" height="300" fill="url(#sl)"/><g fill="#fff" opacity=".8"><ellipse cx="80" cy="220" rx="70" ry="18"/><ellipse cx="320" cy="90" rx="60" ry="14"/></g><path d="M40 250Q200 60 360 70" stroke="#fff" stroke-width="2.5" stroke-dasharray="6 8" fill="none"/><g transform="translate(300 60) rotate(-12)" fill="#fff"><path d="M0 10h70l12-6h6l-6 10 6 10h-6l-12-6H0Z"/><path d="M30 10 20-14h10l22 24ZM30 18l-10 24h10l22-24Z"/></g></svg>',
    night: '<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="sn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0A1F44"/><stop offset=".7" stop-color="#1E5FB8"/><stop offset="1" stop-color="#F2B544"/></linearGradient></defs><rect width="400" height="300" fill="url(#sn)"/><g fill="#fff"><circle cx="60" cy="40" r="1.4"/><circle cx="150" cy="70" r="1"/><circle cx="260" cy="30" r="1.6"/><circle cx="340" cy="90" r="1"/><circle cx="100" cy="110" r="1"/></g><circle cx="300" cy="60" r="18" fill="#FFF3C4"/><path d="M0 250q100-20 200 0t200 0v50H0Z" fill="#061430"/></svg>'
  };
  DC.scene = (k) => SCENES[k] || SCENES.beach;

  /* Huecos de imagen: <div class="media" data-src="assets/img/x.jpg" data-scene="beach" data-ph="descripción">.
     Si la imagen existe se muestra; si no, queda una escena SVG con la etiqueta de qué foto va ahí. */
  DC.paintMedia = (root) => (root || document).querySelectorAll('.media:not([data-ready])').forEach(el => {
    el.setAttribute('data-ready', '');
    el.insertAdjacentHTML('afterbegin', '<div class="media__scene">' + DC.scene(el.dataset.scene) + '</div>');
    if (el.dataset.ph) el.insertAdjacentHTML('beforeend', '<span class="media__ph">' + DC.icon('camera') + '<span>' + el.dataset.ph + '</span></span>');
    if (el.dataset.src) {
      const img = new Image();
      img.alt = el.dataset.alt || el.dataset.ph || '';
      img.decoding = 'async'; img.loading = 'lazy';
      // Debe estar en la página antes de cargar: el navegador no pide imágenes lazy sueltas
      img.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;opacity:0';
      img.onload = () => { img.style.cssText = ''; img.className = 'media__img'; el.classList.add('has-img'); };
      img.onerror = () => img.remove();
      el.appendChild(img);
      img.src = el.dataset.src;
    }
  });

  /* Código de barras y "QR" decorativos, deterministas */
  DC.barcode = (seed, n) => {
    let s = 0; for (const c of String(seed)) s = (s * 31 + c.charCodeAt(0)) >>> 0;
    let x = 0, out = '';
    for (let i = 0; i < (n || 46); i++) { s = (s * 1103515245 + 12345) >>> 0; const w = 1 + (s >>> 16) % 3; if (i % 2 === 0) out += '<rect x="' + x + '" width="' + w + '" height="40"/>'; x += w; }
    return '<svg class="barcode" viewBox="0 0 ' + x + ' 40" preserveAspectRatio="none" aria-hidden="true">' + out + '</svg>';
  };
  DC.qr = (seed) => {
    let s = 7; for (const c of String(seed)) s = (s * 33 + c.charCodeAt(0)) >>> 0;
    let out = '';
    const eye = (x, y) => '<rect x="' + (x + .5) + '" y="' + (y + .5) + '" width="6" height="6" fill="none" stroke="currentColor" stroke-width="1"/><rect x="' + (x + 2) + '" y="' + (y + 2) + '" width="3" height="3"/>';
    for (let y = 0; y < 25; y++) for (let x = 0; x < 25; x++) {
      if ((x < 8 && y < 8) || (x > 16 && y < 8) || (x < 8 && y > 16)) continue;
      s = (s * 1103515245 + 12345) >>> 0; if ((s >>> 16) % 2) out += '<rect x="' + x + '" y="' + y + '" width="1" height="1"/>';
    }
    return '<svg class="qr" viewBox="0 0 25 25" fill="currentColor" aria-hidden="true">' + eye(0, 0) + eye(18, 0) + eye(0, 18) + out + '</svg>';
  };

  /* ---------- Header: barra de vuelo + píldora ---------- */
  const page = document.body.dataset.page || 'inicio';
  const C = DC.CONTACT;
  const headerSlot = document.querySelector('[data-site-header]');
  if (headerSlot) {
    headerSlot.outerHTML =
      '<div class="flightbar" aria-hidden="true"><div class="container flightbar__inner">' +
        '<span>' + DC.icon('plane') + ' VUELO DC 2026 · GDL <b>→</b> EL MUNDO</span>' +
        '<span class="flightbar__ticker"><span>BY <b>DESTINOS Y CRUCEROS SELECTOS</b></span><span>TEL <b>' + C.phone + '</b></span><span>HORA LOCAL GDL <b data-clock>--:--</b></span></span>' +
      '</div></div>' +
      '<header class="site-header"><div class="container"><div class="site-header__pill">' +
        DC.logo() +
        '<nav class="site-nav" aria-label="Principal">' +
          DC.NAV.map(n => '<a href="' + n.href + '"' + (n.key === page ? ' aria-current="page"' : '') + '>' + n.label + '</a>').join('') +
        '</nav>' +
        '<a class="btn btn--sm btn--cta" href="' + DC.wa('Hola Destino Click, quiero cotizar un viaje.') + '" target="_blank" rel="noopener" data-magnetic>' + DC.icon('whatsapp') + ' Cotizar</a>' +
        '<button class="nav-toggle" aria-controls="menu-board" aria-expanded="false" aria-label="Abrir menú"><span></span></button>' +
      '</div></div></header>' +
      '<div class="menu-board" id="menu-board" aria-hidden="true">' +
        '<div class="menu-board__head"><span>SALIDAS · DEPARTURES</span><span data-clock>--:--</span></div>' +
        '<div class="menu-board__cols"><span>PUERTA</span><span>DESTINO</span><span>ESTADO</span></div>' +
        [{ href: 'index.html', label: 'Inicio', key: 'inicio', gate: 'A0' }].concat(DC.NAV).map((n, i) =>
          '<a href="' + n.href + '" style="--i:' + i + '"' + (n.key === page ? ' aria-current="page"' : '') + '><span class="menu-board__gate">' + n.gate + '</span><span>' + n.label.toUpperCase() + '</span><span class="menu-board__st">' + (n.key === page ? 'AQUÍ' : 'ABORDAR') + '</span></a>').join('') +
        '<a class="btn btn--lg" href="' + DC.wa('Hola Destino Click, quiero cotizar un viaje.') + '" target="_blank" rel="noopener">' + DC.icon('whatsapp') + ' Cotizar por WhatsApp</a>' +
      '</div>';
  }
  const footerSlot = document.querySelector('[data-site-footer]');
  if (footerSlot) {
    footerSlot.outerHTML =
      '<footer class="site-footer">' +
      '<div class="approach" aria-hidden="true">' + Array.from({ length: 28 }, (_, i) => '<i style="--i:' + i + '"></i>').join('') + '</div>' +
      '<div class="container">' +
      '<div class="footer-arrivals"><span class="mono">LLEGADAS · ARRIVALS</span><p>Que nunca falten <b>destinos por descubrir</b>.</p></div>' +
      '<div class="footer-grid">' +
      '<div class="stack">' + DC.logo('logo--inv logo--lg') +
      '<p class="small" style="color:var(--text-inv-2);max-width:28em">Ubicados en Guadalajara, somos una agencia mayorista de viajes dedicada a brindar experiencias emocionantes y únicas.</p></div>' +
      '<div><h4>Puertas</h4><ul><li><a href="index.html"><span class="mono">A0</span> Inicio</a></li>' + DC.NAV.map(n => '<li><a href="' + n.href + '"><span class="mono">' + n.gate + '</span> ' + n.label + '</a></li>').join('') + '</ul></div>' +
      '<div><h4>Contacto</h4><ul><li><a href="' + C.phoneHref + '">' + C.phone + '</a></li><li><a href="' + DC.wa() + '" target="_blank" rel="noopener">WhatsApp</a></li><li><a href="mailto:' + C.email + '" class="footer-mail">' + C.email.replace('@', '@<wbr>') + '</a></li><li>' + C.city + '</li></ul></div>' +
      '<div><h4>Síguenos</h4><ul><li><a href="' + C.instagram + '" target="_blank" rel="noopener">Instagram ' + C.igHandle + '</a></li><li><a href="' + C.facebook + '" target="_blank" rel="noopener">Facebook</a></li><li><a href="https://juanreyesdelcastillo.github.io/destinoclick/" target="_blank" rel="noopener">Iniciar experiencia ↗</a></li></ul></div>' +
      '</div>' +
      '<div class="footer-bar"><span>© ' + new Date().getFullYear() + ' Destino Click · By Destinos y Cruceros selectos</span><div class="socials">' +
      '<a href="' + C.instagram + '" target="_blank" rel="noopener" aria-label="Instagram">' + DC.icon('instagram') + '</a>' +
      '<a href="' + C.facebook + '" target="_blank" rel="noopener" aria-label="Facebook">' + DC.icon('facebook') + '</a></div><span>Aviso de privacidad · Términos y condiciones</span></div>' +
      '</div></footer>' +
      '<a class="wa-float" href="' + DC.wa() + '" target="_blank" rel="noopener" aria-label="Escríbenos por WhatsApp">' + DC.icon('whatsapp') + '<span>¿Cotizamos?</span></a>';
  }

  /* ---------- Encabezado de subpágina: título grande + pase delgado con datos reales ---------- */
  document.querySelectorAll('[data-pass]').forEach(sec => {
    const n = DC.NAV.find(x => x.key === sec.dataset.pass) || DC.NAV[0];
    const inner = sec.innerHTML;
    sec.innerHTML =
      '<div class="cloud" data-parallax="0.2" style="right:10%;top:22%;scale:.6"></div><div class="cloud" data-parallax="0.12" style="right:34%;top:12%;scale:.4;opacity:.8"></div>' +
      '<div class="container">' +
        '<div class="pass-hero__copy" data-reveal>' + inner + '</div>' +
        '<article class="slimpass" data-reveal="pass" style="--d:200ms">' +
          '<div class="slimpass__route"><a href="index.html">INICIO</a><span class="slimpass__line"><i>' + DC.planeTop + '</i></span><b>' + n.label.toUpperCase() + '</b></div>' +
          '<dl class="slimpass__fields">' + (n.pass || []).map(f => '<div><dt>' + f[0] + '</dt><dd>' + f[1] + '</dd></div>').join('') + '</dl>' +
          '<div class="slimpass__stub">' + DC.barcode(n.key, 34) + '</div>' +
        '</article>' +
      '</div>';
  });

  /* ---------- "Siguiente puerta": <div data-next="equipo"></div> ---------- */
  document.querySelectorAll('[data-next]').forEach(el => {
    const n = DC.NAV.find(x => x.key === el.dataset.next); if (!n) return;
    el.outerHTML = '<div class="container" data-reveal><div class="gates-sign"><span>SIGUIENTE PUERTA</span><span>' + n.gate + ' · ' + n.code + '</span></div>' +
      '<a class="gate" style="border-radius:0 0 16px 16px" href="' + n.href + '"><span class="gate__code">' + n.gate + '</span><span class="gate__icon"><i data-icon="' + n.icon + '"></i></span>' +
      '<span><h3>' + n.label + '</h3><p>' + n.desc + '</p></span><span class="gate__arrow"><i data-icon="arrow"></i></span></a></div>';
  });

  DC.paintIcons();
  document.querySelectorAll('[data-mark]').forEach(el => { el.innerHTML = DC.mark; });
  document.querySelectorAll('[data-plane]').forEach(el => { el.innerHTML = DC.planeTop; });
  document.querySelectorAll('[data-barcode]').forEach(el => { el.innerHTML = DC.barcode(el.dataset.barcode || 'dc', 52); });
  document.querySelectorAll('[data-qr]').forEach(el => { el.innerHTML = DC.qr(el.dataset.qr || 'dc'); });
  DC.paintMedia();

  /* ---------- Reloj de Guadalajara ---------- */
  const clocks = document.querySelectorAll('[data-clock]');
  const tickClock = () => {
    let t; try { t = new Intl.DateTimeFormat('es-MX', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'America/Mexico_City' }).format(new Date()); }
    catch (e) { t = new Date().toTimeString().slice(0, 5); }
    clocks.forEach(c => { c.textContent = t; });
  };
  if (clocks.length) { tickClock(); setInterval(tickClock, 15000); }

  /* ---------- Menú móvil (tablero de salidas) ---------- */
  const toggle = document.querySelector('.nav-toggle');
  const board = document.getElementById('menu-board');
  if (toggle && board) {
    const setOpen = (open) => {
      document.documentElement.classList.toggle('nav-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
      board.setAttribute('aria-hidden', String(!open));
    };
    toggle.addEventListener('click', () => setOpen(!document.documentElement.classList.contains('nav-open')));
    board.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setOpen(false)));
    addEventListener('keydown', e => { if (e.key === 'Escape') setOpen(false); });
  }

  /* ---------- Split-flap (tablero de aeropuerto) ---------- */
  const FLAP = 'ABCDEFGHIJKLMNÑOPQRSTUVWXYZÁÉÍÓÚ0123456789:.-/ ';
  DC.flap = (el, text, len) => {
    text = String(text).toUpperCase();
    len = len || +el.dataset.len || text.length;
    text = text.padEnd(len).slice(0, len);
    if (el.children.length !== len) el.innerHTML = Array.from({ length: len }, () => '<span class="flap"> </span>').join('');
    el.setAttribute('aria-label', text.trim());
    [...el.children].forEach((cell, i) => {
      const target = text[i];
      if (cell.textContent === target) return;
      if (reduce) { cell.textContent = target; return; }
      let k = 0; const steps = 4 + Math.floor(Math.random() * 6) + i % 4;
      const spin = () => {
        cell.classList.remove('is-flip'); void cell.offsetWidth; cell.classList.add('is-flip');
        cell.textContent = k >= steps ? target : FLAP[Math.floor(Math.random() * FLAP.length)];
        if (k++ < steps) setTimeout(spin, 55);
      };
      setTimeout(spin, i * 18);
    });
  };

  /* ---------- Scroll: header, parallax, progreso de secciones ---------- */
  const parallax = [...document.querySelectorAll('[data-parallax]')];
  const routes = [...document.querySelectorAll('[data-scroll-route]')];
  const pinned = [...document.querySelectorAll('[data-pin]')];
  let ticking = false;
  const onScroll = () => {
    const y = scrollY;
    document.documentElement.classList.toggle('is-scrolled', y > 40);
    if (!reduce) parallax.forEach(el => {
      const r = el.parentElement.getBoundingClientRect(); // se mide el padre para no acumular el propio transform
      const mid = r.top + r.height / 2 - innerHeight / 2;
      el.style.transform = 'translate3d(0,' + (-mid * parseFloat(el.dataset.parallax)).toFixed(1) + 'px,0)';
    });
    routes.forEach(el => {
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (innerHeight * .8 - r.top) / (r.height + innerHeight * .3)));
      el.style.setProperty('--p', p.toFixed(4));
      el.querySelectorAll('[data-step]').forEach((s, i, all) => s.classList.toggle('is-on', p >= (i / all.length) + .02));
    });
    // Secciones fijadas: --p de 0 a 1 mientras la sección recorre la pantalla
    pinned.forEach(el => {
      const r = el.getBoundingClientRect();
      const total = r.height - innerHeight;
      const p = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 0;
      el.style.setProperty('--p', p.toFixed(4));
      el.dispatchEvent(new CustomEvent('progress', { detail: p }));
    });
    ticking = false;
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  addEventListener('resize', onScroll);

  /* ---------- Aparición al hacer scroll ---------- */
  DC.stagger = (root) => (root || document).querySelectorAll('[data-stagger]').forEach(group => {
    const step = parseInt(group.dataset.stagger, 10) || 90;
    [...group.children].forEach((c, i) => {
      if (!c.hasAttribute('data-reveal')) c.setAttribute('data-reveal', '');
      c.style.setProperty('--d', (i * step) + 'ms');
    });
  });
  DC.stagger();
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('is-in'); en.target.dispatchEvent(new CustomEvent('reveal')); io.unobserve(en.target); } });
  }, { threshold: 0.15, rootMargin: '0px 0px -6% 0px' }) : null;
  DC.observeReveals = (root) => {
    const els = (root || document).querySelectorAll('[data-reveal]:not(.is-in)');
    if (reduce || !io) { els.forEach(e => { e.classList.add('is-in'); e.dispatchEvent(new CustomEvent('reveal')); }); return; }
    els.forEach(e => io.observe(e));
  };
  DC.onReveal = (el, fn) => { if (el.classList.contains('is-in')) fn(); else el.addEventListener('reveal', fn, { once: true }); };

  /* ---------- Contadores ---------- */
  const runCount = (el) => {
    const to = parseFloat(el.dataset.count), dur = 1600, t0 = performance.now(), pre = el.dataset.prefix || '', suf = el.dataset.suffix || '';
    const tick = (t) => {
      const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      el.textContent = pre + Math.round(to * e).toLocaleString('es-MX') + suf;
      if (k < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  document.querySelectorAll('[data-count]').forEach(el => {
    if (reduce || !io) return;
    const cio = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { runCount(en.target); cio.unobserve(en.target); } }), { threshold: .6 });
    cio.observe(el);
  });

  /* ---------- Tableros split-flap declarativos: <span data-flap="TEXTO|OTRO" data-len="8"> ---------- */
  document.querySelectorAll('[data-flap]').forEach(el => {
    const words = el.dataset.flap.split('|');
    const len = +el.dataset.len || Math.max(...words.map(w => w.length));
    el.innerHTML = Array.from({ length: len }, () => '<span class="flap"> </span>').join('');
    const host = el.closest('[data-reveal]');
    const start = () => {
      let i = 0; DC.flap(el, words[0], len);
      if (words.length > 1 && !reduce) setInterval(() => { i = (i + 1) % words.length; DC.flap(el, words[i], len); }, +el.dataset.every || 3800);
    };
    if (host) DC.onReveal(host, start); else setTimeout(start, 400);
  });

  /* ---------- Interacciones con cursor ---------- */
  if (fine && !reduce) {
    document.addEventListener('pointermove', e => {
      const t = e.target.closest('.btn, .ticket, .gate');
      if (!t) return;
      const r = t.getBoundingClientRect();
      t.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      t.style.setProperty('--my', (e.clientY - r.top) + 'px');
    }, { passive: true });
    DC.tilt = (root) => (root || document).querySelectorAll('[data-tilt]:not([data-tilt-on])').forEach(el => {
      el.setAttribute('data-tilt-on', '');
      el.addEventListener('pointermove', e => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        el.style.transform = 'perspective(900px) rotateX(' + (-y * 8).toFixed(2) + 'deg) rotateY(' + (x * 8).toFixed(2) + 'deg)';
      });
      el.addEventListener('pointerleave', () => { el.style.transform = ''; });
    });
    DC.tilt();
    document.querySelectorAll('[data-magnetic]').forEach(el => {
      el.addEventListener('pointermove', e => {
        const r = el.getBoundingClientRect();
        el.style.transform = 'translate(' + ((e.clientX - r.left - r.width / 2) * .18).toFixed(1) + 'px,' + ((e.clientY - r.top - r.height / 2) * .28).toFixed(1) + 'px)';
      });
      el.addEventListener('pointerleave', () => { el.style.transform = ''; });
    });
  }
  DC.tilt = DC.tilt || (() => {});

  /* ---------- Carrusel: <div data-carousel><div class="carousel__track">…slides…</div></div> ---------- */
  document.querySelectorAll('[data-carousel]').forEach(car => {
    const track = car.querySelector('.carousel__track');
    const slides = [...track.children];
    const dots = car.querySelector('.carousel__dots');
    if (dots) dots.innerHTML = slides.map((_, i) => '<button type="button" aria-label="Foto ' + (i + 1) + '"></button>').join('');
    let i = 0, timer;
    const perView = () => Math.max(1, Math.round(track.clientWidth / slides[0].getBoundingClientRect().width));
    const go = (n) => {
      const max = Math.max(0, slides.length - perView());
      i = n > max ? 0 : n < 0 ? max : n;
      track.scrollTo({ left: slides[i].offsetLeft - track.offsetLeft, behavior: reduce ? 'auto' : 'smooth' });
      if (dots) [...dots.children].forEach((d, j) => d.setAttribute('aria-current', String(j === i)));
    };
    const auto = () => { clearInterval(timer); if (!reduce) timer = setInterval(() => go(i + 1), +car.dataset.every || 3500); };
    car.querySelector('[data-prev]')?.addEventListener('click', () => { go(i - 1); auto(); });
    car.querySelector('[data-next-slide]')?.addEventListener('click', () => { go(i + 1); auto(); });
    if (dots) [...dots.children].forEach((d, j) => d.addEventListener('click', () => { go(j); auto(); }));
    car.addEventListener('pointerenter', () => clearInterval(timer));
    car.addEventListener('pointerleave', auto);
    track.addEventListener('scroll', () => {
      const x = track.scrollLeft; let best = 0;
      slides.forEach((s, j) => { if (Math.abs(s.offsetLeft - track.offsetLeft - x) < Math.abs(slides[best].offsetLeft - track.offsetLeft - x)) best = j; });
      i = best; if (dots) [...dots.children].forEach((d, j) => d.setAttribute('aria-current', String(j === i)));
    }, { passive: true });
    go(0); auto();
  });

  /* ---------- Visor de fotos: cualquier [data-lightbox] con .media dentro ---------- */
  const lbItems = document.querySelectorAll('[data-lightbox]');
  if (lbItems.length) {
    document.body.insertAdjacentHTML('beforeend', '<div class="modal" id="lightbox" role="dialog" aria-modal="true" aria-label="Foto ampliada" hidden><div class="modal__box lightbox"><button class="modal__close" type="button" aria-label="Cerrar">' + DC.icon('x') + '</button><div class="media" id="lb-media"></div></div></div>');
    const lb = document.getElementById('lightbox'), lbm = document.getElementById('lb-media');
    let last = null;
    lbItems.forEach(it => it.addEventListener('click', () => {
      const m = it.querySelector('.media'); last = it;
      lbm.removeAttribute('data-ready'); lbm.innerHTML = ''; lbm.classList.remove('has-img');
      lbm.classList.toggle('media--fit', it.hasAttribute('data-fit') || it.classList.contains('polaroid'));
      ['scene', 'src', 'ph', 'alt'].forEach(k => { if (m.dataset[k]) lbm.dataset[k] = m.dataset[k]; else delete lbm.dataset[k]; });
      DC.paintMedia(lb);
      lb.hidden = false; requestAnimationFrame(() => lb.classList.add('is-open'));
      lb.querySelector('.modal__close').focus();
    }));
    const close = () => { lb.classList.remove('is-open'); setTimeout(() => { lb.hidden = true; }, 350); last && last.focus(); };
    lb.addEventListener('click', e => { if (e.target === lb || e.target.closest('.modal__close')) close(); });
    addEventListener('keydown', e => { if (e.key === 'Escape' && !lb.hidden) close(); });
  }

  /* ---------- Postales arrastrables ---------- */
  document.querySelectorAll('[data-drag-board]').forEach(boardEl => {
    let z = 10;
    boardEl.querySelectorAll('[data-drag]').forEach(card => {
      let sx, sy, ox, oy, moved = false;
      card.addEventListener('pointerdown', e => {
        if (!wide()) return;
        moved = false; sx = e.clientX; sy = e.clientY;
        const m = (card.style.translate || '0px 0px').split(' ');
        ox = parseFloat(m[0]) || 0; oy = parseFloat(m[1]) || 0;
        card.setPointerCapture(e.pointerId); card.classList.add('is-drag'); card.style.zIndex = ++z;
      });
      card.addEventListener('pointermove', e => {
        if (!card.classList.contains('is-drag')) return;
        const dx = e.clientX - sx, dy = e.clientY - sy;
        if (Math.abs(dx) + Math.abs(dy) > 4) moved = true;
        card.style.translate = (ox + dx) + 'px ' + (oy + dy) + 'px';
      });
      const end = () => card.classList.remove('is-drag');
      card.addEventListener('pointerup', end); card.addEventListener('pointercancel', end);
      card.addEventListener('click', e => { if (moved) { e.preventDefault(); moved = false; } });
    });
  });

  /* ---------- Máquina de escribir ---------- */
  document.querySelectorAll('[data-type]').forEach(el => {
    const words = el.dataset.type.split('|');
    const go = () => {
      if (reduce) { el.textContent = words[0]; return; }
      let w = 0, i = 0, del = false;
      const step = () => {
        const word = words[w];
        el.textContent = word.slice(0, i);
        if (!del && i < word.length) { i++; setTimeout(step, 95); }
        else if (!del) { del = words.length > 1; setTimeout(step, 1900); }
        else if (i > 0) { i--; setTimeout(step, 40); }
        else { del = false; w = (w + 1) % words.length; setTimeout(step, 300); }
      };
      step();
    };
    const host = el.closest('[data-reveal]');
    if (host) DC.onReveal(host, go); else go();
  });

  /* ---------- Acordeón ---------- */
  document.querySelectorAll('.faq details').forEach(d => {
    d.addEventListener('toggle', () => {
      if (d.open) d.parentElement.querySelectorAll('details[open]').forEach(o => { if (o !== d) o.open = false; });
    });
  });

  /* ---------- Formularios → correo (FormSubmit). Si falla, abre el correo del visitante ya redactado ---------- */
  document.querySelectorAll('form[data-mail]').forEach(form => {
    const btn = form.querySelector('[type="submit"]'), ok = form.querySelector('.form-ok'), label = btn.innerHTML;
    form.addEventListener('submit', async e => {
      e.preventDefault();
      if (!form.reportValidity() || form.classList.contains('is-sending')) return;
      const data = {}, lines = [];
      [...form.elements].forEach(f => {
        if (!f.name || !f.value || (f.type === 'radio' && !f.checked)) return;
        data[f.dataset.label || f.name] = f.value;
        lines.push((f.dataset.label || f.name) + ': ' + f.value);
      });
      const subject = form.dataset.mail + (form.asunto && form.asunto.value ? ' · ' + form.asunto.value : '');
      form.classList.add('is-sending'); btn.disabled = true; btn.textContent = 'Enviando…';
      let sent = false;
      try {
        const r = await fetch('https://formsubmit.co/ajax/' + DC.CONTACT.email, {
          method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(Object.assign({ _subject: subject, _template: 'table', _replyto: form.email && form.email.value || undefined }, data))
        });
        const j = await r.json().catch(() => ({}));
        sent = r.ok && String(j.success) === 'true';
      } catch (err) { /* sin red o servicio caído */ }
      form.classList.remove('is-sending'); btn.disabled = false; btn.innerHTML = label;
      if (!sent) {
        location.href = 'mailto:' + DC.CONTACT.email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(lines.join('\n'));
        return;
      }
      form.reset(); form.classList.add('is-sent');
      if (ok) { ok.hidden = false; ok.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
    });
  });

  /* ---------- Ruta de vuelo fijada: el avión sigue la curva con el scroll ---------- */
  document.querySelectorAll('.flightpath[data-pin]').forEach(fp => {
    const track = fp.querySelector('.flightpath__track'), path = fp.querySelector('.fp-path'), done = fp.querySelector('.fp-done');
    const plane = fp.querySelector('.flightpath__plane'), stops = [...track.querySelectorAll('.stop')];
    if (!path) return;
    const len = path.getTotalLength();
    done.style.strokeDasharray = len; done.style.strokeDashoffset = len;
    const toTrack = (pt) => {
      const sp = new DOMPoint(pt.x, pt.y).matrixTransform(path.getScreenCTM()), tr = track.getBoundingClientRect();
      return { x: sp.x - tr.left, y: sp.y - tr.top };
    };
    const layoutStops = () => stops.forEach(s => {
      const p = toTrack(path.getPointAtLength(len * parseFloat(s.dataset.at)));
      const below = p.y < track.clientHeight * .62;
      s.style.left = (p.x - 11) + 'px';
      s.style.top = (below ? p.y - 11 : p.y - 200) + 'px';
      if (below) s.insertBefore(s.querySelector('.stop__pin'), s.firstChild); else s.insertBefore(s.querySelector('.stop__card'), s.firstChild);
    });
    let lastP = 0;
    const render = (p) => {
      if (!wide()) return;
      const shift = Math.max(0, track.scrollWidth - innerWidth + 80);
      track.style.transform = 'translate3d(' + (-p * shift).toFixed(1) + 'px,0,0)';
      const L = Math.max(0.001, p * len);
      const a = toTrack(path.getPointAtLength(L)), b = toTrack(path.getPointAtLength(Math.min(len, L + 2)));
      plane.style.transform = 'translate(' + a.x.toFixed(1) + 'px,' + a.y.toFixed(1) + 'px) rotate(' + (Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI).toFixed(1) + 'deg)';
      done.style.strokeDashoffset = (len - L).toFixed(1);
      stops.forEach(s => s.classList.toggle('is-on', p >= parseFloat(s.dataset.at) - .04));
    };
    fp.addEventListener('progress', e => { lastP = e.detail; render(lastP); });
    const relayout = () => {
      if (!wide()) { track.style.transform = ''; stops.forEach(s => { s.classList.add('is-on'); s.insertBefore(s.querySelector('.stop__pin'), s.firstChild); }); return; }
      track.style.transform = 'none'; layoutStops(); render(lastP);
    };
    addEventListener('resize', relayout);
    relayout();
  });

  /* Las páginas pueden registrar efectos propios antes de main.js con DC.ready = [fn] */
  (DC.ready || []).forEach(fn => fn(DC));
  DC.observeReveals();
  onScroll();
})();
