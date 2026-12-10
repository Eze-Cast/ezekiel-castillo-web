/* =========================================================
   EZEKIEL CASTILLO · Lógica de la página
   Bibliotecas: GSAP (ScrollTrigger, SplitText, Flip), Lenis, Swiper,
   Vanilla-Tilt, Typed.js, CountUp.js, SortableJS, tsParticles,
   Leaflet y QR Code Styling (estas tres se cargan solo cuando se necesitan).
   ========================================================= */
(function () {
  'use strict';

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const S = window.SITIO;
  const reducido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const tactil = window.matchMedia('(hover: none)').matches;
  const hayGSAP = typeof window.gsap !== 'undefined';
  const esc = window.Maqueta.esc;

  if (hayGSAP) {
    gsap.registerPlugin(ScrollTrigger, SplitText, Flip);
    gsap.defaults({ ease: 'power3.out', duration: 0.8 });
  }

  /* ---------- Utilidades ---------- */
  const cargados = {};
  function cargar(url) {
    if (cargados[url]) return cargados[url];
    cargados[url] = new Promise((ok, mal) => {
      const css = url.endsWith('.css');
      const el = document.createElement(css ? 'link' : 'script');
      if (css) { el.rel = 'stylesheet'; el.href = url; } else { el.src = url; el.async = true; }
      el.onload = ok; el.onerror = mal;
      document.head.appendChild(el);
    });
    return cargados[url];
  }
  function alVer(el, cb, margen = '200px') {
    if (!el) return;
    const io = new IntersectionObserver((ents) => {
      ents.forEach((en) => { if (en.isIntersecting) { io.disconnect(); cb(); } });
    }, { rootMargin: margen });
    io.observe(el);
  }
  const waLink = (msg) => `https://wa.me/${S.whatsapp}?text=${encodeURIComponent(msg)}`;
  const aviso = (txt) => {
    const a = $('#aviso'); a.textContent = txt; a.classList.add('visible');
    clearTimeout(aviso.t); aviso.t = setTimeout(() => a.classList.remove('visible'), 2400);
  };

  /* ---------- Contacto en toda la página ---------- */
  $$('[data-wa]').forEach((a) => { a.href = waLink(S.mensajeWhatsApp); a.target = '_blank'; a.rel = 'noopener'; });
  $$('[data-tel]').forEach((a) => { a.href = `tel:${S.telefonoLink}`; });
  $$('[data-correo]').forEach((a) => { a.href = `mailto:${S.correo}?subject=${encodeURIComponent('Cotización de página web')}`; });
  $('#anio').textContent = new Date().getFullYear();
  $('#copiar-tel').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(S.telefono.replace(/\s/g, '')); aviso('Número copiado'); }
    catch { aviso(S.telefono); }
  });

  /* ---------- Desplazamiento suave (Lenis) ---------- */
  let lenis = null;
  function crearLenis() {
    if (reducido || typeof window.Lenis === 'undefined') return;
    lenis = new Lenis({ lerp: 0.1, smoothWheel: true, wheelMultiplier: 1 });
    if (hayGSAP) lenis.on('scroll', ScrollTrigger.update);
  }
  crearLenis();
  if (hayGSAP) {
    gsap.ticker.add((t) => { if (lenis) lenis.raf(t * 1000); });
    gsap.ticker.lagSmoothing(0);
  }
  const irA = (destino) => {
    const cab = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--cab'), 10) || 70;
    if (lenis) lenis.scrollTo(destino, { offset: -cab + 1, duration: 1.3 });
    else (typeof destino === 'string' ? $(destino) : destino).scrollIntoView({ behavior: reducido ? 'auto' : 'smooth' });
  };
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute('href');
    if (id.length < 2 || !$(id)) return;
    e.preventDefault();
    cerrarMenu();
    irA(id);
    history.replaceState(null, '', id);
  });
  const lenisToggle = $('#lenis-toggle');
  if (reducido) lenisToggle.checked = false;
  lenisToggle.addEventListener('change', () => {
    if (lenisToggle.checked) { if (!lenis) crearLenis(); aviso('Desplazamiento suave activado'); }
    else { if (lenis) { lenis.destroy(); lenis = null; } aviso('Desplazamiento suave desactivado'); }
  });

  /* ---------- Cabecera, progreso y sección actual ---------- */
  const cab = $('#cabecera');
  let ultimoY = 0;
  function alDesplazar() {
    const y = window.scrollY;
    cab.classList.toggle('solida', y > 30);
    cab.classList.toggle('oculta', y > 500 && y > ultimoY && !document.body.classList.contains('menu-abierto'));
    ultimoY = y;
    const max = document.documentElement.scrollHeight - innerHeight;
    $('#progreso').style.transform = `scaleX(${max > 0 ? y / max : 0})`;
  }
  window.addEventListener('scroll', alDesplazar, { passive: true });
  alDesplazar();

  const enlacesNav = $$('.nav a');
  const io = new IntersectionObserver((ents) => {
    ents.forEach((en) => {
      if (en.isIntersecting) enlacesNav.forEach((a) => a.classList.toggle('actual', a.getAttribute('href') === '#' + en.target.id));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  $$('main section[id]').forEach((s) => io.observe(s));

  /* ---------- Menú móvil ---------- */
  const hamb = $('#hamburguesa'), menu = $('#menu-movil');
  function abrirMenu() {
    menu.hidden = false; hamb.setAttribute('aria-expanded', 'true'); hamb.setAttribute('aria-label', 'Cerrar menú');
    document.body.classList.add('menu-abierto'); if (lenis) lenis.stop();
    if (hayGSAP && !reducido) {
      gsap.fromTo(menu, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 0.6, ease: 'power4.inOut' });
      gsap.from($$('nav a', menu), { y: 40, opacity: 0, stagger: 0.04, delay: 0.25, duration: 0.6 });
    }
  }
  function cerrarMenu() {
    if (menu.hidden) return;
    menu.hidden = true; hamb.setAttribute('aria-expanded', 'false'); hamb.setAttribute('aria-label', 'Abrir menú');
    document.body.classList.remove('menu-abierto'); if (lenis) lenis.start();
  }
  hamb.addEventListener('click', () => (menu.hidden ? abrirMenu() : cerrarMenu()));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') cerrarMenu(); });

  /* ---------- Portada ---------- */
  $$('[data-mini]').forEach((el) => {
    window.Maqueta.render(el, { estilo: el.dataset.mini, nombre: el.dataset.mini === 'nocturno' ? 'Casa Aurum' : el.dataset.mini === 'vibrante' ? 'Mercado Sol' : 'Clínica Vida', secciones: ['servicios', 'numeros', 'opiniones'], dispositivo: el.dataset.dispositivo || 'pc' });
  });

  function animarPortada() {
    const intro = $('#intro');
    if (!hayGSAP || reducido) { intro.classList.add('listo'); iniciarEscritura(); return; }
    const titulo = $('#portada-titulo');
    const split = SplitText.create(titulo, { type: 'words' });
    const tl = gsap.timeline();
    tl.from('.intro-c', { rotate: -120, scale: 0.6, opacity: 0, transformOrigin: '50% 50%', duration: 0.9, ease: 'power3.inOut' })
      .from('.intro-e', { scaleX: 0, transformOrigin: '0% 50%', stagger: 0.08, duration: 0.5 }, '-=0.35')
      .to(intro, { clipPath: 'inset(0 0 100% 0)', duration: 0.8, ease: 'power4.inOut' }, '+=0.15')
      .set(intro, { display: 'none' })
      .from(split.words, { yPercent: 110, stagger: 0.05, duration: 1, ease: 'power4.out' }, '-=0.35')
      .from(['.portada-firma', '.portada-sub', '.portada-desc', '.portada-botones', '.portada-garantias li'], { y: 24, opacity: 0, stagger: 0.07, duration: 0.8 }, '-=0.7')
      .from('.flot', { y: 80, opacity: 0, rotate: (i) => [-6, 5, -3][i], stagger: 0.12, duration: 1.1, ease: 'expo.out' }, '-=1')
      .from('.portada-sello', { scale: 0.7, opacity: 0, rotate: -40, duration: 1.4, ease: 'expo.out' }, '<')
      .add(iniciarEscritura, '-=0.6');
  }
  function iniciarEscritura() {
    if (typeof window.Typed === 'undefined' || reducido) return;
    new Typed('#escribe', {
      strings: ['tu negocio.', 'tu empresa.', 'tu tienda.', 'tu consultorio.', 'tu restaurante.', 'tu evento.', 'tus ideas.'],
      typeSpeed: 55, backSpeed: 30, backDelay: 1800, loop: true, smartBackspace: true,
    });
  }
  if (document.readyState === 'complete') animarPortada(); else window.addEventListener('load', animarPortada);

  // Parallax con el mouse
  if (hayGSAP && !reducido && !tactil) {
    const capas = $$('#portada-visual [data-prof]').map((el) => ({
      x: gsap.quickTo(el, 'x', { duration: 1.1, ease: 'power3' }),
      y: gsap.quickTo(el, 'y', { duration: 1.1, ease: 'power3' }),
      p: parseFloat(el.dataset.prof),
    }));
    $('.portada').addEventListener('pointermove', (e) => {
      const nx = e.clientX / innerWidth - 0.5, ny = e.clientY / innerHeight - 0.5;
      capas.forEach((c) => { c.x(nx * 40 * c.p); c.y(ny * 30 * c.p); });
    });
  }
  if (hayGSAP && !reducido) {
    gsap.to('.portada-reja', { yPercent: 18, ease: 'none', scrollTrigger: { trigger: '.portada', start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to('.flotantes', { yPercent: -10, ease: 'none', scrollTrigger: { trigger: '.portada', start: 'top top', end: 'bottom top', scrub: true } });
  }

  /* ---------- Revelado general de títulos ---------- */
  if (hayGSAP && !reducido) {
    $$('.seccion-cabeza').forEach((c) => {
      gsap.from(c.children, { y: 40, opacity: 0, stagger: 0.1, duration: 1, scrollTrigger: { trigger: c, start: 'top 85%' } });
    });
  }

  /* ---------- Productos con filtro animado (GSAP Flip) ---------- */
  const lista = $('#productos-lista');
  const grupos = { presentar: 'Para presentarte', vender: 'Para vender', eventos: 'Para eventos', extra: 'Servicio extra' };
  lista.innerHTML = window.PRODUCTOS.map((p) => `
    <li class="producto" data-grupo="${p.grupo}">
      <svg aria-hidden="true"><use href="#p-${p.icono}"/></svg>
      <h3>${esc(p.nombre)}</h3>
      <p>${esc(p.que)}</p>
      <p class="ideal"><b>Ideal para:</b> ${esc(p.ideal)}</p>
    </li>`).join('');
  $$('.filtro').forEach((b) => b.addEventListener('click', () => {
    const f = b.dataset.filtro;
    $$('.filtro').forEach((x) => { x.classList.toggle('activo', x === b); x.setAttribute('aria-pressed', x === b); });
    const items = $$('.producto', lista);
    const estado = hayGSAP ? Flip.getState(items) : null;
    items.forEach((it) => { it.hidden = !(f === 'todos' || it.dataset.grupo === f); });
    if (estado && !reducido) {
      Flip.from(estado, {
        duration: 0.6, ease: 'power3.inOut', absolute: true, stagger: 0.02,
        onEnter: (els) => gsap.fromTo(els, { opacity: 0, scale: 0.94 }, { opacity: 1, scale: 1, duration: 0.5 }),
        onLeave: (els) => gsap.to(els, { opacity: 0, scale: 0.94, duration: 0.3 }),
      });
    }
  }));
  if (hayGSAP && !reducido) {
    ScrollTrigger.batch('.producto', { start: 'top 90%', once: true, onEnter: (b) => gsap.from(b, { y: 50, opacity: 0, stagger: 0.07, duration: 0.9 }) });
  }

  /* ---------- Frase de libertad: palabra por palabra ---------- */
  if (hayGSAP && !reducido) {
    const t = $('[data-revelar-palabras]');
    const sp = SplitText.create(t, { type: 'words', wordsClass: 'lib-palabra' });
    gsap.fromTo(sp.words, { opacity: 0.15 }, { opacity: 1, stagger: 0.08, ease: 'none', scrollTrigger: { trigger: t, start: 'top 80%', end: 'bottom 45%', scrub: true } });
    gsap.from('.libertad-lista li', { x: 40, opacity: 0, stagger: 0.1, scrollTrigger: { trigger: '.libertad-lista', start: 'top 80%' } });
  }
  iniciarVisor();


  /* ---------- Visor interactivo: "tu página, tus reglas" ---------- */
  function iniciarVisor() {
    const visor = $('#visor'), botones = $$('.lib-item'), escenas = $$('.visor-escena', visor);
    if (!visor) return;
    const anim = hayGSAP && !reducido;
    let actual = 0, auto = null, parar = [];
    const PALETAS = [
      ['#D9B45A', '#0A0A0B', '#F3F1EC'], ['#5B7BFF', '#0E1530', '#EAF0FF'], ['#FF7A5C', '#2A1410', '#FFF1EC'],
      ['#3DD6A3', '#0B2A22', '#E9FFF7'], ['#A98BFF', '#1B1433', '#F4EFFF'], ['#111111', '#F3F1EC', '#111111'],
    ];
    const ponerPaleta = (i) => {
      const [a, b, c] = PALETAS[i % PALETAS.length];
      const e = $('#esc-colores');
      e.style.setProperty('--p1', a); e.style.setProperty('--p2', b); e.style.setProperty('--p3', c);
    };
    ponerPaleta(0);

    const ESCENAS = {
      colores() { let i = 0; const t = setInterval(() => ponerPaleta(++i), 1100); return () => clearInterval(t); },
      secciones() {
        const caja = $('#esc-bloques');
        const t = setInterval(() => {
          const st = hayGSAP ? Flip.getState(caja.children) : null;
          const hijos = Array.from(caja.children);
          const mover = hijos[1 + Math.floor(Math.random() * (hijos.length - 1))];
          caja.insertBefore(mover, hijos[1 + Math.floor(Math.random() * (hijos.length - 1))]);
          if (st) Flip.from(st, { duration: 0.6, ease: 'power3.inOut' });
        }, 1300);
        return () => clearInterval(t);
      },
      textos() {
        if (!window.Typed) return () => {};
        const ty = new Typed('#esc-tipeo', { strings: ['Hacemos pan como lo hacía la abuela.', 'Asesoría honesta, sin letras chiquitas.', 'Tu evento, tal como lo soñaste.', 'Cortes clásicos, trato de barrio.'], typeSpeed: 38, backSpeed: 18, backDelay: 1400, loop: true });
        return () => ty.destroy();
      },
      funciones() {
        if (!hayGSAP) return () => {};
        const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.4 })
          .fromTo('#esc-funciones span', { scale: 0.4, opacity: 0, y: 14 }, { scale: 1, opacity: 1, y: 0, stagger: 0.12, duration: 0.45, ease: 'back.out(2)' })
          .to('#esc-funciones span', { opacity: 0.25, stagger: { each: 0.08, from: 'random' }, duration: 0.3 }, '+=1.4')
          .to('#esc-funciones span', { opacity: 1, duration: 0.3 });
        return () => { tl.kill(); gsap.set('#esc-funciones span', { clearProps: 'all' }); };
      },
      aprueba() {
        if (!hayGSAP) return () => {};
        const tl = gsap.timeline({ repeat: -1, repeatDelay: 1.2 })
          .fromTo('#esc-aprueba b', { scale: 0 }, { scale: 1, stagger: 0.45, duration: 0.4, ease: 'back.out(3)' })
          .fromTo('.esc-sello', { scale: 2.2, opacity: 0, rotate: -25 }, { scale: 1, opacity: 1, rotate: -10, duration: 0.35, ease: 'power4.in' }, '+=0.2');
        return () => { tl.kill(); gsap.set(['#esc-aprueba b', '.esc-sello'], { clearProps: 'all' }); };
      },
    };

    function mostrar(i, manual) {
      actual = i;
      const b = botones[i];
      parar.forEach((f) => f()); parar = [];
      botones.forEach((x, j) => { x.setAttribute('aria-pressed', j === i); $('.lib-tiempo', x).classList.remove('corre'); });
      escenas.forEach((e) => e.classList.toggle('activa', e.dataset.escena === b.dataset.escena));
      visor.style.setProperty('--c', getComputedStyle(b).getPropertyValue('--c'));
      $('#visor-etiqueta').textContent = b.dataset.etiqueta;
      if (anim) {
        parar.push(ESCENAS[b.dataset.escena]());
        gsap.fromTo($('.visor-escena.activa > *', visor), { y: 24, opacity: 0, scale: 0.97 }, { y: 0, opacity: 1, scale: 1, duration: 0.7, ease: 'power3.out' });
      }
      if (manual) { clearInterval(auto); auto = null; }
      else if (auto && anim) { void b.offsetWidth; $('.lib-tiempo', b).classList.add('corre'); }
    }
    botones.forEach((b, i) => {
      b.addEventListener('click', () => mostrar(i, true));
      if (!tactil) b.addEventListener('mouseenter', () => mostrar(i, true));
    });
    let tocado = false;
    botones.forEach((b) => b.addEventListener('click', () => { tocado = true; }));
    const obs = new IntersectionObserver(([en]) => {
      if (en.isIntersecting && !auto && anim && !tocado) {
        auto = setInterval(() => mostrar((actual + 1) % botones.length), 5000);
        mostrar(actual);
      } else if (!en.isIntersecting && auto) {
        clearInterval(auto); auto = null; parar.forEach((f) => f()); parar = [];
      }
    }, { threshold: 0.35 });
    obs.observe(visor);
    if (!anim) mostrar(0, true);
  }

  /* =========================================================
     ARMA TU PÁGINA
     ========================================================= */
  const E = window.ESTILOS;
  const COLORES = ['#1F5FA8', '#C9A45C', '#111111', '#E8590C', '#C78A9B', '#7C5CFF', '#B3261E', '#5E8C4A', '#E10600', '#139EAD', '#2EB872', '#D6336C'];
  const estado = {
    estilo: 'clasico', nombre: '', titular: '',
    distribucion: E[0].layout, acento: E[0].c.acc, fuente: E[0].fuente,
    secciones: Object.keys(window.SECCIONES).map((id) => ({ id, on: window.SECCIONES_INICIALES.includes(id) })),
    efectos: new Set(window.EFECTOS_INICIALES), dispositivo: 'pc',
  };
  const maquetaEl = $('#maqueta'), pantalla = $('#pantalla'), navegador = $('#navegador');
  let limpiezas = [];

  // Controles
  $('#a-estilos').innerHTML = E.map((e) => `
    <button type="button" class="op-estilo" data-estilo="${e.id}" aria-pressed="false">
      <span class="op-muestra" aria-hidden="true"><i style="background:${e.c.bg}"></i><i style="background:${e.c.sup}"></i><i style="background:${e.c.fg}"></i><i style="background:${e.c.acc}"></i></span>
      <b>${esc(e.nombre)}</b><span>${esc(e.transmite)}</span>
    </button>`).join('');
  $('#a-distribucion').innerHTML = Object.entries(window.DISTRIBUCIONES).map(([k, v]) => `<button type="button" class="chip" data-dist="${k}" aria-pressed="false">${v}</button>`).join('');
  $('#a-colores').innerHTML = COLORES.map((c) => `<button type="button" class="color" data-color="${c}" style="background:${c}" aria-label="Color ${c}" aria-pressed="false"></button>`).join('')
    + `<label class="color-libre"><input type="color" id="a-color-libre" value="#C2A46B" aria-label="Elegir cualquier color">Otro color</label>`;
  $('#a-fuentes').innerHTML = Object.entries(window.FUENTES).map(([k, f]) => `<button type="button" class="chip" data-fuente="${k}" aria-pressed="false" style="font-family:${f.head.replace(/"/g, "'")}">${f.nombre}</button>`).join('');
  $('#a-efectos').innerHTML = Object.entries(window.EFECTOS).map(([k, f]) => `
    <label class="efecto"><span>${f.nombre}<small>${f.lib}</small></span><input type="checkbox" data-efecto="${k}"></label>`).join('');

  function pintarSecciones() {
    $('#a-secciones').innerHTML = estado.secciones.map((s) => `
      <li class="sec-item ${s.on ? '' : 'inactiva'}" data-sec="${s.id}">
        <span class="sec-asa" aria-hidden="true"><svg class="ico"><use href="#i-arrastrar"/></svg></span>
        <label>${window.SECCIONES[s.id]}<input type="checkbox" ${s.on ? 'checked' : ''} aria-label="Mostrar ${window.SECCIONES[s.id]}"></label>
      </li>`).join('');
  }
  pintarSecciones();
  if (window.Sortable) {
    Sortable.create($('#a-secciones'), {
      handle: '.sec-asa', animation: 220, easing: 'cubic-bezier(.22,1,.36,1)',
      onEnd: () => {
        const orden = $$('#a-secciones .sec-item').map((li) => li.dataset.sec);
        estado.secciones.sort((a, b) => orden.indexOf(a.id) - orden.indexOf(b.id));
        actualizar();
      },
    });
  }

  function marcarControles() {
    $$('.op-estilo').forEach((b) => b.setAttribute('aria-pressed', b.dataset.estilo === estado.estilo));
    $$('[data-dist]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.dist === estado.distribucion));
    $$('.color').forEach((b) => b.setAttribute('aria-pressed', b.dataset.color.toLowerCase() === estado.acento.toLowerCase()));
    $$('[data-fuente]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.fuente === estado.fuente));
    $$('[data-efecto]').forEach((i) => { i.checked = estado.efectos.has(i.dataset.efecto); });
  }

  function elegirEstilo(id) {
    const e = E.find((x) => x.id === id);
    estado.estilo = id; estado.distribucion = e.layout; estado.acento = e.c.acc; estado.fuente = e.fuente;
    $('#a-color-libre').value = e.c.acc;
  }

  // Eventos de controles
  $('#a-estilos').addEventListener('click', (ev) => { const b = ev.target.closest('.op-estilo'); if (!b) return; elegirEstilo(b.dataset.estilo); actualizar(); });
  $('#a-distribucion').addEventListener('click', (ev) => { const b = ev.target.closest('[data-dist]'); if (!b) return; estado.distribucion = b.dataset.dist; actualizar(); });
  $('#a-colores').addEventListener('click', (ev) => { const b = ev.target.closest('.color'); if (!b) return; estado.acento = b.dataset.color; actualizar(); });
  $('#a-color-libre').addEventListener('input', (ev) => { estado.acento = ev.target.value; actualizarSuave(); });
  $('#a-fuentes').addEventListener('click', (ev) => { const b = ev.target.closest('[data-fuente]'); if (!b) return; estado.fuente = b.dataset.fuente; actualizar(); });
  $('#a-secciones').addEventListener('change', (ev) => {
    const li = ev.target.closest('.sec-item'); if (!li) return;
    const s = estado.secciones.find((x) => x.id === li.dataset.sec); s.on = ev.target.checked;
    li.classList.toggle('inactiva', !s.on);
    actualizar(s.on ? s.id : null);
  });
  $('#a-efectos').addEventListener('change', (ev) => {
    const k = ev.target.dataset.efecto; if (!k) return;
    ev.target.checked ? estado.efectos.add(k) : estado.efectos.delete(k);
    actualizar();
  });
  let tNombre;
  $('#a-nombre').addEventListener('input', (ev) => { estado.nombre = ev.target.value.trim(); textosEnVivo(); clearTimeout(tNombre); tNombre = setTimeout(actualizarFicha, 200); });
  $('#a-titular').addEventListener('input', (ev) => { estado.titular = ev.target.value.trim(); textosEnVivo(); clearTimeout(tNombre); tNombre = setTimeout(actualizarFicha, 200); });
  $$('[data-dispositivo]', $('.vista-dispositivo')).forEach((b) => b.addEventListener('click', () => {
    estado.dispositivo = b.dataset.dispositivo;
    $$('[data-dispositivo]', $('.vista-dispositivo')).forEach((x) => { x.classList.toggle('activo', x === b); x.setAttribute('aria-pressed', x === b); });
    navegador.classList.toggle('movil', estado.dispositivo === 'movil');
    actualizar();
  }));
  $('#sorpresa').addEventListener('click', () => {
    const r = (a) => a[Math.floor(Math.random() * a.length)];
    elegirEstilo(r(E).id);
    if (Math.random() > 0.5) estado.acento = r(COLORES);
    if (Math.random() > 0.6) estado.fuente = r(Object.keys(window.FUENTES));
    if (Math.random() > 0.6) estado.distribucion = r(Object.keys(window.DISTRIBUCIONES));
    estado.secciones.forEach((s) => { s.on = Math.random() > 0.45; });
    estado.secciones.sort(() => Math.random() - 0.5);
    Object.keys(window.EFECTOS).forEach((k) => (Math.random() > 0.4 ? estado.efectos.add(k) : estado.efectos.delete(k)));
    pintarSecciones();
    actualizar();
    pantalla.scrollTop = 0;
  });

  function slug(t) {
    return (t || 'tunegocio').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '') || 'tunegocio';
  }

  // Actualiza solo textos (sin volver a dibujar) mientras el cliente escribe
  function textosEnVivo() {
    const m = maquetaEl.firstElementChild; if (!m) return;
    const nombre = estado.nombre || 'Tu negocio';
    const e = E.find((x) => x.id === estado.estilo);
    const p = nombre.split(/\s+/).filter(Boolean);
    $('.m-logo', m).textContent = ((p[0] || 'T')[0] + (p[1] ? p[1][0] : (p[0] || 'TN')[1] || '')).toUpperCase();
    $('.m-nombre', m).textContent = nombre;
    const k = $('.m-kicker', m); if (k && estado.distribucion !== 'perfil') k.textContent = nombre;
    const pie = $('.m-pie span', m); if (pie) pie.textContent = `© ${new Date().getFullYear()} ${nombre}`;
    if (tipeo) { tipeo.destroy(); tipeo = null; }
    $('.m-titular', m).innerHTML = `<span class="m-titular-txt">${esc(estado.titular || e.titular)}</span>`;
    $('#navegador-url').textContent = `www.${slug(estado.nombre)}.com.mx`;
  }

  let tipeo = null, enfocar = null;
  function actualizar(seccionNueva) {
    marcarControles();
    limpiar();
    const cfg = {
      estilo: estado.estilo, nombre: estado.nombre, titular: estado.titular,
      distribucion: estado.distribucion, acento: estado.acento, fuente: estado.fuente,
      secciones: estado.secciones.filter((s) => s.on).map((s) => s.id),
      efectos: Array.from(estado.efectos), dispositivo: estado.dispositivo,
    };
    const m = window.Maqueta.render(maquetaEl, cfg);
    $('#navegador-url').textContent = `www.${slug(estado.nombre)}.com.mx`;
    aplicarEfectos(m, cfg);
    actualizarFicha();
    if (seccionNueva) {
      const s = $(`[data-sec="${seccionNueva}"]`, m);
      if (s) {
        detenerRecorrido();
        const top = s.offsetTop - 10;
        hayGSAP && !reducido ? gsap.to(pantalla, { scrollTop: top, duration: 0.8, ease: 'power3.inOut' }) : (pantalla.scrollTop = top);
        if (hayGSAP) gsap.fromTo(s, { outline: '3px solid ' + estado.acento, outlineOffset: '-3px' }, { outlineColor: 'transparent', duration: 1.6, delay: 0.6 });
      }
    }
  }
  let tSuave;
  function actualizarSuave() { clearTimeout(tSuave); tSuave = setTimeout(actualizar, 60); }

  function limpiar() {
    limpiezas.forEach((f) => { try { f(); } catch (e) { /* nada */ } });
    limpiezas = [];
    if (tipeo) { tipeo.destroy(); tipeo = null; }
  }

  function aplicarEfectos(m, cfg) {
    const ef = new Set(cfg.efectos);
    const anim = hayGSAP && !reducido;

    if (ef.has('entrada') && anim) {
      const ctx = gsap.context(() => {
        gsap.from($$('.m-nav > *, .m-hero-texto > *, .m-perfil-foto, .m-mosaico .m-img, .m-hero-arte', m), { y: 24, opacity: 0, stagger: 0.06, duration: 0.8, ease: 'power3.out' });
        $$('.m-sec', m).forEach((sec) => {
          gsap.from(sec.children, { y: 36, opacity: 0, stagger: 0.08, duration: 0.8, scrollTrigger: { trigger: sec, scroller: pantalla, start: 'top 92%' } });
        });
      }, m);
      limpiezas.push(() => ctx.revert());
    }
    if (ef.has('parallax') && anim) {
      const arte = $('.m-hero-arte', m) || $('.m-mosaico', m);
      if (arte) {
        const ctx = gsap.context(() => {
          gsap.to(arte, { yPercent: 22, ease: 'none', scrollTrigger: { trigger: '.m-hero', scroller: pantalla, start: 'top top', end: 'bottom top', scrub: true } });
          gsap.to($$('.m-forma', m), { y: (i) => [-60, 40, -30][i], ease: 'none', scrollTrigger: { trigger: '.m-hero', scroller: pantalla, start: 'top top', end: 'bottom top', scrub: true } });
          gsap.to($$('.m-sec .m-img', m), { yPercent: -8, ease: 'none', scrollTrigger: { trigger: m, scroller: pantalla, start: 'top top', end: 'bottom bottom', scrub: true } });
        }, m);
        limpiezas.push(() => ctx.revert());
      }
    }
    if (ef.has('escritura') && window.Typed && !reducido) {
      const t = $('.m-titular-txt', m);
      const txt = t.textContent; t.textContent = '';
      tipeo = new Typed(t, { strings: [esc(txt)], typeSpeed: 38, startDelay: 400, showCursor: true, cursorChar: '|' });
    }
    if (ef.has('tilt') && window.VanillaTilt && !tactil) {
      const cards = $$('[data-tilt]', m);
      VanillaTilt.init(cards, { max: 12, speed: 500, glare: true, 'max-glare': 0.25, scale: 1.03, perspective: 900 });
      limpiezas.push(() => cards.forEach((c) => c.vanillaTilt && c.vanillaTilt.destroy()));
    }
    if (ef.has('carrusel') && window.Swiper) {
      const el = $('.m-swiper', m);
      if (el) {
        const sw = new Swiper(el, { slidesPerView: 1.25, centeredSlides: true, spaceBetween: 10, loop: true, speed: 700, autoplay: { delay: 2200, disableOnInteraction: false }, pagination: { el: $('.swiper-pagination', el), clickable: true } });
        limpiezas.push(() => sw.destroy(true, true));
      }
    }
    if (ef.has('contadores') && window.countUp) {
      $$('.m-num', m).forEach((n) => {
        const c = new countUp.CountUp(n, +n.dataset.n, { prefix: n.dataset.pre || '', suffix: n.dataset.suf || '', duration: 2.2 });
        if (hayGSAP) {
          const st = ScrollTrigger.create({ trigger: n, scroller: pantalla, start: 'top 95%', once: true, onEnter: () => c.start() });
          limpiezas.push(() => st.kill());
        } else c.start();
      });
    }
    if (ef.has('particulas')) {
      const caja = $('.m-particulas', m);
      if (caja) {
        caja.id = 'm-particulas-' + Date.now();
        iniciarParticulas(caja.id, estado.acento, 40).then((cont) => { if (cont) limpiezas.push(() => cont.destroy()); });
      }
    }
  }

  function actualizarFicha() {
    const e = E.find((x) => x.id === estado.estilo);
    const secs = estado.secciones.filter((s) => s.on).map((s) => window.SECCIONES[s.id]);
    const efs = Array.from(estado.efectos).map((k) => window.EFECTOS[k].nombre);
    const lineas = [
      `Estilo: ${e.nombre}`,
      `Portada: ${window.DISTRIBUCIONES[estado.distribucion]}`,
      `Color principal: ${estado.acento.toUpperCase()}`,
      `Letra: ${window.FUENTES[estado.fuente].nombre}`,
      `Secciones: ${secs.join(', ') || 'solo portada'}`,
      `Efectos: ${efs.join(', ') || 'ninguno'}`,
      `Vista: ${estado.dispositivo === 'movil' ? 'celular' : 'computadora'}`,
    ];
    $('#ficha-texto').innerHTML = lineas.map((l) => esc(l)).join('<br>');
    const msg = `Hola Ezekiel, armé este diseño en tu página:\n\nNegocio: ${estado.nombre || '(sin nombre)'}\n${estado.titular ? 'Frase: ' + estado.titular + '\n' : ''}${lineas.join('\n')}\n\n¿Me ayudas a cotizarlo?`;
    $('#enviar-diseno').href = waLink(msg);
  }

  // Recorrido automático de la vista previa
  let recorrido = null;
  const btnRec = $('#recorrido');
  function iniciarRecorrido() {
    if (!hayGSAP || reducido) return;
    detenerRecorrido();
    const max = pantalla.scrollHeight - pantalla.clientHeight;
    if (max <= 0) return;
    recorrido = gsap.timeline({ repeat: -1, repeatDelay: 0.8, yoyo: true, delay: 0.8 })
      .fromTo(pantalla, { scrollTop: 0 }, { scrollTop: max, duration: Math.max(6, max / 110), ease: 'sine.inOut' });
    btnRec.setAttribute('aria-pressed', 'true');
    btnRec.querySelector('use').setAttribute('href', '#i-pausa');
    btnRec.querySelector('span').textContent = 'Pausar recorrido';
  }
  function detenerRecorrido() {
    if (!recorrido) return;
    recorrido.kill(); recorrido = null;
    btnRec.setAttribute('aria-pressed', 'false');
    btnRec.querySelector('use').setAttribute('href', '#i-play');
    btnRec.querySelector('span').textContent = 'Recorrer página';
  }
  btnRec.addEventListener('click', () => (recorrido ? detenerRecorrido() : iniciarRecorrido()));
  ['wheel', 'touchstart', 'pointerdown', 'keydown'].forEach((ev) => pantalla.addEventListener(ev, detenerRecorrido, { passive: true }));
  $('#arma-form').addEventListener('pointerdown', detenerRecorrido);

  if (window.innerWidth < 700) {
    estado.dispositivo = 'movil';
    navegador.classList.add('movil');
    $$('[data-dispositivo]', $('.vista-dispositivo')).forEach((x) => { const a = x.dataset.dispositivo === 'movil'; x.classList.toggle('activo', a); x.setAttribute('aria-pressed', a); });
  }
  actualizar();
  alVer($('#vista-marco'), () => setTimeout(iniciarRecorrido, 600), '-20% 0px');

  /* ---------- Galería de estilos (Swiper) ---------- */
  $('#galeria-slides').innerHTML = E.map((e) => `
    <div class="swiper-slide">
      <article class="tarjeta-estilo">
        <div class="tarjeta-estilo-ventana"><div class="galeria-maqueta" data-g="${e.id}"></div></div>
        <div class="tarjeta-estilo-pie">
          <div><h3>${esc(e.nombre)}</h3><p>Transmite: ${esc(e.transmite.toLowerCase())}</p></div>
          <button class="boton boton-linea boton-chico" data-usar="${e.id}">Personalizar</button>
        </div>
      </article>
    </div>`).join('');
  $$('.galeria-maqueta').forEach((el) => window.Maqueta.render(el, { estilo: el.dataset.g, nombre: 'Tu negocio', secciones: ['servicios', 'numeros', 'opiniones'] }));
  if (window.Swiper) {
    new Swiper('#galeria-estilos', {
      slidesPerView: 'auto', centeredSlides: true, spaceBetween: 28, grabCursor: true, speed: 800, loop: true,
      keyboard: { enabled: true }, effect: 'coverflow',
      coverflowEffect: { rotate: 0, stretch: 0, depth: 140, modifier: 1, slideShadows: false },
      autoplay: reducido ? false : { delay: 3800, disableOnInteraction: true, pauseOnMouseEnter: true },
      pagination: { el: '#galeria-estilos .swiper-pagination', clickable: true },
      navigation: { prevEl: '.galeria-ant', nextEl: '.galeria-sig' },
    });
  }
  document.addEventListener('click', (ev) => {
    const b = ev.target.closest('[data-usar]'); if (!b) return;
    elegirEstilo(b.dataset.usar); actualizar(); pantalla.scrollTop = 0;
    irA('#arma');
    aviso(`Estilo ${E.find((x) => x.id === b.dataset.usar).nombre} cargado en el armador`);
  });

  /* =========================================================
     LABORATORIO DE HERRAMIENTAS
     ========================================================= */
  // Texto animado (SplitText)
  if (hayGSAP) {
    const frase = SplitText.create('#demo-frase', { type: 'chars,words', charsClass: 'letra' });
    const animarFrase = () => gsap.fromTo(frase.chars,
      { yPercent: 120, rotate: 12, opacity: 0, color: '#D9B45A' },
      { yPercent: 0, rotate: 0, opacity: 1, color: '#F3F1EC', stagger: { each: 0.035, from: 'start' }, duration: 0.9, ease: 'back.out(1.6)' });
    if (!reducido) ScrollTrigger.create({ trigger: '#demo-texto', start: 'top 75%', once: true, onEnter: animarFrase });
    $('#demo-frase-btn').addEventListener('click', animarFrase);
  }

  // 3D (Vanilla-Tilt)
  if (window.VanillaTilt) VanillaTilt.init($('#tarjeta-3d'), { max: 18, speed: 600, glare: true, 'max-glare': 0.35, scale: 1.04, gyroscope: true, perspective: 800 });

  // Partículas (tsParticles, se carga al verlas)
  async function iniciarParticulas(id, color, cantidad = 70) {
    try {
      await cargar('https://cdn.jsdelivr.net/npm/@tsparticles/slim@4.6.0/tsparticles.slim.bundle.min.js');
      if (window.loadSlim && !iniciarParticulas.listo) { await window.loadSlim(window.tsParticles); iniciarParticulas.listo = true; }
      return await window.tsParticles.load({
        id,
        options: {
          fullScreen: { enable: false }, fpsLimit: 60, detectRetina: true, background: { color: 'transparent' },
          particles: {
            number: { value: cantidad, density: { enable: false } },
            color: { value: color }, links: { enable: true, color, distance: 120, opacity: 0.35, width: 1 },
            move: { enable: !reducido, speed: 1.1, outModes: { default: 'bounce' } },
            size: { value: { min: 1, max: 3 } }, opacity: { value: 0.8 },
          },
          interactivity: { events: { onHover: { enable: true, mode: 'grab' }, onClick: { enable: true, mode: 'push' } }, modes: { grab: { distance: 160, links: { opacity: 0.8 } }, push: { quantity: 4 } } },
        },
      });
    } catch (e) { return null; }
  }
  alVer($('#demo-particulas'), () => iniciarParticulas('particulas', '#4CC3FF'));

  // Contadores (CountUp.js)
  alVer($('#demo-contadores'), () => {
    $$('[data-cuenta]').forEach((b) => {
      if (!window.countUp) { b.textContent = b.dataset.cuenta + (b.dataset.sufijo || ''); return; }
      new countUp.CountUp(b, +b.dataset.cuenta, { suffix: b.dataset.sufijo || '', duration: reducido ? 0 : 2.6, separator: ',' }).start();
    });
  }, '-15% 0px');

  // Carrusel (Swiper)
  if (window.Swiper) {
    new Swiper('#mini-carrusel', { effect: 'cards', grabCursor: true, rewind: true, speed: 600, autoplay: reducido ? false : { delay: 2400, disableOnInteraction: false }, pagination: { el: '#mini-carrusel .swiper-pagination', clickable: true } });
  }

  // Mapa (Leaflet)
  alVer($('#demo-mapa'), async () => {
    try {
      await Promise.all([cargar('https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.css'), cargar('https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.js')]);
      const centro = [21.1221, -101.6826];
      const mapa = L.map('mapa', { scrollWheelZoom: false, zoomControl: true, attributionControl: true }).setView(centro, 14);
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '&copy; OpenStreetMap' }).addTo(mapa);
      const icono = L.divIcon({ className: '', html: '<div class="mapa-pin"></div>', iconSize: [30, 30], iconAnchor: [15, 30], popupAnchor: [0, -28] });
      L.marker(centro, { icon: icono }).addTo(mapa).bindPopup('<b>Aquí puede estar tu negocio</b><br>Con botón para abrir la ruta.').openPopup();
      $('#mapa .leaflet-tile-pane').style.filter = 'invert(1) hue-rotate(180deg) brightness(.85) contrast(.9) saturate(.35)';
    } catch (e) { $('#mapa').textContent = 'El mapa no pudo cargarse en este momento.'; }
  });

  // Código QR (QR Code Styling)
  alVer($('#demo-qr'), async () => {
    try {
      await cargar('https://cdn.jsdelivr.net/npm/qr-code-styling@1.9.2/lib/qr-code-styling.js');
      const qr = new QRCodeStyling({
        width: 264, height: 264, type: 'svg', data: $('#qr-texto').value, margin: 10,
        dotsOptions: { color: '#0A0A0B', type: 'rounded' },
        cornersSquareOptions: { color: '#A8873A', type: 'extra-rounded' },
        cornersDotOptions: { color: '#5B7BFF' },
        backgroundOptions: { color: '#F3F1EC' },
      });
      qr.append($('#qr'));
      let t;
      $('#qr-texto').addEventListener('input', (e) => { clearTimeout(t); t = setTimeout(() => qr.update({ data: e.target.value || ' ' }), 180); });
      $('#qr-descargar').addEventListener('click', () => qr.download({ name: 'mi-codigo-qr', extension: 'png' }));
    } catch (e) { $('#qr').textContent = 'QR no disponible'; }
  });

  // WhatsApp con mensaje listo
  function vistaWA() {
    const nom = $('#wa-nombre').value.trim();
    const msg = `Hola, soy ${nom || '(tu nombre)'}. Me interesa ${$('#wa-producto').value.toLowerCase()}.`;
    $('#wa-vista').innerHTML = `${esc(msg)}<br><a href="${waLink(msg)}" target="_blank" rel="noopener">Probar el enlace</a>`;
  }
  $('#wa-producto').addEventListener('change', vistaWA);
  $('#wa-nombre').addEventListener('input', vistaWA);
  vistaWA();

  // Cuenta regresiva
  const fecha = $('#cuenta-fecha');
  const f0 = new Date(); f0.setDate(f0.getDate() + 45);
  fecha.value = f0.toISOString().slice(0, 10);
  const celdas = $$('#cuenta b');
  function tic() {
    const fin = new Date(fecha.value + 'T19:00:00');
    let d = Math.max(0, fin - new Date());
    const v = [Math.floor(d / 864e5), Math.floor(d / 36e5) % 24, Math.floor(d / 6e4) % 60, Math.floor(d / 1e3) % 60];
    v.forEach((n, i) => {
      const txt = String(n).padStart(2, '0');
      if (celdas[i].textContent !== txt) {
        celdas[i].textContent = txt;
        if (hayGSAP && !reducido && i === 3) gsap.fromTo(celdas[i], { yPercent: -30, opacity: 0.3 }, { yPercent: 0, opacity: 1, duration: 0.4 });
      }
    });
  }
  setInterval(tic, 1000); tic();
  fecha.addEventListener('change', tic);

  // Cotizador
  const totalEl = $('#cot-total'), mostrado = { v: 1200 };
  function cotizar() {
    const cant = +$('#cot-cant').value;
    $('#cot-cant-v').textContent = cant;
    const total = +$('#cot-base').value * cant * ($('#cot-urgente').checked ? 1.2 : 1);
    const pintar = () => { totalEl.textContent = '$' + Math.round(mostrado.v).toLocaleString('es-MX'); };
    if (hayGSAP && !reducido) gsap.to(mostrado, { v: total, duration: 0.6, ease: 'power2.out', onUpdate: pintar });
    else { mostrado.v = total; pintar(); }
  }
  ['#cot-base', '#cot-cant', '#cot-urgente'].forEach((s) => $(s).addEventListener('input', cotizar));

  // Modo claro / oscuro
  $('#tema-boton').addEventListener('click', () => {
    const t = $('#tema-tarjeta'), oscuro = t.dataset.tema === 'claro';
    t.dataset.tema = oscuro ? 'oscuro' : 'claro';
    $('#tema-boton').textContent = oscuro ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro';
    $('#tema-boton').setAttribute('aria-pressed', oscuro);
  });

  // Barras con ScrollTrigger
  if (hayGSAP) {
    const alturas = [0.35, 0.6, 0.45, 0.8, 0.55, 0.95, 0.7, 1];
    gsap.to('#barras-scroll i', { scaleY: (i) => alturas[i], ease: 'none', stagger: 0.05, scrollTrigger: { trigger: '#demo-scroll', start: 'top 90%', end: 'bottom 40%', scrub: 0.6 } });
  }

  // Entrada de las tarjetas del laboratorio
  if (hayGSAP && !reducido) {
    ScrollTrigger.batch('.demo', { start: 'top 88%', once: true, onEnter: (b) => gsap.from(b, { y: 60, opacity: 0, stagger: 0.1, duration: 1 }) });
  }

  /* ---------- Anatomía ---------- */
  const partes = window.ANATOMIA;
  let parteActual = 0, autoAnatomia = null;
  function mostrarParte(i, manual) {
    parteActual = i;
    const p = partes[i];
    $$('.ana-parte').forEach((b) => { const a = b.dataset.parte === p.id; b.classList.toggle('activa', a); b.setAttribute('aria-pressed', a); });
    $('#anatomia-num').textContent = `${i + 1} de ${partes.length}`;
    $('#anatomia-nombre').textContent = p.nombre;
    $('#anatomia-texto').textContent = p.texto;
    if (hayGSAP && !reducido) gsap.fromTo('.anatomia-info > *', { y: 14, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.05, duration: 0.5 });
    if (manual && autoAnatomia) { clearInterval(autoAnatomia); autoAnatomia = null; }
  }
  $$('.ana-parte').forEach((b) => b.addEventListener('click', () => mostrarParte(partes.findIndex((p) => p.id === b.dataset.parte), true)));
  mostrarParte(0);
  alVer($('#anatomia-esquema'), () => { if (!reducido) autoAnatomia = setInterval(() => mostrarParte((parteActual + 1) % partes.length), 3600); }, '-20% 0px');

  // Glosario
  const dl = document.createElement('dl');
  dl.className = 'glosario';
  dl.innerHTML = window.GLOSARIO.map(([t, d]) => `<div><dt>${esc(t)}</dt><dd>${esc(d)}</dd></div>`).join('');
  $('#glosario').replaceWith(dl);

  /* ---------- Proceso ---------- */
  if (hayGSAP) {
    const pasos = $$('#linea-tiempo li');
    gsap.to('#lt-relleno', {
      scaleX: 1, ease: 'none',
      scrollTrigger: {
        trigger: '#linea-tiempo', start: 'top 75%', end: 'bottom 55%', scrub: 0.5,
        onUpdate: (st) => pasos.forEach((li, i) => li.classList.toggle('hecho', st.progress >= (i + 0.5) / pasos.length)),
      },
    });
    if (!reducido) gsap.from(pasos, { y: 40, opacity: 0, stagger: 0.1, scrollTrigger: { trigger: '#linea-tiempo', start: 'top 80%' } });
  }
  if (hayGSAP && !reducido) {
    gsap.from('.compromisos-lista > div', { y: 40, opacity: 0, stagger: 0.1, scrollTrigger: { trigger: '.compromisos-lista', start: 'top 80%' } });
  }

  /* ---------- Preguntas (acordeón con animación) ---------- */
  $('#acordeon').innerHTML = window.PREGUNTAS.map(([p, r]) => `<details><summary>${esc(p)}</summary><div class="respuesta"><p>${esc(r)}</p></div></details>`).join('');
  $$('#acordeon details').forEach((d) => {
    const sum = $('summary', d), cuerpo = $('.respuesta', d);
    sum.addEventListener('click', (e) => {
      if (!hayGSAP || reducido) return;
      e.preventDefault();
      if (d.open) {
        gsap.to(cuerpo, { height: 0, duration: 0.45, ease: 'power3.inOut', onComplete: () => { d.open = false; cuerpo.style.height = ''; } });
      } else {
        d.open = true;
        gsap.fromTo(cuerpo, { height: 0 }, { height: cuerpo.scrollHeight, duration: 0.55, ease: 'power3.out', onComplete: () => { cuerpo.style.height = ''; } });
      }
    });
  });

  /* ---------- Formulario de contacto (abre WhatsApp) ---------- */
  $('#c-producto').innerHTML = ['Todavía no sé, quiero asesoría', ...window.PRODUCTOS.map((p) => p.nombre)].map((n) => `<option>${esc(n)}</option>`).join('');
  $('#contacto-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const nombre = $('#c-nombre').value.trim();
    $('#c-error').hidden = !!nombre;
    if (!nombre) { $('#c-nombre').focus(); return; }
    const negocio = $('#c-negocio').value.trim(), idea = $('#c-mensaje').value.trim();
    const msg = `Hola Ezekiel, soy ${nombre}.${negocio ? `\nNegocio: ${negocio}` : ''}\nMe interesa: ${$('#c-producto').value}${idea ? `\n\nMi idea: ${idea}` : ''}`;
    window.open(waLink(msg), '_blank', 'noopener');
  });

  /* ---------- Entradas finales ---------- */
  if (hayGSAP && !reducido) {
    gsap.from('.contacto-telefono', { y: 60, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: '.contacto', start: 'top 70%' } });
    window.addEventListener('load', () => ScrollTrigger.refresh());
  }
})();
