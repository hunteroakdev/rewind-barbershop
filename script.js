/* =========================================================
   Rewind Barbershop: site settings + small interactions
   ========================================================= */

/*
  BOOKING SETTINGS: edit here.

  shop:    the shop's main booking page, where clients pick a service,
           then a barber (or first available), then a time.
           With Square Appointments: Dashboard > Appointments > Online Booking >
           Channels > copy your booking site link.
  barbers: optional direct links that open with one barber already chosen
           (Square: Online Booking > Advanced widget, filtered to that barber).
           Leave "" to send that button to the main shop page.

  Every booking button on the site reads from here.
*/
const BOOKING = {
  // For now this is Marky's TheCut page (username "Rewind"). Replace with the Square
  // booking site link once it's set up.
  shop: "https://app.thecut.co/barbers/Rewind",
  barbers: {
    marky: "https://app.thecut.co/barbers/Rewind",
    blake: "https://app.thecut.co/barbers/rewindblake",
  },
  // true: general "Book now" buttons open the "Pick your barber" window first.
  // Set to false once the shop has one booking page (e.g. Square) that handles
  // picking a barber, so "Book now" goes straight to the shop link.
  usePicker: true,
};

document.documentElement.classList.remove("no-js");

(function () {
  // Point every booking button at the configured link
  document.querySelectorAll("[data-book]").forEach((a) => {
    const who = a.dataset.book;
    a.href = (who && BOOKING.barbers[who]) || BOOKING.shop;
    if (!who && BOOKING.usePicker) {
      // Turn the link into a plain button so nothing (including link-handling
      // viewers or in-app browsers) can open the URL behind the picker.
      a.setAttribute("data-pick", "");
      a.removeAttribute("href");
      a.removeAttribute("target");
      a.removeAttribute("rel");
      a.setAttribute("role", "button");
      a.setAttribute("tabindex", "0");
      a.setAttribute("aria-haspopup", "dialog");
    }
  });

  // Footer year
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Mobile nav
  const toggle = document.querySelector(".nav-toggle");
  const list = document.getElementById("nav-list");
  if (toggle && list) {
    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      list.classList.toggle("open", !open);
    });
    list.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => {
        toggle.setAttribute("aria-expanded", "false");
        list.classList.remove("open");
      })
    );
  }

  // Map: load the live Google Map over the location card. If the host's security
  // policy blocks embedded frames, remove it so the card shows instead.
  const map = document.getElementById("map");
  if (map && map.dataset.mapSrc) {
    let frame = null;
    const fallback = () => {
      if (frame) { frame.remove(); frame = null; }
    };
    document.addEventListener("securitypolicyviolation", (e) => {
      const d = e.effectiveDirective || e.violatedDirective || "";
      if (/^(frame|child|default)-src/.test(d)) fallback();
    });
    frame = document.createElement("iframe");
    frame.title = "Map showing Rewind Barbershop at 815 Shelby St, Bristol, TN";
    frame.loading = "lazy";
    frame.referrerPolicy = "no-referrer-when-downgrade";
    frame.allowFullscreen = true;
    frame.src = map.dataset.mapSrc;
    map.appendChild(frame);
  }

  // Barber picker: any element with data-pick opens it
  const picker = document.getElementById("picker");
  if (picker) {
    picker.querySelectorAll("[data-barber]").forEach((a) => {
      a.href = BOOKING.barbers[a.dataset.barber] || BOOKING.shop;
    });
    let lastFocus = null;
    const open = () => {
      lastFocus = document.activeElement;
      picker.hidden = false;
      document.body.classList.add("picker-open");
      picker.querySelector(".pick").focus();
    };
    const close = () => {
      picker.hidden = true;
      document.body.classList.remove("picker-open");
      if (lastFocus) lastFocus.focus();
    };
    document.addEventListener("click", (e) => {
      if (e.target.closest("[data-pick]")) { e.preventDefault(); open(); }
      else if (e.target.closest("[data-close]")) close();
      else if (e.target.closest("[data-barber]")) close();
    });
    document.addEventListener("keydown", (e) => {
      if (picker.hidden) {
        // Keyboard support for link-styled buttons that open the picker
        const t = e.target.closest && e.target.closest('[data-pick][role="button"]');
        if (t && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); open(); }
        return;
      }
      if (e.key === "Escape") close();
      if (e.key === "Tab") {
        const f = picker.querySelectorAll("a, button");
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
  }

  // Reveal-on-scroll
  const items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    items.forEach((el) => io.observe(el));
  } else {
    items.forEach((el) => el.classList.add("in"));
  }
})();
