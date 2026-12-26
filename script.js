/* ============================================================
   Primera Feria de Economía Circular para Juventudes
   Script vanilla — interacciones, cuenta regresiva, scroll
   ============================================================ */

document.documentElement.classList.add("js-reveal");

document.addEventListener("DOMContentLoaded", () => {
  initMenuMovil();
  initReveladoScroll();
  initCuentaRegresiva();
  initSuavesScroll();
  initScrollEffects();
  initParallaxBlobs();
});

/* ---------- Menú móvil ---------- */
function initMenuMovil() {
  const boton = document.querySelector(".btn-menu");
  const menu = document.getElementById("menu");

  if (!boton || !menu) return;

  const setMenuState = (abierto) => {
    menu.classList.toggle("abierto", abierto);
    boton.classList.toggle("activo", abierto);
    boton.setAttribute("aria-expanded", String(abierto));
    boton.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú");
  };

  boton.addEventListener("click", () => {
    const abierto = !menu.classList.contains("abierto");
    setMenuState(abierto);
  });

  // Cerrar al hacer clic en un enlace
  menu.querySelectorAll("a").forEach((enlace) => {
    enlace.addEventListener("click", () => setMenuState(false));
  });

  // Cerrar con tecla Escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.classList.contains("abierto")) {
      setMenuState(false);
      boton.focus();
    }
  });
}

/* ---------- Revelado al scroll ---------- */
function initReveladoScroll() {
  const elementos = document.querySelectorAll(".reveal");
  if (!elementos.length) return;

  if (!("IntersectionObserver" in window)) {
    elementos.forEach((el) => el.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
          entrada.target.classList.add("visible");
          observer.unobserve(entrada.target);
        }
      });
    },
    { threshold: 0.01, rootMargin: "0px 0px 40px 0px" }
  );

  elementos.forEach((el) => observer.observe(el));
}

/* ---------- Cuenta regresiva ---------- */
function initCuentaRegresiva() {
  const fechaEvento = new Date("2027-02-26T09:00:00-06:00").getTime();

  const elementos = {
    dias: document.getElementById("dias"),
    horas: document.getElementById("horas"),
    minutos: document.getElementById("minutos"),
    segundos: document.getElementById("segundos"),
  };

  if (!elementos.dias || !elementos.horas || !elementos.minutos || !elementos.segundos) return;

  let intervalo = null;

  const actualizar = () => {
    const ahora = Date.now();
    const diferencia = fechaEvento - ahora;

    if (diferencia <= 0) {
      elementos.dias.textContent = "00";
      elementos.horas.textContent = "00";
      elementos.minutos.textContent = "00";
      elementos.segundos.textContent = "00";
      if (intervalo) clearInterval(intervalo);
      return;
    }

    const dias = Math.floor(diferencia / 86400000);
    const horas = Math.floor((diferencia % 86400000) / 3600000);
    const minutos = Math.floor((diferencia % 3600000) / 60000);
    const segundos = Math.floor((diferencia % 60000) / 1000);

    elementos.dias.textContent = String(dias).padStart(2, "0");
    elementos.horas.textContent = String(horas).padStart(2, "0");
    elementos.minutos.textContent = String(minutos).padStart(2, "0");
    elementos.segundos.textContent = String(segundos).padStart(2, "0");
  };

  actualizar();
  if (fechaEvento > Date.now()) {
    intervalo = setInterval(actualizar, 1000);
  }
}

/* ---------- Scroll suave para anclas ---------- */
function initSuavesScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((enlace) => {
    enlace.addEventListener("click", (e) => {
      const href = enlace.getAttribute("href");
      if (!href || href === "#") return;

      const destino = document.getElementById(href.slice(1));
      if (destino) {
        e.preventDefault();
        const navbarHeight = 72;
        const posicionY = destino.getBoundingClientRect().top + window.scrollY - navbarHeight;
        window.scrollTo({ top: Math.max(0, posicionY), behavior: "smooth" });
      }
    });
  });
}

/* ---------- Header y botón ir arriba al hacer scroll ---------- */
function initScrollEffects() {
  const cabecera = document.querySelector(".header");
  const btnArriba = document.querySelector(".btn-fijo");
  let ticking = false;

  const actualizarScroll = () => {
    const posicionY = window.scrollY;
    if (cabecera) {
      cabecera.classList.toggle("scrolled", posicionY > 80);
    }
    if (btnArriba) {
      btnArriba.classList.toggle("visible", posicionY > 400);
    }
    ticking = false;
  };

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        window.requestAnimationFrame(actualizarScroll);
        ticking = true;
      }
    },
    { passive: true }
  );

  actualizarScroll();

  if (btnArriba) {
    btnArriba.addEventListener("click", (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
}

/* ---------- Efecto parallax ligero en blobs ---------- */
function initParallaxBlobs() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const contenedor = document.querySelector(".fondo-blobs");
  if (!contenedor) return;

  let rafId = null;
  let targetX = 0;
  let targetY = 0;

  document.addEventListener(
    "mousemove",
    (e) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * 24;
      targetY = (e.clientY / window.innerHeight - 0.5) * 24;

      if (!rafId) {
        rafId = window.requestAnimationFrame(() => {
          contenedor.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;
          rafId = null;
        });
      }
    },
    { passive: true }
  );
}