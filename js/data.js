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
  { href: 'servicios.html', label: 'Servicios', key: 'servicios', gate: 'A3', code: 'SER', icon: 'briefcase',
    desc: 'Para agencias y para público en general',
    pass: [['Público general', 'Visa americana'], ['Agencias', 'Atención 24/7'], ['Seguimiento', 'Global']] },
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
  email: 'lucy@destinosycrucerosselectos.com',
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
  { id: 'marilyn', name: 'Marilyn Figeroa', role: 'Reservaciones y ventas', phone: '33 3968 2000', wa: '523339682000', // PENDIENTE: confirmar si es "Figueroa"
    av: 'linear-gradient(150deg,#9FE3F2,#1E7FB8)', img: 'assets/img/equipo-marilyn.jpg' },
  { id: 'alexis', name: 'Alexis Arias', role: 'Marketing y desarrollo digital', phone: '771 240 4043', wa: '527712404043',
    av: 'linear-gradient(150deg,#7FD8CF,#0A1F44)', img: 'assets/img/equipo-alexis.jpg' }
];

/* Destinos más buscados por viajeros mexicanos (Despegar y Expedia, 2026) + Los Cabos y cruceros.
   Fotos CC0: fuentes en assets/img/LEEME.md */
DC.GALERIA = [
  { img: 'assets/img/destino-1.jpg', scene: 'beach', name: 'Cancún', tag: 'Nacional' },
  { img: 'assets/img/destino-3.jpg', scene: 'city', name: 'Madrid', tag: 'Internacional' },
  { img: 'assets/img/destino-7.jpg', scene: 'mountain', name: 'Riviera Maya', tag: 'Nacional' },
  { img: 'assets/img/destino-8.jpg', scene: 'night', name: 'Nueva York', tag: 'Internacional' },
  { img: 'assets/img/destino-4.jpg', scene: 'cruise', name: 'Cruceros', tag: 'Cruceros' },
  { img: 'assets/img/destino-2.jpg', scene: 'city', name: 'Ciudad de México', tag: 'Nacional' },
  { img: 'assets/img/destino-6.jpg', scene: 'night', name: 'Las Vegas', tag: 'Internacional' },
  { img: 'assets/img/destino-5.jpg', scene: 'beach', name: 'Puerto Vallarta', tag: 'Nacional' },
  { img: 'assets/img/destino-9.jpg', scene: 'beach', name: 'Los Cabos', tag: 'Nacional' }
];

/* Agencias que trabajan con Destino Click. bg = fondo propio del logo */
DC.AGENCIAS = [
  { name: 'Viajes Ultramar', img: 'assets/img/agencias/ultramar.png' },
  { name: 'Alviento Viajes', img: 'assets/img/agencias/alviento.jpg' },
  { name: 'Once Travel', img: 'assets/img/agencias/once.jpg', bg: '#E54D42' },
  { name: 'Viajes del Bosque', img: 'assets/img/agencias/bosque.jpg', bg: '#532D1A' },
  { name: 'G Travel', img: 'assets/img/agencias/gtravel.jpg' },
  { name: 'Wyn Travel', img: 'assets/img/agencias/wyn.jpg' }
];

/* Publicaciones de Instagram: cada postal abre su publicación */
DC.POSTS = [
  { img: 'assets/img/ig-1.jpg', url: 'https://www.instagram.com/p/DhN3OeiFKBp/', text: 'Un viaje también se siente en colores' },
  { img: 'assets/img/ig-2.jpg', url: 'https://www.instagram.com/p/DhLSpcSFGrn/', text: 'Parece que Santa ya terminó de repartir regalos…' },
  { img: 'assets/img/ig-3.jpg', url: 'https://www.instagram.com/p/DhItmQ8iXnS/', text: 'Necesitas llenar ese vacío' },
  { img: 'assets/img/ig-4.jpg', url: 'https://www.instagram.com/p/DhGIzSUFLw8/', text: '¿Qué viaje te toca según tu signo?' },
  { img: 'assets/img/ig-5.jpg', url: 'https://www.instagram.com/p/DhDkghVGx7h/', text: 'Los grandes viajes comienzan con una buena organización' }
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
