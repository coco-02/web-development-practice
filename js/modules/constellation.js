// Drifting dots that link up when close and are drawn towards the mouse.
// Only animates while on screen; draws a still frame if reduced motion is on.
export class Constellation {
  constructor(canvas, { count = 70, linkDistance = 130 } = {}) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    this.linkDistance = linkDistance;
    this.mouse = { x: -9999, y: -9999 };
    this.reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    this.visible = false;

    this.resize();
    this.points = Array.from({ length: count }, () => ({
      x: Math.random() * this.w,
      y: Math.random() * this.h,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
    }));

    new ResizeObserver(() => {
      this.resize();
      if (this.reduce) this.draw();
    }).observe(canvas);

    const area = canvas.parentElement;
    area.addEventListener("pointermove", (e) => {
      const r = canvas.getBoundingClientRect();
      this.mouse.x = e.clientX - r.left;
      this.mouse.y = e.clientY - r.top;
    });
    area.addEventListener("pointerleave", () => {
      this.mouse.x = -9999;
      this.mouse.y = -9999;
    });

    new IntersectionObserver(([entry]) => {
      const wasVisible = this.visible;
      this.visible = entry.isIntersecting;
      if (this.reduce) return this.draw();
      if (this.visible && !wasVisible) this.loop();
    }).observe(canvas);
  }

  resize() {
    const dpr = window.devicePixelRatio || 1;
    const { width, height } = this.canvas.getBoundingClientRect();
    this.w = Math.max(width, 1);
    this.h = Math.max(height, 1);
    this.canvas.width = this.w * dpr;
    this.canvas.height = this.h * dpr;
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  loop = () => {
    if (!this.visible) return;
    this.step();
    this.draw();
    requestAnimationFrame(this.loop);
  };

  step() {
    for (const p of this.points) {
      const dx = this.mouse.x - p.x;
      const dy = this.mouse.y - p.y;
      const d = Math.hypot(dx, dy);
      if (d < 180 && d > 0) {
        p.vx += (dx / d) * 0.02;
        p.vy += (dy / d) * 0.02;
      }

      // Cap the speed so points don't fly off
      const speed = Math.hypot(p.vx, p.vy);
      if (speed > 1.2) {
        p.vx *= 1.2 / speed;
        p.vy *= 1.2 / speed;
      }

      // Wrap around the edges
      p.x = (p.x + p.vx + this.w) % this.w;
      p.y = (p.y + p.vy + this.h) % this.h;
    }
  }

  draw() {
    const { ctx, w, h, points, linkDistance } = this;
    const color = getComputedStyle(document.documentElement)
      .getPropertyValue("--accent")
      .trim();

    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = color;
    ctx.strokeStyle = color;

    for (let i = 0; i < points.length; i++) {
      const a = points[i];

      ctx.globalAlpha = 1;
      ctx.beginPath();
      ctx.arc(a.x, a.y, 2, 0, Math.PI * 2);
      ctx.fill();

      for (let j = i + 1; j < points.length; j++) {
        const b = points[j];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < linkDistance) {
          ctx.globalAlpha = 1 - d / linkDistance;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    }
    ctx.globalAlpha = 1;
  }
}
