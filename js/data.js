/* Contenido compartido entre páginas — edita aquí y se actualiza en todo el sitio.
   REGLA: todo el texto sale de destinoclick.com o de las publicaciones de Destino Click.
   Lo que falte por confirmar con el cliente está marcado con  // PENDIENTE */
window.DC = window.DC || {};

/* gate/code = señalética de aeropuerto (decorativo). desc = frase real de cada página.
   pass = datos reales que aparecen en el pase de abordar del encabezado de cada subpágina. */
DC.NAV = [
  { href: 'nosotros.html', label: 'Nosotros', key: 'nosotros', gate: 'A1', code: 'NOS', icon: 'pin',
    desc: 'Tus sueños a un click',
    pass: [['Ubicación', 'Guadalajara'], ['Somos', 'Agencia mayorista'], ['Paquetes', 'Nacionales e internacionales']] },
  { href: 'agencias.html', label: 'Agencias', key: 'agencias', gate: 'A2', code: 'AGE', icon: 'handshake',
    desc: 'Trabajamos con agencias de viajes para coordinar itinerarios',
    pass: [['Trabajamos con', 'Agencias de viajes'], ['Coordinamos', 'Itinerarios'], ['Somos', 'El operador detrás']] },
  { href: 'destinos.html', label: 'Destinos', key: 'destinos', gate: 'B1', code: 'DES', icon: 'globe',
    desc: 'Cada lugar tiene su propia historia, su propio encanto',
    pass: [['Destinos', 'Nacionales'], ['Y también', 'Internacionales'], ['By', 'Destinos y Cruceros selectos']] },
  { href: 'experiencias.html', label: 'Experiencias', key: 'experiencias', gate: 'B2', code: 'EXP', icon: 'camera',
    desc: 'Viajar es la mejor forma de aprender sobre ti mismo',
    pass: [['Viaja', 'Solo o con tus queridos'], ['Comparte en', '@destino_click']] },
  { href: 'equipo.html', label: 'Equipo', key: 'equipo', gate: 'C1', code: 'EQU', icon: 'users',
    desc: 'Viaja hacia el éxito con el compromiso de vivir',
    pass: [['Integrantes', '4'], ['Base', 'Guadalajara']] },
  { href: 'contacto.html', label: 'Contacto', key: 'contacto', gate: 'C2', code: 'CON', icon: 'headset',
    desc: 'Ponte en contacto',
    pass: [['Teléfono', '+52 333 956 9239'], ['WhatsApp', 'Escríbenos'], ['Instagram', '@destino_click']] }
];

DC.CONTACT = {
  phone: '+52 333 956 9239',
  phoneHref: 'tel:+523339569239',
  whatsapp: '523339569239',
  city: 'Guadalajara, Jalisco',
  instagram: 'https://www.instagram.com/destino_click/',
  igHandle: '@destino_click',
  facebook: 'https://www.facebook.com/profile.php?id=100089603396377'
};

DC.wa = (msg) => 'https://wa.me/' + DC.CONTACT.whatsapp + '?text=' + encodeURIComponent(msg || 'Hola Destino Click, me gustaría más información.');

/* Equipo tal como aparece en destinoclick.com/equipo-dc */
DC.TEAM = [
  { id: 'cesar', name: 'César Rodríguez', role: 'Administración y ventas', phone: '33 1692 4789', wa: '523316924789',
    av: 'linear-gradient(150deg,#35B9DE,#0F3A7D)', img: 'assets/img/equipo-cesar.jpg' },
  { id: 'luz', name: 'Luz María Gamboa', role: 'Reservaciones y ventas', phone: '33 3956 9239', wa: '523339569239',
    av: 'linear-gradient(150deg,#5FD3C6,#0F9E9A)', img: 'assets/img/equipo-luz.jpg' },
  { id: 'marilyn', name: 'Marilyn Figeroa', role: 'Marketing y desarrollo digital', phone: '33 3968 2000', wa: '523339682000', // PENDIENTE: confirmar si es "Figueroa"
    av: 'linear-gradient(150deg,#9FE3F2,#1E7FB8)', img: 'assets/img/equipo-marilyn.jpg' },
  { id: 'alexis', name: 'Alexis Arias', role: '', phone: '771 240 4043', wa: '527712404043', // PENDIENTE: el sitio no indica su área
    av: 'linear-gradient(150deg,#7FD8CF,#0A1F44)', img: 'assets/img/equipo-alexis.jpg' }
];

/* Galería de destinos: en el sitio actual son fotos sin nombre. Sube las mismas fotos con estos nombres. */
DC.GALERIA = [
  { img: 'assets/img/destino-1.jpg', scene: 'beach' },
  { img: 'assets/img/destino-2.jpg', scene: 'city' },
  { img: 'assets/img/destino-3.jpg', scene: 'mountain' },
  { img: 'assets/img/destino-4.jpg', scene: 'cruise' },
  { img: 'assets/img/destino-5.jpg', scene: 'balloon' },
  { img: 'assets/img/destino-6.jpg', scene: 'beach' },
  { img: 'assets/img/destino-7.jpg', scene: 'night' },
  { img: 'assets/img/destino-8.jpg', scene: 'mountain' }
];

/* Misión, visión y valores: textos de destinoclick.com */
DC.MISION = 'Ofrecer un servicio personalizado, con seguridad y calidad durante todo el proceso.';
DC.VISION = 'Ser una agencia de viajes reconocida dentro y fuera de nuestra región por la excelencia en el trabajo y atención.';
DC.VALORES = [
  { t: 'Respeto', i: 'handshake' }, { t: 'Integridad', i: 'shield' }, { t: 'Confianza', i: 'heart' },
  { t: 'Compromiso', i: 'check' }, { t: 'Excelencia', i: 'star' }, { t: 'Puntualidad', i: 'clock' },
  { t: 'Formalidad', i: 'briefcase' }, { t: 'Humanidad', i: 'users' }, { t: 'Empatía', i: 'chat' }
];

DC.initials = (n) => n.split(' ').filter(Boolean).slice(0, 2).map(w => w[0]).join('');
