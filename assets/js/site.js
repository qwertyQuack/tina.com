/* shared behaviour: scroll reveals + hand-drawn strokes */
(() => {
  const els = document.querySelectorAll(".reveal, .draw");
  if (!("IntersectionObserver" in window)) {
    els.forEach(e => e.classList.add("is-in"));
    return;
  }
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
    });
  }, { threshold: 0.15 });
  els.forEach(e => {
    e.querySelectorAll?.("path").forEach(p => {
      try { p.style.setProperty("--len", Math.ceil(p.getTotalLength())); } catch (_) {}
    });
    io.observe(e);
  });
})();
