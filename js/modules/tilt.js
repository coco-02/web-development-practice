export function initTilt() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  let active = null;
  const reset = (card) => (card.style.transform = "");

  document.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;

    const card = e.target instanceof Element ? e.target.closest(".tilt") : null;
    if (active && active !== "card") reset(active);
    active = card;
    if (!card) return;

    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;

    card.style.setProperty("--mx", `${x * 100}%`);
    card.style.setProperty("--my", `${y * 100}%`);
    card.style.transform = `perspective(800px) rotateX(${(0.5 - y) * 10}deg) rotateY(${(x - 0.5) * 10}deg) translateY(-4px)`;
  });

  document.documentElement.addEventListener("pointerleave", () => {
    if (active) reset(active);
    active = null;
  });
}
