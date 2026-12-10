/* =========================================================
   MAQUETA: dibuja una página de ejemplo a partir de una configuración.
   La usan el armador, la galería de estilos y la portada.
   ========================================================= */
(function () {
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function iniciales(nombre) {
    const p = nombre.trim().split(/\s+/).filter(Boolean);
    if (!p.length) return 'TN';
    return (p[0][0] + (p[1] ? p[1][0] : p[0][1] || '')).toUpperCase();
  }

  // Elige texto claro u oscuro según el color de fondo
  function textoSobre(hex) {
    const h = hex.replace('#', '');
    const n = parseInt(h.length === 3 ? h.split('').map((x) => x + x).join('') : h, 16);
    const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
    const lum = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
    return lum > 0.6 ? '#111111' : '#FFFFFF';
  }

  const lineas = (n = 2) => `<span class="m-lineas">${'<i></i>'.repeat(n)}</span>`;
  const img = (extra = '') => `<div class="m-img ${extra}"></div>`;

  const SECCION = {
    servicios: () => `
      <section class="m-sec" data-sec="servicios"><h5 class="m-h">Lo que hacemos</h5>
        <div class="m-tarjetas">${[1, 2, 3].map((i) => `<div class="m-tarjeta" data-tilt><i class="m-ico"></i><b>Servicio ${i}</b>${lineas(2)}</div>`).join('')}</div>
      </section>`,
    productos: () => `
      <section class="m-sec" data-sec="productos"><h5 class="m-h">Productos destacados</h5>
        <div class="m-productos">${[1, 2, 3, 4].map((i) => `<div class="m-producto m-tarjeta" data-tilt>${img('m-img-c' + i)}<b>Producto ${i}</b><span class="m-precio">$000</span></div>`).join('')}</div>
      </section>`,
    galeria: (cfg) => cfg.efectos.includes('carrusel')
      ? `<section class="m-sec" data-sec="galeria"><h5 class="m-h">Galería</h5>
          <div class="swiper m-swiper"><div class="swiper-wrapper">${[1, 2, 3, 4, 5].map((i) => `<div class="swiper-slide">${img('m-img-c' + i)}</div>`).join('')}</div><div class="swiper-pagination"></div></div>
        </section>`
      : `<section class="m-sec" data-sec="galeria"><h5 class="m-h">Galería</h5>
          <div class="m-galeria">${[1, 2, 3, 4, 5, 6].map((i) => img('m-img-c' + i)).join('')}</div>
        </section>`,
    numeros: () => `
      <section class="m-sec m-sec-banda" data-sec="numeros">
        <div class="m-numeros">
          <div><b class="m-num" data-n="250" data-pre="+">+250</b><span>clientes</span></div>
          <div><b class="m-num" data-n="15">15</b><span>años</span></div>
          <div><b class="m-num" data-n="98" data-suf="%">98%</b><span>recomiendan</span></div>
        </div>
      </section>`,
    opiniones: () => `
      <section class="m-sec" data-sec="opiniones"><h5 class="m-h">Lo que dicen nuestros clientes</h5>
        <div class="m-opiniones">${['Excelente atención, totalmente recomendable.', 'Rápidos, claros y muy profesionales.'].map((t, i) => `<blockquote class="m-opinion m-tarjeta"><span class="m-estrellas">★★★★★</span><p>“${t}”</p><cite><i class="m-avatar"></i>Cliente ${i + 1}</cite></blockquote>`).join('')}</div>
      </section>`,
    planes: () => `
      <section class="m-sec" data-sec="planes"><h5 class="m-h">Planes</h5>
        <div class="m-planes">${['Básico', 'Estándar', 'Premium'].map((p, i) => `<div class="m-plan m-tarjeta ${i === 1 ? 'm-plan-destacado' : ''}" data-tilt><b>${p}</b><span class="m-precio-grande">$000</span>${lineas(3)}<span class="m-btn m-btn-chico">Elegir</span></div>`).join('')}</div>
      </section>`,
    equipo: () => `
      <section class="m-sec" data-sec="equipo"><h5 class="m-h">Nuestro equipo</h5>
        <div class="m-equipo">${['Dirección', 'Atención', 'Operación'].map((p) => `<div><i class="m-avatar m-avatar-grande"></i><b>${p}</b>${lineas(1)}</div>`).join('')}</div>
      </section>`,
    preguntas: () => `
      <section class="m-sec" data-sec="preguntas"><h5 class="m-h">Preguntas frecuentes</h5>
        <div class="m-preguntas">${['¿Cuáles son sus horarios?', '¿Hacen envíos?', '¿Qué formas de pago aceptan?'].map((p) => `<div class="m-pregunta"><span>${p}</span><b>+</b></div>`).join('')}</div>
      </section>`,
    ubicacion: () => `
      <section class="m-sec" data-sec="ubicacion"><h5 class="m-h">Visítanos</h5>
        <div class="m-ubicacion"><div class="m-mapa"><i class="m-pin"></i></div><div class="m-direccion"><b>Dirección</b>${lineas(2)}<b>Horario</b>${lineas(1)}<span class="m-btn m-btn-chico">Cómo llegar</span></div></div>
      </section>`,
    formulario: () => `
      <section class="m-sec" data-sec="formulario"><h5 class="m-h">Escríbenos</h5>
        <div class="m-form"><span class="m-input">Nombre</span><span class="m-input">Teléfono</span><span class="m-input m-input-alto">Mensaje</span><span class="m-btn">Enviar mensaje</span></div>
      </section>`,
    cuenta: () => `
      <section class="m-sec m-sec-banda" data-sec="cuenta"><h5 class="m-h">Faltan</h5>
        <div class="m-cuenta">${[['12', 'días'], ['08', 'horas'], ['45', 'min'], ['30', 'seg']].map(([n, l]) => `<div><b>${n}</b><span>${l}</span></div>`).join('')}</div>
      </section>`,
  };

  function portada(cfg, e) {
    const nombre = esc(cfg.nombre || 'Tu negocio');
    const titular = esc(cfg.titular || e.titular);
    const arte = `<div class="m-hero-arte"><div class="m-particulas"></div><i class="m-forma f1"></i><i class="m-forma f2"></i><i class="m-forma f3"></i></div>`;
    const texto = `
      <div class="m-hero-texto">
        <span class="m-kicker">${cfg.distribucion === 'perfil' ? 'Asesoría personal' : nombre}</span>
        <h4 class="m-titular"><span class="m-titular-txt">${titular}</span></h4>
        <p class="m-sub">${esc(e.sub)}</p>
        <div class="m-acciones"><span class="m-btn">${esc(e.cta)}</span><span class="m-btn m-btn-linea">Conocer más</span></div>
      </div>`;
    if (cfg.distribucion === 'perfil') {
      return `<section class="m-hero m-hero-perfil">${arte}<div class="m-perfil-foto"><i></i></div>${texto}</section>`;
    }
    if (cfg.distribucion === 'mosaico') {
      return `<section class="m-hero m-hero-mosaico">${texto}<div class="m-mosaico">${img('m-img-c1')}${img('m-img-c2')}${img('m-img-c3')}</div></section>`;
    }
    return `<section class="m-hero m-hero-${cfg.distribucion}">${arte}${texto}</section>`;
  }

  /**
   * cfg = { estilo, nombre, titular, distribucion, acento, fuente, secciones, efectos, dispositivo }
   */
  function render(contenedor, cfg) {
    const e = window.ESTILOS.find((x) => x.id === cfg.estilo) || window.ESTILOS[0];
    cfg = Object.assign({
      nombre: '', titular: '', distribucion: e.layout, acento: e.c.acc, fuente: e.fuente,
      secciones: window.SECCIONES_INICIALES, efectos: [], dispositivo: 'pc',
    }, cfg);
    const f = window.FUENTES[cfg.fuente] || window.FUENTES.moderna;
    const nombre = esc(cfg.nombre || 'Tu negocio');

    contenedor.dataset.dispositivo = cfg.dispositivo;
    contenedor.innerHTML = `
      <div class="m" data-estilo="${e.id}" data-layout="${cfg.distribucion}" style="
        --m-bg:${e.c.bg};--m-fg:${e.c.fg};--m-sup:${e.c.sup};--m-mut:${e.c.mut};
        --m-acc:${cfg.acento};--m-acc-txt:${textoSobre(cfg.acento)};
        --m-radio:${e.radio};--m-head:${f.head};--m-body:${f.body};">
        <header class="m-nav">
          <span class="m-logo">${esc(iniciales(cfg.nombre || 'Tu negocio'))}</span>
          <span class="m-nombre">${nombre}</span>
          <nav class="m-links"><span>Inicio</span><span>Nosotros</span><span>Servicios</span><span>Contacto</span></nav>
          <span class="m-hamb"><i></i><i></i><i></i></span>
        </header>
        ${portada(cfg, e)}
        ${cfg.secciones.map((s) => (SECCION[s] ? SECCION[s](cfg) : '')).join('')}
        <footer class="m-pie"><span>© ${new Date().getFullYear()} ${nombre}</span><span class="m-redes"><i></i><i></i><i></i></span></footer>
        ${cfg.efectos.includes('flotante') ? '<span class="m-wa" aria-hidden="true"><svg viewBox="0 0 24 24"><use href="#i-wa"/></svg></span>' : ''}
      </div>`;
    return contenedor.firstElementChild;
  }

  window.Maqueta = { render, textoSobre, esc };
})();
