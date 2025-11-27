/* index.js — Full Experience (otimizado) */

/* Helpers */
const prefersReduced = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;
document.getElementById("year") &&
  (document.getElementById("year").textContent = new Date().getFullYear());

/* ---------------- TYPEWRITER ---------------- */
(function typewriter() {
  const el = document.getElementById("typewriter");
  if (!el) return;
  const words = ["Back-End", "Full-Stack", "Freelancer"];
  let wi = 0,
    ci = 0,
    del = false;
  if (prefersReduced) {
    el.textContent = words[0];
    return;
  }

  function tick() {
    const w = words[wi];
    el.textContent = w.substring(0, ci);
    if (!del && ci < w.length) ci++;
    else if (del && ci > 0) ci--;
    else if (!del && ci === w.length) {
      del = true;
      setTimeout(tick, 900);
      return;
    } else {
      del = false;
      wi = (wi + 1) % words.length;
    }
    setTimeout(tick, del ? 50 : 110);
  }
  tick();
})();

(function particles() {
  const canvas = document.getElementById("bgCanvas");
  if (!canvas || prefersReduced) return;
  const ctx = canvas.getContext("2d");
  let w = (canvas.width = innerWidth),
    h = (canvas.height = innerHeight);
  const COUNT = 70,
    DIST = 160;
  let parts = [];

  function resize() {
    canvas.width = document.documentElement.clientWidth;
    canvas.height = document.documentElement.clientHeight;

    init();
  }
  window.addEventListener("resize", resize);

  function init() {
    parts = [];
    for (let i = 0; i < COUNT; i++) {
      parts.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.6,
        vy: (Math.random() - 0.5) * 0.6,
        r: Math.random() * 1.6 + 0.6,
      });
    }
  }
  init();

  function loop() {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "rgba(255,255,255,0.36)";
    parts.forEach((p) => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;
    });

    ctx.strokeStyle = "rgba(255,255,255,0.06)";
    ctx.lineWidth = 1;
    for (let i = 0; i < parts.length; i++) {
      for (let j = i + 1; j < parts.length; j++) {
        const dx = parts[i].x - parts[j].x;
        const dy = parts[i].y - parts[j].y;
        const d = Math.sqrt(dx * dx + dy * dy);
        if (d < DIST) {
          ctx.beginPath();
          ctx.moveTo(parts[i].x, parts[i].y);
          ctx.lineTo(parts[j].x, parts[j].y);
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(loop);
  }
  loop();
})();

(function blobs() {
  const a = document.getElementById("blobA"),
    b = document.getElementById("blobB");
  if (!a || !b || prefersReduced) return;
  window.addEventListener("mousemove", (e) => {
    const nx = e.clientX / innerWidth - 0.5;
    const ny = e.clientY / innerHeight - 0.5;
    a.style.transform = `translate(${nx * -18}px, ${ny * -18}px)`;
    b.style.transform = `translate(${nx * 12}px, ${ny * 12}px)`;
  });
})();

/* ---------------- MOBILE MENU ---------------- */
(function mobile() {
  const btn = document.getElementById("menuBtn");
  if (!btn) return;
  let open = false;
  const menu = document.createElement("div");
  menu.className =
    "fixed top-16 right-6 bg-bg/90 border border-white/6 rounded-lg p-3 backdrop-blur-lg z-60 md:hidden hidden";
  menu.innerHTML = `<a href="#home" class="block py-2 px-3 hover:text-brand">Home</a><a href="#stacks" class="block py-2 px-3 hover:text-brand">Stacks</a><a href="#projetos" class="block py-2 px-3 hover:text-brand">Projetos</a><a href="#contato" class="block py-2 px-3 hover:text-brand">Contato</a>`;
  document.body.appendChild(menu);
  btn.addEventListener("click", () => {
    open = !open;
    menu.classList.toggle("hidden", !open);
  });
})();

/* ---------------- GSAP (animations) ---------------- */
(function animate() {
  if (prefersReduced) return;
  gsap.registerPlugin(ScrollTrigger);

  // hero entrance
  gsap
    .timeline()
    .from("#hero-wrapper h1", {
      opacity: 0,
      y: 20,
      duration: 0.8,
      ease: "power3.out",
    })
    .from(
      "#hero-wrapper h2",
      { opacity: 0, y: 20, duration: 0.7, ease: "power3.out" },
      "-=0.48"
    )
    .from(
      "#hero-wrapper a",
      { opacity: 0, y: 12, stagger: 0.08, duration: 0.6, ease: "power3.out" },
      "-=0.4"
    );

  // stacks entry + float
  gsap.utils.toArray(".stack-item").forEach((el, i) => {
    gsap.fromTo(
      el,
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.7,
        delay: i * 0.06,
        ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 90%" },
      }
    );
  });
  gsap.to(".stack-item i", {
    y: -6,
    repeat: -1,
    yoyo: true,
    duration: 2.6,
    ease: "sine.inOut",
    stagger: { each: 0.06, from: "center" },
  });

  // project cards: strong stagger + scale
  gsap.utils.toArray(".project-card").forEach((card, i) => {
    gsap.fromTo(
      card,
      { opacity: 0, y: 30, scale: 0.96 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.9,
        delay: i * 0.12,
        ease: "power3.out",
        scrollTrigger: { trigger: card, start: "top 90%" },
      }
    );
  });

  // footer reveal
  gsap.from("footer", {
    opacity: 0,
    y: 20,
    duration: 0.7,
    ease: "power3.out",
    scrollTrigger: { trigger: "footer", start: "top 95%" },
  });
})();

/* ---------------- CARD INTERACTIONS (tilt + highlight) ---------------- */
(function cardHover() {
  const cards = document.querySelectorAll(".tilt");
  if (!cards.length) return;
  cards.forEach((card) => {
    const highlight = card.querySelector(".card-highlight");
    card.addEventListener("mousemove", (e) => {
      const r = card.getBoundingClientRect();
      const px = e.clientX - r.left;
      const py = e.clientY - r.top;
      const cx = px / r.width - 0.5;
      const cy = py / r.height - 0.5;
      const tiltX = -cy * 6;
      const tiltY = cx * 6;
      card.style.transform = `rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
      if (highlight) {
        highlight.style.opacity = "1";
        highlight.style.transform = `translate(${cx * 10}px, ${cy * 10}px)`;
      }
    });
    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
      if (highlight) {
        highlight.style.opacity = "0";
        highlight.style.transform = "";
      }
    });
  });
})();

/* ---------------- BACK-TO-TOP SMOOTH ---------------- */
(function backTop() {
  document.querySelectorAll('a[href="#home"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });
})();

/* ---------------- ABOUT ANIMATION ---------------- */
(function aboutAnim() {
  if (prefersReduced) return;

  gsap.fromTo(
    ".about-wrapper",
    { opacity: 0, y: 40 },
    {
      opacity: 1,
      y: 0,
      duration: 1.1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".about-wrapper",
        start: "top 85%",
      },
    }
  );

  gsap.from(".about-photo", {
    opacity: 0,
    scale: 0.85,
    duration: 1.2,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".about-wrapper",
      start: "top 85%",
    },
  });

  gsap.from(".about-text", {
    opacity: 0,
    x: 40,
    duration: 1,
    ease: "power3.out",
    delay: 0.15,
    scrollTrigger: {
      trigger: ".about-wrapper",
      start: "top 85%",
    },
  });
})();
