/* ============================================================
   Primera Feria de Economía Circular para Juventudes
   Script vanilla — interacciones, cuenta regresiva, scroll
   ============================================================ */

document.addEventListener("DOMContentLoaded", () => {
  initMenuMovil();
  initReveladoScroll();
  initCuentaRegresiva();
  initSuavesScroll();
  initHeaderScroll();
  initBotónArriba();
});

/* ---------- Menú móvil ---------- */
function initMenuMovil() {
  const boton = document.querySelector(".btn-menu");
  const menu = document.getElementById("menu");

  if (!boton || !menu) return;

  boton.addEventListener("click", () => {
    const abierto = menu.classList.toggle("abierto");
    boton.setAttribute("aria-expanded", aberto);
    // Animación de las barras
    const barras = boton.querySelectorAll(".barra");
    if (abierto) {
      barras[0].style.transform = "rotate(45deg) translate(5px, 5px)";
      barras[1].style.opacity = "0";
      barras[2].style.transform = "rotate(-45deg) translate(7px, -6px)";
    } else {
      barras[0].style.transform = "none";
      barras[1].style.opacity = "1";
      barras[2].style.transform = "none";
    }
  });

  // Cerrar al hacer clic en un enlace
  document.querySelectorAll(".menu-lista a").forEach((enlace) => {
    enlace.addEventListener("click", () => {
      menu.classList.remove("abierto");
      boton.setAttribute("aria-expanded", "false");
      const barras = boton.querySelectorAll(".barra");
      barras[0].style.transform = "none";
      barras[1].style.opacity = "1";
      barras[2].style.transform = "none";
    });
  });
}

/* ---------- Revelado al scroll ---------- */
function initReveladoScroll() {
  const observer = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
          entrada.target.classList.add("visible");
          // Detener observación después de revelar
          observer.unobserve(entrada.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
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

  if (!elementos.dias) return;

  const actualizar = () => {
    const ahora = new Date().getTime();
    const diferencia = fechaEvento - ahora;

    if (diferencia <= 0) {
      elementos.dias.textContent = "00";
      elementos.horas.textContent = "00";
      elementos.minutos.textContent = "00";
      elementos.segundos.textContent = "00";
      clearInterval(intervalo);
      return;
    }

    const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));
    const horas = Math.floor((diferencia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutos = Math.floor((diferencia % (1000 * 60 * 60)) / (1000 * 60));
    const segundos = Math.floor((diferencia % (1000 * 60)) / 1000);

    elementos.dias.textContent = String(dias).padStart(2, "0");
    elementos.horas.textContent = String(horas).padStart(2, "0");
    elementos.minutos.textContent = String(minutos).padStart(2, "0");
    elementos.segundos.textContent = String(segundos).padStart(2, "0");
  };

  actualizar(); // inmediato
  const intervalo = setInterval(actualizar, 1000);
}

/* ---------- Scroll suave para anclas ---------- */
function initSuavesScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((enlace) => {
    enlace.addEventListener("click", (e) => {
      const id = enlace.getAttribute("href").slice(1);
      const destino = document.getElementById(id);
      if (destino) {
        e.preventDefault();
        const navbarHeight = 72;
        const posicionY = destino.getBoundingClientRect().top + window.pageYOffset - navbarHeight;
        window.scrollTo({ top: posicionY, behavior: "smooth" });
      }
    });
  });
}

/* ---------- Header al hacer scroll ---------- */
function initHeaderScroll() {
  const cabecera = document.querySelector(".header");
  let ultimaPosicionY = window.pageYOffset;

  window.addEventListener("scroll", () => {
    const posicionY = window.pageYOffset;
    if (Math.abs(ultimaPosicionY - posicionY) < 10) return;

    if (posicionY > 100) {
      cabecera.classList.add("scrolled");
    } else {
      cabecera.classList.remove("scrolled");
    }
    ultimaPosicionY = posicionY > 0 ? posicionY : 0;
  });
}

/* ---------- Botón ir arriba ---------- */
function initBotónArriba() {
  const btn = document.querySelector(".btn-fijo");
  if (!btn) return;

  window.addEventListener("scroll", () => {
    if (window.pageYOffset > 400) {
      btn.classList.add("visible");
    } else {
      btn.classList.remove("visible");
    }
  });

  btn.addEventListener("click", (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});

/* ---------- Efecto parallax ligero en blobs ---------- */
document.addEventListener("mousemove", (e) => {
  const xPercent = e.clientX / window.innerWidth - 0.5;
  const yPercent = e.clientY / window.innerHeight - 0.5;

  const blobs = document.querySelectorAll(".blob");
  blobs.forEach((blob, index) => {
    const factor = (index + 1) * 10;
    const x = xPercent * factor;
    const y = yPercent * factor;
    blob.style.transform = `translate(${x}px, ${y}px)`;
  });
});