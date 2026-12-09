export function initMagnetic(selector = ".btn") {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  document.querySelectorAll(selector).forEach((btn) => {
    btn.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse") return;

      const r = btn.getBoundingClientRect();
      const x = e.clientX - (r.left + r.width / 2);
      const y = e.clientY - (r.top + r.height / 2);
      btn.style.translate = `${x * 0.3}px ${y * 0.4}px`;
    });

    btn.addEventListener("pointerleave", () => (btn.style.translate = ""));
  });
}
