/* =========================================================
   CONTENIDO EDITABLE DE LA PÁGINA
   Cambia aquí teléfono, correo, productos, estilos y preguntas.
   ========================================================= */
window.SITIO = {
  marca: 'Ezekiel Castillo',
  nombreCompleto: 'Víctor Ezekiel Castillo García',
  eslogan: 'Lo sueñas. Lo diseño. Lo cumplo.',
  telefono: '477 620 8570',
  telefonoLink: '+524776208570',
  whatsapp: '524776208570',
  correo: 'vc7024717@gmail.com',
  mensajeWhatsApp: 'Hola Ezekiel, vi tu página y me interesa una página web.',
};

/* ---------- Productos ----------
   grupo: vender | presentar | eventos | extra  */
window.PRODUCTOS = [
  { grupo: 'presentar', icono: 'landing', nombre: 'Landing page', que: 'Una página de una sola sección, directa y rápida, pensada para que el visitante haga una sola cosa: llamarte, escribirte o comprar.', ideal: 'Campañas, lanzamientos, promociones, anuncios en redes.' },
  { grupo: 'presentar', icono: 'empresa', nombre: 'Sitio web para empresa', que: 'Varias páginas (inicio, nosotros, servicios, contacto) con la imagen completa de tu negocio.', ideal: 'Empresas, fábricas, despachos, aseguradoras.' },
  { grupo: 'vender', icono: 'catalogo', nombre: 'Catálogo de productos', que: 'Tus productos con fotos, descripción y precio. El cliente arma su pedido y te llega por WhatsApp.', ideal: 'Tiendas, distribuidores, fábricas, artesanos.' },
  { grupo: 'vender', icono: 'tienda', nombre: 'Tienda en línea', que: 'Carrito de compras con pago en línea (tarjeta, transferencia u OXXO, según la plataforma que elijas).', ideal: 'Ropa, accesorios, productos que se envían.' },
  { grupo: 'presentar', icono: 'asesor', nombre: 'Página personal para asesores', que: 'Tu foto, tu experiencia, tus ofertas y un botón directo a tu WhatsApp. Tu tarjeta de presentación en internet.', ideal: 'Vendedores de autos, asesores de seguros, inmobiliarios.' },
  { grupo: 'vender', icono: 'menu', nombre: 'Menú digital con QR', que: 'Tu menú siempre actualizado. El cliente escanea el código en la mesa y lo ve en su celular.', ideal: 'Restaurantes, cafeterías, food trucks, bares.' },
  { grupo: 'eventos', icono: 'invitacion', nombre: 'Invitación digital', que: 'Invitación con cuenta regresiva, ubicación en mapa, itinerario, mesa de regalos y confirmación de asistencia.', ideal: 'Bodas, XV años, bautizos, graduaciones.' },
  { grupo: 'presentar', icono: 'portafolio', nombre: 'Portafolio profesional', que: 'Una galería cuidada para mostrar tu trabajo con la calidad que merece.', ideal: 'Fotógrafos, arquitectos, diseñadores, artistas.' },
  { grupo: 'presentar', icono: 'tarjeta', nombre: 'Tarjeta digital', que: 'Una mini página con tus datos, redes y botón para guardar tu contacto. Se comparte con un QR o un link.', ideal: 'Profesionistas, vendedores, emprendedores.' },
  { grupo: 'vender', icono: 'citas', nombre: 'Página con agenda de citas', que: 'Tus clientes eligen día y hora disponibles y reciben confirmación.', ideal: 'Consultorios, estéticas, barberías, talleres.' },
  { grupo: 'vender', icono: 'cotizador', nombre: 'Cotizador en línea', que: 'El cliente elige medidas u opciones y ve el precio al momento; la cotización te llega lista.', ideal: 'Imprentas, seguros, fabricantes, servicios por medida.' },
  { grupo: 'extra', icono: 'asistente', nombre: 'Asistente de preguntas', que: 'Una ventana de ayuda que responde las preguntas frecuentes de tus clientes a cualquier hora.', ideal: 'Negocios que reciben las mismas preguntas todos los días.' },
  { grupo: 'extra', icono: 'rediseno', nombre: 'Rediseño de tu página', que: 'Tomo tu página actual y la renuevo: más rápida, más moderna y que se vea bien en celular.', ideal: 'Páginas antiguas o que no generan contactos.' },
  { grupo: 'extra', icono: 'dominio', nombre: 'Dominio, hosting y correo', que: 'Te ayudo a registrar tu dirección (tunegocio.com.mx), publicarla y tener correo con tu nombre.', ideal: 'Quien empieza desde cero.' },
  { grupo: 'extra', icono: 'google', nombre: 'Aparecer en Google', que: 'Configuración básica para buscadores y de tu Perfil de Negocio en Google Maps.', ideal: 'Negocios que quieren que los encuentren cerca.' },
  { grupo: 'extra', icono: 'mantenimiento', nombre: 'Mantenimiento mensual', que: 'Actualizo precios, fotos, promociones y reviso que todo funcione, para que tú no te preocupes.', ideal: 'Negocios con cambios frecuentes.' },
];

/* ---------- Estilos de diseño (armador y galería) ----------
   Neutros: sirven para cualquier giro. "transmite" describe la sensación. */
window.ESTILOS = [
  { id: 'clasico', nombre: 'Clásico', transmite: 'Seriedad y confianza', layout: 'dividida', fuente: 'elegante', radio: 4,
    c: { bg: '#F5F7FA', fg: '#0E2238', sup: '#FFFFFF', mut: '#5B6B7F', acc: '#1F5FA8' },
    titular: 'Calidad y confianza en cada detalle', sub: 'Atención personalizada y resultados que se notan.', cta: 'Solicitar información' },
  { id: 'nocturno', nombre: 'Elegante oscuro', transmite: 'Exclusividad y prestigio', layout: 'centrada', fuente: 'lujo', radio: 0,
    c: { bg: '#0B0B0D', fg: '#F2EBDD', sup: '#17161A', mut: '#9B927F', acc: '#C9A45C' },
    titular: 'Una experiencia a otro nivel', sub: 'Pensado para quien busca lo mejor.', cta: 'Agendar una cita' },
  { id: 'minimal', nombre: 'Minimalista', transmite: 'Claridad y orden', layout: 'dividida', fuente: 'moderna', radio: 0,
    c: { bg: '#FFFFFF', fg: '#111111', sup: '#F3F3F3', mut: '#8A8A8A', acc: '#111111' },
    titular: 'Menos ruido. Más claridad.', sub: 'Lo importante, dicho de forma simple.', cta: 'Conócenos' },
  { id: 'vibrante', nombre: 'Vibrante', transmite: 'Energía y cercanía', layout: 'dividida', fuente: 'amigable', radio: 18,
    c: { bg: '#FFF8EC', fg: '#2B1B0E', sup: '#FFFFFF', mut: '#7A6450', acc: '#E8590C' },
    titular: '¡Lo que buscas está aquí!', sub: 'Atención rápida y trato directo por WhatsApp.', cta: 'Escríbenos ahora' },
  { id: 'suave', nombre: 'Suave', transmite: 'Calidez y delicadeza', layout: 'centrada', fuente: 'script', radio: 22,
    c: { bg: '#FBF6F3', fg: '#4A3540', sup: '#FFFFFF', mut: '#9C8790', acc: '#C78A9B' },
    titular: 'Hecho con cariño', sub: 'Cada detalle pensado especialmente para ti.', cta: 'Quiero saber más' },
  { id: 'tecno', nombre: 'Tecnológico', transmite: 'Innovación y vanguardia', layout: 'centrada', fuente: 'tecno', radio: 10,
    c: { bg: '#070B16', fg: '#E6ECFF', sup: '#0F1630', mut: '#7D89B0', acc: '#7C5CFF' },
    titular: 'El siguiente paso empieza aquí', sub: 'Soluciones modernas, rápidas y sin complicaciones.', cta: 'Empezar ahora' },
  { id: 'editorial', nombre: 'Editorial', transmite: 'Autoridad y conocimiento', layout: 'mosaico', fuente: 'elegante', radio: 0,
    c: { bg: '#F7F4EC', fg: '#1A1A1A', sup: '#FFFFFF', mut: '#6B665C', acc: '#B3261E' },
    titular: 'Ideas que vale la pena contar', sub: 'Novedades, consejos y noticias cada semana.', cta: 'Leer más' },
  { id: 'organico', nombre: 'Orgánico', transmite: 'Naturalidad y bienestar', layout: 'dividida', fuente: 'elegante', radio: 28,
    c: { bg: '#F1F4EC', fg: '#23331F', sup: '#FFFFFF', mut: '#6C7A63', acc: '#5E8C4A' },
    titular: 'Natural, como debe ser', sub: 'Cuidado y calidad en cada paso.', cta: 'Conocer más' },
  { id: 'audaz', nombre: 'Audaz', transmite: 'Fuerza e impacto', layout: 'portada', fuente: 'fuerte', radio: 4,
    c: { bg: '#0E0E10', fg: '#FFFFFF', sup: '#1A1A1E', mut: '#9A9AA5', acc: '#E10600' },
    titular: 'Hecho para destacar', sub: 'Rendimiento, servicio y respaldo en un solo lugar.', cta: 'Cotizar ahora' },
  { id: 'fresco', nombre: 'Fresco', transmite: 'Limpieza y tranquilidad', layout: 'dividida', fuente: 'moderna', radio: 14,
    c: { bg: '#F3FAFB', fg: '#0F3640', sup: '#FFFFFF', mut: '#5F8088', acc: '#139EAD' },
    titular: 'Atención que te hace sentir bien', sub: 'Agenda en línea en menos de un minuto.', cta: 'Agendar ahora' },
  { id: 'calido', nombre: 'Cálido', transmite: 'Hospitalidad y tradición', layout: 'portada', fuente: 'elegante', radio: 10,
    c: { bg: '#1C1410', fg: '#F7EBDD', sup: '#2A1E17', mut: '#BFA58C', acc: '#D9822B' },
    titular: 'Una tradición que se disfruta', sub: 'Te recibimos como en casa.', cta: 'Visítanos' },
  { id: 'galeria', nombre: 'Galería', transmite: 'Creatividad y estilo', layout: 'mosaico', fuente: 'fuerte', radio: 0,
    c: { bg: '#EDEAE4', fg: '#141414', sup: '#FFFFFF', mut: '#6E6A63', acc: '#3C4BE0' },
    titular: 'Trabajo que habla por sí solo', sub: 'Una muestra de lo que hacemos.', cta: 'Ver trabajos' },
  { id: 'personal', nombre: 'Personal', transmite: 'Cercanía y trato directo', layout: 'perfil', fuente: 'moderna', radio: 16,
    c: { bg: '#0F1B2D', fg: '#FFFFFF', sup: '#18283F', mut: '#9FB0C7', acc: '#2EB872' },
    titular: 'Te atiendo de principio a fin', sub: 'Asesoría personal, clara y sin rodeos.', cta: 'Escríbeme por WhatsApp' },
  { id: 'boutique', nombre: 'Boutique', transmite: 'Detalle y personalidad', layout: 'mosaico', fuente: 'moderna', radio: 12,
    c: { bg: '#FFFFFF', fg: '#151515', sup: '#F4F1EE', mut: '#777777', acc: '#D6336C' },
    titular: 'Lo nuevo ya llegó', sub: 'Envíos a todo México. Paga como prefieras.', cta: 'Ver catálogo' },
];

window.DISTRIBUCIONES = {
  dividida: 'Dividida', centrada: 'Centrada', portada: 'Imagen completa', mosaico: 'Mosaico', perfil: 'Perfil personal',
};

window.FUENTES = {
  elegante: { nombre: 'Elegante', head: "'Libre Caslon Display', Georgia, serif", body: "'Hanken Grotesk', system-ui, sans-serif" },
  moderna: { nombre: 'Moderna', head: "'Hanken Grotesk', system-ui, sans-serif", body: "'Hanken Grotesk', system-ui, sans-serif" },
  amigable: { nombre: 'Amigable', head: "'Fredoka', system-ui, sans-serif", body: "'Fredoka', system-ui, sans-serif" },
  fuerte: { nombre: 'Fuerte', head: "'Archivo Black', Impact, sans-serif", body: "'Hanken Grotesk', system-ui, sans-serif" },
  lujo: { nombre: 'Lujo', head: "'Italiana', Georgia, serif", body: "'Hanken Grotesk', system-ui, sans-serif" },
  script: { nombre: 'Romántica', head: "'Great Vibes', cursive", body: "'Hanken Grotesk', system-ui, sans-serif" },
  tecno: { nombre: 'Tecnológica', head: "'Space Mono', monospace", body: "'Hanken Grotesk', system-ui, sans-serif" },
};

window.SECCIONES = {
  servicios: 'Servicios', productos: 'Productos', galeria: 'Galería', numeros: 'Números',
  opiniones: 'Opiniones', planes: 'Planes y precios', equipo: 'Equipo', preguntas: 'Preguntas',
  ubicacion: 'Ubicación', formulario: 'Formulario', cuenta: 'Cuenta regresiva',
};
window.SECCIONES_INICIALES = ['servicios', 'galeria', 'numeros', 'opiniones', 'formulario'];

/* Efectos que se pueden activar en la vista previa (y la biblioteca que los hace posibles) */
window.EFECTOS = {
  entrada: { nombre: 'Animación de entrada', lib: 'GSAP' },
  escritura: { nombre: 'Texto que se escribe', lib: 'Typed.js' },
  particulas: { nombre: 'Fondo con partículas', lib: 'tsParticles' },
  tilt: { nombre: 'Tarjetas en 3D', lib: 'Vanilla-Tilt' },
  carrusel: { nombre: 'Carrusel de imágenes', lib: 'Swiper' },
  contadores: { nombre: 'Contadores animados', lib: 'CountUp.js' },
  parallax: { nombre: 'Movimiento parallax', lib: 'GSAP' },
  flotante: { nombre: 'Botón flotante de WhatsApp', lib: 'HTML y CSS' },
};
window.EFECTOS_INICIALES = ['entrada', 'escritura', 'tilt', 'contadores', 'flotante'];

/* ---------- Anatomía de una página ---------- */
window.ANATOMIA = [
  { id: 'menu', nombre: 'Menú', texto: 'La barra de arriba. Lleva tu logo y los accesos a cada parte de la página. En celular se convierte en un botón de tres líneas.' },
  { id: 'portada', nombre: 'Portada', texto: 'Lo primero que se ve. En 3 segundos debe decir quién eres, qué ofreces y qué hacer después.' },
  { id: 'cta', nombre: 'Botón de acción', texto: 'El botón principal: “Cotizar”, “Escribir por WhatsApp”, “Comprar”. Es lo que convierte una visita en un cliente.' },
  { id: 'servicios', nombre: 'Servicios o productos', texto: 'Lo que vendes, explicado de forma sencilla y ordenada, con fotos y, si quieres, precios.' },
  { id: 'confianza', nombre: 'Confianza', texto: 'Opiniones de clientes, años de experiencia, certificaciones o marcas con las que trabajas.' },
  { id: 'contacto', nombre: 'Contacto', texto: 'Teléfono, mapa, horario y formulario. Todo lo necesario para que te encuentren sin batallar.' },
  { id: 'pie', nombre: 'Pie de página', texto: 'La parte final: redes sociales, aviso de privacidad y datos legales de tu negocio.' },
  { id: 'flotante', nombre: 'Botón flotante', texto: 'El botón de WhatsApp que siempre está visible, en cualquier parte de la página.' },
];

/* ---------- Glosario ---------- */
window.GLOSARIO = [
  ['Dominio', 'Es la dirección de tu página, por ejemplo tunegocio.com.mx. Se renueva cada año y debe quedar a tu nombre.'],
  ['Hosting', 'Es el lugar (un servidor) donde vive tu página para que esté disponible las 24 horas.'],
  ['Certificado SSL', 'Es el candado que aparece junto a la dirección. Indica que la conexión es segura y Google lo toma en cuenta.'],
  ['Diseño responsivo', 'Que la página se acomode sola a cualquier pantalla: celular, tableta o computadora.'],
  ['SEO', 'Las prácticas para que Google entienda tu página y la muestre cuando alguien busca lo que ofreces.'],
  ['Landing page', 'Una página de una sola sección enfocada en un objetivo: que te escriban, que compren o que se registren.'],
  ['Llamado a la acción (CTA)', 'El botón o frase que invita a hacer algo: “Cotiza ahora”, “Escríbenos”.'],
  ['Perfil de Negocio de Google', 'Tu ficha en Google Maps con horario, fotos, opiniones y teléfono. Es gratis y muy importante para negocios locales.'],
];

/* ---------- Preguntas frecuentes ---------- */
window.PREGUNTAS = [
  ['¿Cuánto cuesta una página web?', 'Depende de lo que necesites: no cuesta lo mismo una landing page que una tienda en línea. Platicamos tu idea y te entrego una cotización por escrito, sin compromiso.'],
  ['¿Cuánto tiempo tarda?', 'El plazo exacto queda escrito en el contrato antes de empezar. Corre a partir de que recibo el anticipo y el material (textos, logo y fotos).'],
  ['¿Por qué se pide un anticipo?', 'El anticipo aparta tu lugar en mi agenda y cubre la planeación y el diseño inicial. Siempre recibes un recibo firmado y el contrato explica qué pasa en cada caso.'],
  ['¿Qué pasa si quiero cambios?', 'Cada proyecto incluye rondas de cambios. Los ajustes dentro de lo acordado no tienen costo; lo que sea nuevo se cotiza aparte y por escrito antes de hacerlo.'],
  ['¿La página es mía?', 'Sí. Al liquidar, el diseño y el contenido son tuyos, y el dominio se registra a tu nombre.'],
  ['¿Se verá bien en el celular?', 'Sí. Todas las páginas se diseñan primero pensando en el celular, que es donde la mayoría de tus clientes la va a ver.'],
  ['¿Y si después necesito actualizarla?', 'Puedes pedirme cambios cuando quieras o contratar mantenimiento mensual. Después de la entrega tienes un periodo de soporte para corregir cualquier falla sin costo.'],
  ['¿Necesito tener logo y fotos?', 'Ayuda mucho, pero no es obligatorio. Puedo orientarte con fotos de banco de imágenes, textos y una imagen básica para empezar.'],
];
