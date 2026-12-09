import { initNav } from "./modules/nav.js";
import { ThemeToggle } from "./modules/theme.js";
import { CommandPalette } from "./modules/palette.js";
import { initTilt } from "./modules/tilt.js";
import { initMagnetic } from "./modules/magnetic.js";
import { initReveal } from "./modules/reveal.js";

initNav();
new ThemeToggle(document.querySelector(".theme-toggle"));
new CommandPalette();
initTilt();
initMagnetic();
initReveal();

document.querySelectorAll(".site-nav a").forEach((link) => {
  if (link.pathname === location.pathname) {
    link.setAttribute("aria-current", "page");
  }
});
