(() => {
  const qs = (s, el = document) => el.querySelector(s);
  const qsa = (s, el = document) => [...el.querySelectorAll(s)];

  // Header compact
  const header = qs(".header");
  const onScroll = () => {
    if (!header) return;
    header.classList.toggle("is-compact", window.scrollY > 20);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Mobile drawer
  const burger = qs("[data-burger]");
  const drawer = qs("[data-drawer]");
  if (burger && drawer) {
    burger.addEventListener("click", () => {
      const open = drawer.classList.toggle("is-open");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
    });

    // close when clicking a link
    qsa("a", drawer).forEach((a) => {
      a.addEventListener("click", () => {
        drawer.classList.remove("is-open");
        burger.setAttribute("aria-expanded", "false");
      });
    });

    // close on outside click
    document.addEventListener("click", (e) => {
      if (!drawer.classList.contains("is-open")) return;
      if (drawer.contains(e.target) || burger.contains(e.target)) return;
      drawer.classList.remove("is-open");
      burger.setAttribute("aria-expanded", "false");
    });
  }

  // Scroll reveal
  const els = qsa("[data-animate]");
  if ("IntersectionObserver" in window && els.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-inview");
          io.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -10% 0px" }
    );

    els.forEach((el, idx) => {
      const d = el.getAttribute("data-delay");
      if (d) el.style.transitionDelay = `${Number(d)}ms`;
      else el.style.transitionDelay = `${Math.min(idx * 60, 360)}ms`;
      io.observe(el);
    });
  } else {
    els.forEach((el) => el.classList.add("is-inview"));
  }

  // FAQ accordion (aria)
  qsa("[data-faq]").forEach((wrap) => {
    qsa(".faq-item", wrap).forEach((item) => {
      const btn = qs(".faq-q", item);
      if (!btn) return;
      btn.addEventListener("click", () => {
        const expanded = item.getAttribute("aria-expanded") === "true";
        item.setAttribute("aria-expanded", expanded ? "false" : "true");
      });
    });
  });

  // Count up numbers
  const counters = qsa("[data-count]");
  if ("IntersectionObserver" in window && counters.length) {
    const run = (el) => {
      const to = Number(el.getAttribute("data-count") || "0");
      const dur = Number(el.getAttribute("data-dur") || "900");
      const start = performance.now();
      const from = 0;

      const tick = (t) => {
        const p = Math.min((t - start) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        const val = Math.floor(from + (to - from) * eased);
        el.textContent = val.toLocaleString("ja-JP");
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          run(e.target);
          io.unobserve(e.target);
        });
      },
      { threshold: 0.25 }
    );

    counters.forEach((el) => io.observe(el));
  }
})();
