/* ==========================================================
   Vantra Studio – Interaktionen
   ========================================================== */
(function () {
  "use strict";

  const header = document.getElementById("header");
  const stickyCta = document.getElementById("stickyCta");
  const contact = document.getElementById("kontakt");

  // ---- Header-Hintergrund & mobiler Sticky-Button beim Scrollen ----
  function onScroll() {
    const y = window.scrollY;
    if (header) header.classList.toggle("is-scrolled", y > 20);
    if (stickyCta && contact) {
      const contactVisible = contact.getBoundingClientRect().top < window.innerHeight;
      stickyCta.classList.toggle("is-visible", y > 600 && !contactVisible);
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // ---- Mobile Navigation ----
  const burger = document.getElementById("burger");
  const nav = document.getElementById("nav");
  if (burger && nav) {
    const toggle = (open) => {
      nav.classList.toggle("is-open", open);
      burger.setAttribute("aria-expanded", String(open));
      burger.setAttribute("aria-label", open ? "Menü schließen" : "Menü öffnen");
      document.body.style.overflow = open ? "hidden" : "";
      // Inhalt hinter dem offenen Menü für Tastatur und Screenreader sperren
      const main = document.getElementById("main");
      if (main) main.inert = open;
    };
    burger.addEventListener("click", () => toggle(!nav.classList.contains("is-open")));
    nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => toggle(false)));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") toggle(false); });
  }

  // ---- Elemente beim Scrollen sanft einblenden ----
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const siblings = Array.from(entry.target.parentElement.children).filter((el) => el.classList.contains("reveal"));
        entry.target.style.transitionDelay = Math.min(siblings.indexOf(entry.target), 3) * 100 + "ms";
        entry.target.classList.add("is-in");
        entry.target.addEventListener("transitionend", () => { entry.target.style.transitionDelay = ""; }, { once: true });
        io.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-in"));
  }

  // ---- Animationen nur laufen lassen, solange der Abschnitt sichtbar ist (spart Leistung) ----
  if ("IntersectionObserver" in window) {
    const live = new IntersectionObserver((entries) => {
      entries.forEach((e) => e.target.classList.toggle("in-view", e.isIntersecting));
    }, { rootMargin: "80px 0px 80px 0px" });
    document.querySelectorAll(".hero, .process").forEach((el) => live.observe(el));
  } else {
    document.querySelectorAll(".hero, .process").forEach((el) => el.classList.add("in-view"));
  }

  // ---- Hero: Bild neigt sich leicht zur Maus (nur mit Maus, nicht bei reduzierter Bewegung) ----
  const stage = document.getElementById("heroStage");
  const heroEl = document.querySelector(".hero");
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (stage && heroEl && fine && !calm) {
    let raf = 0;
    heroEl.addEventListener("pointermove", (e) => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const r = heroEl.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        stage.style.setProperty("--ry", (x * 9).toFixed(2) + "deg");
        stage.style.setProperty("--rx", (-y * 7).toFixed(2) + "deg");
      });
    });
    heroEl.addEventListener("pointerleave", () => {
      stage.style.setProperty("--ry", "0deg");
      stage.style.setProperty("--rx", "0deg");
    });
  }

  // ---- Hero: Scroll-Animation ----
  // Die Beispiel-Website entsteht beim Scrollen: Entwurf, Umsetzung, Feedback, Online.
  // Ohne JS oder mit "Bewegung reduzieren" bleibt der fertige Zustand stehen.
  const visual = document.querySelector(".hero__visual");
  if (stage && visual && !calm) {
    const steps = stage.querySelectorAll(".offer__time li");
    const grid = heroEl.querySelector(".hero__grid");
    const wide = window.matchMedia("(min-width: 1025px)");
    let start = 0, end = 1, ticking = false, lastStep = -1;
    const measure = () => {
      const vh = window.innerHeight;
      // Desktop: Hero anheften, wenn der Inhalt in das Fenster passt
      heroEl.classList.remove("is-pinned");
      heroEl.style.height = "";
      if (wide.matches && grid && grid.offsetHeight + 112 <= vh) {
        heroEl.classList.add("is-pinned");
        const dist = Math.round(vh * 0.75);
        heroEl.style.height = (vh + dist) + "px";
        start = heroEl.offsetTop;
        end = start + dist;
        return;
      }
      // Sonst: Fortschritt, während das Motiv durch das Fenster läuft
      const top = visual.getBoundingClientRect().top + window.scrollY;
      start = Math.max(0, top - vh * 0.85);
      end = Math.max(start + vh * 0.4, top - vh * 0.15);
    };
    const render = () => {
      ticking = false;
      // bis 85 % der Strecke bauen, danach kurz im fertigen Zustand stehen
      const p = Math.min(Math.max((window.scrollY - start) / ((end - start) * 0.85), 0), 1);
      stage.style.setProperty("--p", p.toFixed(3));
      const step = Math.min(3, Math.floor(p * 3 + 0.001));
      if (step !== lastStep) {
        lastStep = step;
        stage.dataset.step = String(step);
        steps.forEach((li, i) => li.classList.toggle("is-done", i <= step));
      }
    };
    const onScroll = () => {
      if (!ticking) { ticking = true; requestAnimationFrame(render); }
    };
    measure();
    render();
    stage.classList.add("is-scrub");
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", () => { measure(); onScroll(); });
    window.addEventListener("load", () => { measure(); onScroll(); });
  }

  // ---- Lese-Fortschritt oben ----
  const progress = document.getElementById("progress");
  if (progress) {
    const upd = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.transform = "scaleX(" + (max > 0 ? Math.min(window.scrollY / max, 1) : 0) + ")";
    };
    window.addEventListener("scroll", upd, { passive: true });
    window.addEventListener("resize", upd);
    upd();
  }

  // ---- Zahlen zählen hoch, sobald sie sichtbar werden ----
  const counters = document.querySelectorAll("[data-count]");
  const noMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (counters.length && "IntersectionObserver" in window && !noMotion) {
    const co = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        co.unobserve(el);
        const m = el.textContent.match(/^([+\-]?)(\d+)([\s\S]*)$/);
        if (!m) return;
        const target = parseInt(m[2], 10), start = performance.now(), dur = 1300;
        const tick = (now) => {
          const t = Math.min((now - start) / dur, 1);
          el.textContent = m[1] + Math.round(target * (1 - Math.pow(1 - t, 3))) + m[3];
          if (t < 1) requestAnimationFrame(tick);
        };
        el.textContent = m[1] + "0" + m[3];
        requestAnimationFrame(tick);
      });
    }, { threshold: 0.6 });
    counters.forEach((el) => co.observe(el));
  }

  // ---- Spotlight auf Karten folgt der Maus ----
  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    document.querySelectorAll(".service, .step, .plan").forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", (e.clientX - r.left) + "px");
        card.style.setProperty("--my", (e.clientY - r.top) + "px");
      });
      card.addEventListener("pointerleave", () => {
        card.style.removeProperty("--mx");
        card.style.removeProperty("--my");
      });
    });
  }

  // ---- FAQ: immer nur eine Antwort offen ----
  const details = document.querySelectorAll(".faq__list details");
  details.forEach((d) => d.addEventListener("toggle", () => {
    if (d.open) details.forEach((o) => { if (o !== d) o.open = false; });
  }));

  // ---- Preis-Buttons: gewähltes Paket im Formular vorauswählen ----
  const planChips = Array.from(document.querySelectorAll('#contactForm input[name="paket"]'));
  document.querySelectorAll("[data-plan]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const plan = btn.dataset.plan;
      const chip = planChips.find((c) => c.value === plan || plan.indexOf(c.value) === 0);
      if (chip) chip.checked = true;
    });
  });

  // ---- Kontaktformular: Hinweis passend zum gewählten Paket (Preise wie im Preisbereich) ----
  const hint = document.getElementById("paketHint");
  const hints = {
    "Start": "<strong>Start:</strong> Onepager ab 690 € Festpreis (Endpreis), online in 7 Werktagen.",
    "Business": "<strong>Business:</strong> ab 1.490 € (Endpreis), verbindlicher Festpreis nach dem Gespräch.",
    "Premium": "<strong>Premium:</strong> ab 2.790 € (Endpreis), verbindlicher Festpreis nach dem Gespräch.",
    "Betreuung": "<strong>Betreuung:</strong> ab 39 € pro Monat (Endpreis).",
    "Noch offen": ""
  };
  const showHint = () => {
    if (!hint) return;
    const on = planChips.find((c) => c.checked);
    hint.innerHTML = on ? hints[on.value] || "" : "";
  };
  planChips.forEach((c) => c.addEventListener("change", showHint));
  document.querySelectorAll("[data-plan]").forEach((btn) => btn.addEventListener("click", () => setTimeout(showHint, 0)));
  showHint();

  // ---- Kontaktformular: Prüfung & Versand (Formspree) ----
  const form = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");
  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      // Spam-Falle: Menschen sehen dieses Feld nicht. Ist es ausgefüllt, war es ein Bot.
      const trap = form.querySelector('[name="_gotcha"]');
      if (trap && trap.value) {
        form.reset();
        status.className = "form__status ok";
        status.textContent = "Danke! Wir melden uns so schnell wie möglich bei dir.";
        return;
      }
      let valid = true;
      form.querySelectorAll("[required]").forEach((field) => {
        const ok = field.type === "checkbox" ? field.checked : field.checkValidity() && field.value.trim() !== "";
        (field.type === "checkbox" ? field.closest("label") : field).classList.toggle("is-invalid", !ok);
        if (!ok) valid = false;
      });
      if (!valid) {
        status.className = "form__status err";
        status.textContent = "Bitte fülle Name, E-Mail und die Zustimmung aus.";
        return;
      }

      // Solange keine echte Formspree-ID eingetragen ist: Anfrage als vorausgefüllte E-Mail öffnen,
      // damit keine Anfrage verloren geht.
      if (form.action.includes("DEINE-ID")) {
        const data = new FormData(form);
        const subject = "Anfrage Erstgespräch – " + (data.get("paket") || "Noch offen");
        const body = "Name: " + data.get("name") + "\nE-Mail: " + data.get("email") + "\nInteresse: " + (data.get("paket") || "Noch offen") + "\n\n" + (data.get("nachricht") || "");
        window.location.href = "mailto:hallo@vantra-studio.de?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
        status.className = "form__status ok";
        status.textContent = "Dein E-Mail-Programm öffnet sich mit deiner Anfrage. Bitte dort noch auf Senden tippen.";
        return;
      }

      const btn = form.querySelector("button[type=submit]");
      btn.disabled = true;
      btn.textContent = "Wird gesendet …";
      try {
        const res = await fetch(form.action, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
        if (!res.ok) throw new Error();
        form.reset();
        status.className = "form__status ok";
        status.textContent = "Danke! Wir melden uns so schnell wie möglich bei dir.";
      } catch {
        status.className = "form__status err";
        status.textContent = "Da ist etwas schiefgelaufen. Schreib uns bitte direkt per E-Mail.";
      } finally {
        btn.disabled = false;
        btn.textContent = "Erstgespräch anfragen";
      }
    });
  }

  // ---- Jahr im Footer ----
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
