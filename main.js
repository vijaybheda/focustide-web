(() => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.querySelectorAll("[data-year]").forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });

  document.querySelectorAll(".reveal").forEach((el) => {
    const delay = el.getAttribute("data-delay");
    if (delay) el.style.setProperty("--delay", delay);
  });

  // Scroll-linked tide height + nav hide
  const root = document.documentElement;
  const nav = document.querySelector("[data-nav]");
  let lastY = 0;
  let ticking = false;

  const onScroll = () => {
    const y = window.scrollY;
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const progress = Math.min(1, Math.max(0, y / max));
    root.style.setProperty("--tide", `${12 + progress * 38}%`);

    if (nav) {
      nav.classList.toggle("is-scrolled", y > 24);
      if (!reduceMotion) {
        const goingDown = y > lastY && y > 140;
        nav.classList.toggle("is-hidden", goingDown);
      }
    }
    lastY = y;
    ticking = false;
  };

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        requestAnimationFrame(onScroll);
        ticking = true;
      }
    },
    { passive: true },
  );
  onScroll();

  // Reveal on enter (hero marks in immediately)
  const revealEls = document.querySelectorAll(".reveal");
  document.querySelectorAll(".hero .reveal").forEach((el) => el.classList.add("is-in"));
  if (reduceMotion) {
    revealEls.forEach((el) => el.classList.add("is-in"));
  } else if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -4% 0px" },
    );
    revealEls.forEach((el) => {
      if (!el.classList.contains("is-in")) io.observe(el);
    });
  } else {
    revealEls.forEach((el) => el.classList.add("is-in"));
  }

  // Soft parallax
  if (!reduceMotion) {
    const layers = [...document.querySelectorAll("[data-parallax]")];
    if (layers.length) {
      let pxTick = false;
      const updateParallax = () => {
        const vh = window.innerHeight;
        layers.forEach((el) => {
          const speed = Number(el.getAttribute("data-parallax") || 0.1);
          const rect = el.getBoundingClientRect();
          const mid = rect.top + rect.height / 2;
          const offset = (mid - vh / 2) * -speed;
          el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
        });
        pxTick = false;
      };
      window.addEventListener(
        "scroll",
        () => {
          if (!pxTick) {
            requestAnimationFrame(updateParallax);
            pxTick = true;
          }
        },
        { passive: true },
      );
      updateParallax();
    }
  }

  // Sticky stage cycle
  const stages = [
    {
      title: "Focus",
      body: "Deep work in timed sessions. The water rises with every second — progress you feel, not a thin ring.",
    },
    {
      title: "Short break",
      body: "Step away without losing the thread. The UI turns green so rest feels intentional, not accidental.",
    },
    {
      title: "Long break",
      body: "After a few pomodoros, take a longer reset. Blue marks the deeper pause before the next tide.",
    },
  ];

  const titleEl = document.querySelector("[data-cycle-title]");
  const bodyEl = document.querySelector("[data-cycle-body]");
  const stepEls = document.querySelectorAll("[data-stage]");
  const shotEls = document.querySelectorAll("[data-stage-img]");
  const triggers = document.querySelectorAll("[data-stage-trigger]");
  let activeStage = 0;

  const setStage = (index) => {
    if (index === activeStage) return;
    activeStage = index;
    document.body.dataset.stage = String(index);

    if (titleEl && bodyEl) {
      titleEl.style.opacity = "0";
      bodyEl.style.opacity = "0";
      window.setTimeout(() => {
        titleEl.textContent = stages[index].title;
        bodyEl.textContent = stages[index].body;
        titleEl.style.opacity = "1";
        bodyEl.style.opacity = "1";
      }, reduceMotion ? 0 : 160);
    }

    stepEls.forEach((el) => {
      el.classList.toggle("is-active", Number(el.getAttribute("data-stage")) === index);
    });
    shotEls.forEach((el) => {
      el.classList.toggle("is-active", Number(el.getAttribute("data-stage-img")) === index);
    });
  };

  document.body.dataset.stage = "0";

  if ("IntersectionObserver" in window && triggers.length) {
    const stageIo = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!visible) return;
        const idx = Number(visible.target.getAttribute("data-stage-trigger"));
        if (!Number.isNaN(idx)) setStage(idx);
      },
      { threshold: [0.35, 0.55, 0.75] },
    );
    triggers.forEach((el) => stageIo.observe(el));
  }

  stepEls.forEach((el) => {
    el.addEventListener("click", () => {
      const idx = Number(el.getAttribute("data-stage"));
      const target = document.querySelector(`[data-stage-trigger="${idx}"]`);
      if (target) {
        target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
      }
      setStage(idx);
    });
  });
})();
