/* ==========================================================================
   Grupo Rodel S.A. — site behaviour
   ========================================================================== */

const WEB3FORMS_ACCESS_KEY = "afb0b7f9-33d6-4bc8-adec-35cc51d5201d";
const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
const EMAIL_SUBJECT = "Nueva cotización - Grupo Rodel CR";

document.documentElement.classList.remove("no-js");

/* ---------- Mobile navigation ---------- */
function initNavigation() {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("main-nav");
  if (!toggle || !nav) return;

  const setOpen = (open) => {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
  };

  toggle.addEventListener("click", () => {
    setOpen(toggle.getAttribute("aria-expanded") !== "true");
  });

  nav.addEventListener("click", (event) => {
    if (event.target.closest("a")) setOpen(false);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav.classList.contains("is-open")) {
      setOpen(false);
      toggle.focus();
    }
  });

  document.addEventListener("click", (event) => {
    if (!nav.contains(event.target) && !toggle.contains(event.target)) {
      setOpen(false);
    }
  });

  window.matchMedia("(min-width: 960px)").addEventListener("change", (mq) => {
    if (mq.matches) setOpen(false);
  });
}

/* ---------- Header shadow on scroll ---------- */
function initHeaderShadow() {
  const header = document.querySelector(".site-header");
  if (!header) return;

  const update = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
  update();
  window.addEventListener("scroll", update, { passive: true });
}

/* ---------- Scroll reveal ---------- */
function initReveal() {
  const items = document.querySelectorAll(".reveal");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduceMotion || !("IntersectionObserver" in window)) {
    items.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  items.forEach((item) => observer.observe(item));
}

/* ---------- Gallery lightbox ---------- */
function initLightbox() {
  const links = Array.from(document.querySelectorAll("[data-lightbox]"));
  if (!links.length) return;

  const box = document.createElement("div");
  box.className = "lightbox";
  box.setAttribute("role", "dialog");
  box.setAttribute("aria-modal", "true");
  box.setAttribute("aria-label", "Galería de proyectos");
  box.innerHTML = `
    <button type="button" class="lightbox__btn lightbox__close" aria-label="Cerrar galería">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>
    </button>
    <button type="button" class="lightbox__btn lightbox__prev" aria-label="Foto anterior">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>
    </button>
    <figure class="lightbox__figure">
      <img class="lightbox__img" src="" alt="">
      <figcaption class="lightbox__caption"></figcaption>
    </figure>
    <button type="button" class="lightbox__btn lightbox__next" aria-label="Foto siguiente">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>
    </button>`;
  document.body.appendChild(box);

  const img = box.querySelector(".lightbox__img");
  const caption = box.querySelector(".lightbox__caption");
  const closeBtn = box.querySelector(".lightbox__close");
  let current = 0;
  let lastFocus = null;

  const show = (index) => {
    current = (index + links.length) % links.length;
    const link = links[current];
    const thumb = link.querySelector("img");
    img.src = link.getAttribute("href");
    img.alt = thumb ? thumb.alt : "";
    caption.textContent = link.dataset.caption || "";
  };

  const open = (index) => {
    lastFocus = document.activeElement;
    show(index);
    box.classList.add("is-open");
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  };

  const close = () => {
    box.classList.remove("is-open");
    document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  };

  links.forEach((link, index) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      open(index);
    });
  });

  closeBtn.addEventListener("click", close);
  box.querySelector(".lightbox__prev").addEventListener("click", () => show(current - 1));
  box.querySelector(".lightbox__next").addEventListener("click", () => show(current + 1));
  box.addEventListener("click", (event) => {
    if (event.target === box) close();
  });

  document.addEventListener("keydown", (event) => {
    if (!box.classList.contains("is-open")) return;
    if (event.key === "Escape") close();
    if (event.key === "ArrowLeft") show(current - 1);
    if (event.key === "ArrowRight") show(current + 1);
  });
}

/* ---------- Contact form ---------- */
function initContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  const success = document.getElementById("form-success");
  const resetBtn = document.getElementById("form-reset");
  const submitBtn = form.querySelector('button[type="submit"]');
  const submitLabel = submitBtn.textContent;
  const status = document.getElementById("form-status");

  const setSending = (sending) => {
    submitBtn.disabled = sending;
    submitBtn.textContent = sending ? "Enviando..." : submitLabel;
  };

  const rules = {
    nombre: (value) => value.trim().length >= 2,
    telefono: (value) => value.replace(/\D/g, "").length === 8,
    correo: (value) => value.trim() === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()),
  };

  const validateField = (input) => {
    const rule = rules[input.name];
    if (!rule) return true;
    const valid = rule(input.value);
    input.closest(".field").classList.toggle("has-error", !valid);
    input.setAttribute("aria-invalid", String(!valid));
    return valid;
  };

  Object.keys(rules).forEach((name) => {
    const input = form.elements[name];
    input.addEventListener("blur", () => validateField(input));
    input.addEventListener("input", () => {
      if (input.closest(".field").classList.contains("has-error")) validateField(input);
    });
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    status.hidden = true;

    const invalid = Object.keys(rules)
      .map((name) => form.elements[name])
      .filter((input) => !validateField(input));

    if (invalid.length) {
      invalid[0].focus();
      return;
    }

    const data = new FormData(form);
    const email = data.get("correo").trim();
    const payload = {
      access_key: WEB3FORMS_ACCESS_KEY,
      subject: EMAIL_SUBJECT,
      from_name: "Sitio web Grupo Rodel",
      botcheck: data.get("botcheck") ? true : "",
      "Nombre": data.get("nombre").trim(),
      "Teléfono": data.get("telefono").trim(),
      "Correo": email || "No indicado",
      "Provincia": data.get("provincia"),
      "Tipo de servicio": data.get("servicio"),
      "Mensaje": data.get("mensaje").trim() || "Sin mensaje",
    };
    if (email) payload.replyto = email;

    setSending(true);
    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error(result.message);
    } catch {
      status.hidden = false;
      status.focus();
      return;
    } finally {
      setSending(false);
    }

    form.hidden = true;
    success.hidden = false;
    success.focus();
  });

  resetBtn.addEventListener("click", () => {
    form.reset();
    status.hidden = true;
    form.querySelectorAll(".has-error").forEach((field) => field.classList.remove("has-error"));
    success.hidden = true;
    form.hidden = false;
    form.elements.nombre.focus();
  });
}

/* ---------- Footer year ---------- */
function initYear() {
  document.querySelectorAll("[data-year]").forEach((el) => {
    el.textContent = new Date().getFullYear();
  });
}

initNavigation();
initHeaderShadow();
initReveal();
initLightbox();
initContactForm();
initYear();
