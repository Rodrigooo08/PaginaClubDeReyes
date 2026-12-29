/**
 * CLUB ATLÉTICO VILLA JARDÍN DE REYES (CAVJR)
 * Script Multipágina: Navegación, Filtros Dinámicos, Contadores y GSAP + ScrollTrigger
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Año dinámico en footer
  const yearEl = document.getElementById('y');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // 2. Menú Hamburguesa Mobile
  const burgerBtn = document.getElementById('burger');
  const mobileMenu = document.getElementById('menu');
  const burgerIcon = document.getElementById('ico');

  function toggleMenu(open) {
    if (!burgerBtn || !mobileMenu || !burgerIcon) return;
    mobileMenu.classList.toggle('hidden', !open);
    burgerBtn.setAttribute('aria-expanded', String(open));
    burgerIcon.setAttribute(
      'd',
      open ? 'M6 6l12 12M18 6L6 18' : 'M4 7h16M4 12h16M4 17h16'
    );
  }

  if (burgerBtn && mobileMenu) {
    burgerBtn.addEventListener('click', () => {
      toggleMenu(mobileMenu.classList.contains('hidden'));
    });

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => toggleMenu(false));
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth >= 1024) toggleMenu(false);
    });
  }

  // 3. Base de datos de Actividades (usada en Inicio como resumen y en Actividades completa)
  // PARA EDITAR HORARIOS: cambiá los textos de esta lista. Las 3 primeras aparecen en Inicio.
  const actividades = [
    {
      icono: '⚽',
      titulo: 'Escuela de fútbol infantil',
      filtro: 'futbol',
      categoria: 'Chicos y chicas',
      dias: 'Lunes a viernes',
      horario: '15:00 a 17:00 h',
      cupo: 'Inscripción abierta',
      boton: 'Quiero sumarme'
    },
    {
      icono: '⚽',
      titulo: 'Divisiones inferiores',
      filtro: 'futbol',
      categoria: 'Sub 13 · Sub 15 · Sub 17 · Sub 19',
      dias: 'A confirmar',
      horario: 'A confirmar',
      cupo: 'Planteles en formación',
      boton: 'Quiero sumarme'
    },
    {
      icono: '🏆',
      titulo: 'Campeonato juvenil de verano',
      filtro: 'campeonatos',
      categoria: 'Enero y febrero de 2027',
      dias: 'Femenino: mar y jue · Masculino: lun, mié y vie',
      horario: '15:00 a 19:00 h',
      cupo: 'En organización',
      boton: 'Consultar'
    },
    {
      icono: '🏆',
      titulo: 'Campeonato de Estatales',
      filtro: 'campeonatos',
      categoria: 'Fútbol',
      dias: 'Viernes',
      horario: '14:00 a 18:00 h',
      cupo: 'En el predio',
      boton: 'Consultar'
    },
    {
      icono: '🏆',
      titulo: 'Campeonato Liga Fundación Norte',
      filtro: 'campeonatos',
      categoria: 'Juveniles y mayores',
      dias: 'Sábados',
      horario: '14:00 a 19:00 h',
      cupo: 'En el predio',
      boton: 'Consultar'
    },
    {
      icono: '🏐',
      titulo: 'Vóley',
      filtro: 'voley',
      categoria: 'Nueva disciplina',
      dias: 'A confirmar',
      horario: 'A confirmar',
      cupo: 'Próximamente',
      boton: 'Me interesa'
    },
    {
      icono: '🏑',
      titulo: 'Hockey',
      filtro: 'hockey',
      categoria: 'Nueva disciplina',
      dias: 'A confirmar',
      horario: 'A confirmar',
      cupo: 'Próximamente',
      boton: 'Me interesa'
    }
  ];

  // Renderizado en Inicio (solo 3 disciplinas destacadas como resumen)
  const grillaResumen = document.getElementById('grilla-resumen');
  if (grillaResumen) {
    grillaResumen.innerHTML = actividades
      .slice(0, 3)
      .map(
        (act) => `
        <article class="sport-card reveal-card group rounded-3xl border border-club/15 bg-white p-6 shadow-sm">
          <div class="flex items-center justify-between">
            <div class="flex h-14 w-14 items-center justify-center rounded-2xl bg-club text-3xl text-white shadow-md transition-transform duration-300 group-hover:scale-110">
              ${act.icono}
            </div>
            <span class="rounded-full bg-club-soft px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-club">${act.cupo}</span>
          </div>
          <h3 class="mt-5 font-display text-2xl font-black uppercase text-club sm:text-3xl">${act.titulo}</h3>
          <p class="mt-1 text-sm font-bold uppercase tracking-wide text-club-mid">${act.categoria}</p>
          <p class="mt-4 border-t border-club/10 pt-3 text-sm font-semibold text-club-dark/80">🕒 ${act.dias}${act.horario === 'A confirmar' ? '' : ' · ' + act.horario}</p>
        </article>`
      )
      .join('');
  }

  // Renderizado en Página Actividades (grilla completa + filtros interactivos)
  const grillaCompleta = document.getElementById('grilla-actividades');
  function renderActividades(categoriaFiltro = 'todas') {
    if (!grillaCompleta) return;
    const filtradas =
      categoriaFiltro === 'todas'
        ? actividades
        : actividades.filter((a) => a.filtro === categoriaFiltro);

    grillaCompleta.innerHTML = filtradas
      .map(
        (act) => `
        <article class="sport-card activity-item group flex flex-col justify-between rounded-3xl border border-club/15 bg-white p-6 shadow-sm">
          <div>
            <div class="flex items-center justify-between">
              <div class="flex h-14 w-14 items-center justify-center rounded-2xl bg-club text-3xl text-white shadow-md transition-transform duration-300 group-hover:scale-110">
                ${act.icono}
              </div>
              <span class="rounded-full bg-club-soft px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-club">
                ${act.cupo}
              </span>
            </div>
            <h3 class="mt-5 font-display text-2xl font-black uppercase text-club sm:text-3xl">${act.titulo}</h3>
            <p class="mt-1 text-sm font-bold uppercase tracking-wide text-club-mid">${act.categoria}</p>
            <dl class="mt-5 space-y-2 border-t border-club/10 pt-4 text-sm">
              <div class="flex justify-between gap-3">
                <dt class="font-medium text-club-dark/65">Días</dt>
                <dd class="text-right font-bold text-club-dark">${act.dias}</dd>
              </div>
              <div class="flex justify-between gap-3">
                <dt class="font-medium text-club-dark/65">Horario</dt>
                <dd class="text-right font-bold text-club-dark">${act.horario}</dd>
              </div>
            </dl>
          </div>
          <a href="contacto.html#formulario" class="mt-6 block rounded-xl bg-club-soft py-2.5 text-center font-display text-base font-extrabold uppercase tracking-wider text-club transition hover:bg-club hover:text-white">
            ${act.boton}
          </a>
        </article>`
      )
      .join('');

    if (typeof gsap !== 'undefined') {
      gsap.from('.activity-item', {
        y: 22,
        opacity: 0,
        duration: 0.45,
        stagger: 0.07,
        ease: 'power2.out',
        clearProps: 'transform'
      });
    }
  }

  if (grillaCompleta) {
    renderActividades('todas');
    document.querySelectorAll('[data-act-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-act-filter]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        renderActividades(btn.dataset.actFilter);
      });
    });
  }

  // 4. Filtros en Página Noticias
  const newsFilterBtns = document.querySelectorAll('[data-news-filter]');
  const newsCards = document.querySelectorAll('[data-news-category]');
  if (newsFilterBtns.length && newsCards.length) {
    newsFilterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        newsFilterBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const cat = btn.dataset.newsFilter;

        newsCards.forEach((card) => {
          const match = cat === 'todas' || card.dataset.newsCategory === cat;
          card.classList.toggle('hidden', !match);
          if (match && typeof gsap !== 'undefined') {
            gsap.fromTo(
              card,
              { opacity: 0, y: 18 },
              { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out', clearProps: 'transform' }
            );
          }
        });
      });
    });
  }

  // Formulario de contacto: arma el mensaje y abre WhatsApp (no guarda datos)
  const formConsulta = document.getElementById('form-consulta');
  if (formConsulta) {
    formConsulta.addEventListener('submit', (e) => {
      e.preventDefault();
      const d = new FormData(formConsulta);
      const lineas = [`Hola, soy ${d.get('nombre').trim()}.`, `Consulta: ${d.get('motivo')}.`];
      if (d.get('mensaje').trim()) lineas.push(d.get('mensaje').trim());
      const url = `https://wa.me/${formConsulta.dataset.whatsapp}?text=${encodeURIComponent(lineas.join('\n'))}`;
      window.location.href = url;
    });
  }

  // 5. Redimensión responsiva del Facebook Page Plugin
  let fbResizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(fbResizeTimer);
    fbResizeTimer = setTimeout(() => {
      const fbContainer = document.getElementById('fb-container');
      if (window.FB && fbContainer) {
        window.FB.XFBML.parse(fbContainer);
      }
    }, 450);
  });

  // 6. Animaciones GSAP + ScrollTrigger
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined' && !prefersReducedMotion) {
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });

    // Barra de progreso superior
    gsap.to('#scroll-progress', {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: document.documentElement,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.2
      }
    });

    // Entrada Stagger en Portada o Cabeceras Internas
    if (document.querySelector('.hero-stagger')) {
      gsap.from('.hero-stagger', {
        y: 32,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform'
      });
    }

    // Parallax en Hero de Inicio
    if (document.getElementById('hero-bg')) {
      gsap.to('#hero-bg', {
        yPercent: 18,
        ease: 'none',
        scrollTrigger: {
          trigger: '#inicio',
          start: 'top top',
          end: 'bottom top',
          scrub: true
        }
      });
    }

    // Marquee infinito
    const marqueeTrack = document.getElementById('marquee-track');
    if (marqueeTrack) {
      gsap.to(marqueeTrack, {
        xPercent: -50,
        duration: 28,
        ease: 'none',
        repeat: -1
      });
    }

    // Contadores animados
    const counters = document.querySelectorAll('.counter');
    if (counters.length) {
      counters.forEach((counter) => {
        const target = parseInt(counter.dataset.target, 10) || 0;
        const obj = { val: 0 };
        gsap.to(obj, {
          val: target,
          duration: 2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: counter.closest('.stats-trigger') || counter,
            start: 'top 86%',
            once: true
          },
          onUpdate: () => {
            counter.textContent = Math.round(obj.val);
          }
        });
      });
    }

    // Aparición suave de bloques al hacer scroll
    gsap.utils.toArray('.reveal-up').forEach((elem) => {
      gsap.from(elem, {
        y: 32,
        opacity: 0,
        duration: 0.75,
        ease: 'power2.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: elem,
          start: 'top 88%',
          once: true
        }
      });
    });

    gsap.utils.toArray('.reveal-card').forEach((card, index) => {
      gsap.from(card, {
        y: 26,
        opacity: 0,
        duration: 0.6,
        delay: (index % 3) * 0.08,
        ease: 'power2.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: card,
          start: 'top 90%',
          once: true
        }
      });
    });
  }
  // Panel flotante de burbujas: hover en PC + tap en celular
const socialToggle = document.getElementById('social-toggle');
const socialMenu = document.getElementById('social-menu');
const socialIcoOpen = document.getElementById('social-ico-open');
const socialIcoClose = document.getElementById('social-ico-close');
const socialFab = document.getElementById('social-fab');

if (socialToggle && socialMenu && socialFab) {
  let closeTimer;

  const setSocialOpen = (open) => {
    socialToggle.setAttribute('aria-expanded', String(open));
    socialMenu.setAttribute('aria-hidden', String(!open));
    socialMenu.classList.toggle('pointer-events-none', !open);
    socialMenu.classList.toggle('opacity-0', !open);
    socialMenu.classList.toggle('translate-y-4', !open);
    socialIcoOpen?.classList.toggle('hidden', open);
    socialIcoClose?.classList.toggle('hidden', !open);
  };

  // En PC (dispositivos con mouse): despliega automático al apoyar el cursor
  const hasHover = window.matchMedia('(hover: hover)').matches;
  if (hasHover) {
    socialFab.addEventListener('mouseenter', () => {
      clearTimeout(closeTimer);
      setSocialOpen(true);
    });
    socialFab.addEventListener('mouseleave', () => {
      closeTimer = setTimeout(() => setSocialOpen(false), 220);
    });
  }

  // En celular (y también si hacen clic en PC): abre o cierra con toque
  socialToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = socialToggle.getAttribute('aria-expanded') === 'true';
    setSocialOpen(!isOpen);
  });

  // Cierra al tocar afuera
  document.addEventListener('click', (e) => {
    if (!socialFab.contains(e.target)) {
      setSocialOpen(false);
    }
  });
}
// Asistente Virtual con IA real: Brunito
const BRUNITO_API_URL = 'https://brunito-cavjr.fines-rodrigoo.workers.dev';

const bToggle = document.getElementById('brunito-toggle');
const bPanel = document.getElementById('brunito-panel');
const bClose = document.getElementById('brunito-close');
const bForm = document.getElementById('brunito-form');
const bInput = document.getElementById('brunito-input');
const bMessages = document.getElementById('brunito-messages');

if (bToggle && bPanel && bForm && bInput && bMessages) {
  const setBrunitoOpen = (open) => {
    bPanel.classList.toggle('hidden', !open);
    bPanel.classList.toggle('flex', open);
    bToggle.setAttribute('aria-expanded', String(open));
    if (open) bInput.focus();
  };

  bToggle.addEventListener('click', () => {
    const isHidden = bPanel.classList.contains('hidden');
    setBrunitoOpen(isHidden);
  });

  bClose?.addEventListener('click', () => setBrunitoOpen(false));

  const appendBubble = (text, fromUser = false, isTemp = false) => {
    const div = document.createElement('div');
    div.className = fromUser
      ? 'max-w-[85%] self-end rounded-2xl rounded-tr-sm bg-club p-3 text-white shadow-sm'
      : 'max-w-[85%] self-start rounded-2xl rounded-tl-sm bg-white p-3 text-club-dark shadow-sm';
    div.textContent = text;
    if (isTemp) div.dataset.temp = 'true';
    bMessages.appendChild(div);
    bMessages.scrollTop = bMessages.scrollHeight;
    return div;
  };

  const enviarConsulta = async (texto) => {
    const clean = texto.trim();
    if (!clean) return;

    appendBubble(clean, true);
    bInput.value = '';
    const loadingBubble = appendBubble('Brunito está escribiendo...', false, true);

    try {
      const res = await fetch(BRUNITO_API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mensaje: clean })
      });
      const data = await res.json();
      loadingBubble.textContent =
        data.respuesta || 'No pude responder ahora. Escribinos al WhatsApp 388 455-1471.';
    } catch {
      loadingBubble.textContent =
        'Hubo un problema de conexión. Podés contactarnos directo por WhatsApp al 388 455-1471.';
    } finally {
      bMessages.scrollTop = bMessages.scrollHeight;
    }
  };

  bForm.addEventListener('submit', (e) => {
    e.preventDefault();
    enviarConsulta(bInput.value);
  });

  // Botones de preguntas rápidas
  document.querySelectorAll('[data-quick]').forEach((btn) => {
    btn.addEventListener('click', () => enviarConsulta(btn.dataset.quick));
  });
}
});