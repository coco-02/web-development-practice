// Scrambles an element's text through random symbols into a new phrase
export class TextScramble {
  constructor(el) {
    this.el = el;
    this.chars = "!<>-_\\/[]{}=+*^?#01";
  }

  setText(text) {
    const old = this.el.textContent;
    const length = Math.max(old.length, text.length);

    this.queue = Array.from({ length }, (_, i) => {
      const start = Math.floor(Math.random() * 25);
      const end = start + Math.floor(Math.random() * 25);
      return { from: old[i] ?? "", to: text[i] ?? "", start, end };
    });

    cancelAnimationFrame(this.raf);
    this.frame = 0;
    return new Promise((resolve) => {
      this.resolve = resolve;
      this.update();
    });
  }

  update = () => {
    let done = 0;
    let out = "";

    for (const q of this.queue) {
      if (this.frame >= q.end) {
        done++;
        out += q.to;
      } else if (this.frame >= q.start) {
        out += this.chars[Math.floor(Math.random() * this.chars.length)];
      } else {
        out += q.from;
      }
    }

    this.el.textContent = out;

    if (done === this.queue.length) {
      this.resolve();
      return;
    }
    this.frame++;
    this.raf = requestAnimationFrame(this.update);
  };
}
