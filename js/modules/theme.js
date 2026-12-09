// Dark/light toggle. The new theme spreads out in a circle from where you click.
export class ThemeToggle {
  constructor(button) {
    if (!button) return;
    this.button = button;
    this.root = document.documentElement;
    this.meta = document.querySelector('meta[name="theme-color"]');
    this.updateUi(this.current);
    button.addEventListener("click", (e) => this.toggle(e));
  }

  get current() {
    return this.root.dataset.theme === "dark" ? "dark" : "light";
  }

  updateUi(theme) {
    this.button.setAttribute("aria-pressed", String(theme === "dark"));
    this.meta?.setAttribute(
      "content",
      theme === "dark" ? "#121412" : "#fbfaf7",
    );
  }

  apply(theme) {
    this.root.dataset.theme = theme;
    this.updateUi(theme);
    try {
      localStorage.setItem("theme", theme);
    } catch {
      // Storage blocked: the theme still applies for this visit
    }
  }

  toggle(event) {
    const next = this.current === "dark" ? "light" : "dark";
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!document.startViewTransition || reduce) return this.apply(next);

    const rect = this.button.getBoundingClientRect();
    const x = event.clientX || rect.left + rect.width / 2;
    const y = event.clientY || rect.top + rect.height / 2;
    const radius = Math.hypot(
      Math.max(x, innerWidth - x),
      Math.max(y, innerHeight - y),
    );

    this.root.classList.add("theme-switching");
    const transition = document.startViewTransition(() => this.apply(next));

    transition.ready.then(() => {
      this.root.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${radius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 650,
          easing: "cubic-bezier(0.2, 0.7, 0.2, 1)",
          pseudoElement: "::view-transition-new(root)",
        },
      );
    });
    transition.finished.finally(() =>
      this.root.classList.remove("theme-switching"),
    );
  }
}
