// Fades .reveal elements in as they scroll into view
export function initReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target); // only animate once
      });
    },
    { threshold: 0.15 },
  );

  document.querySelectorAll(".reveal").forEach((el, i) => {
    el.style.transitionDelay = `${(i % 3) * 80}ms`; // small stagger across each row
    observer.observe(el);
  });
}
