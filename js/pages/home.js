import { Constellation } from "../modules/constellation.js";
import { TextScramble } from "../modules/scramble.js";

const canvas = document.querySelector(".hero-canvas");
if (canvas) new Constellation(canvas);

const el = document.querySelector("[data-phrases]");
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

if (el && !reduce) {
  const phrases = JSON.parse(el.dataset.phrases);
  const fx = new TextScramble(el);
  let i = 1; // phrase 0 is already showing

  const next = async () => {
    await fx.setText(phrases[i]);
    i = (i + 1) % phrases.length;
    setTimeout(next, 2500);
  };

  setTimeout(next, 2000);
}
