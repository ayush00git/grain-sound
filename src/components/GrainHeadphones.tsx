import { useEffect, useRef } from "react";

type Grain = { x: number; y: number; hx: number; hy: number; vx: number; vy: number; s: number; a: number };

export function GrainHeadphones() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const color = getComputedStyle(document.documentElement).getPropertyValue("--foreground").trim() || "white";
    let grains: Grain[] = [];
    let w = 0, h = 0, raf = 0;
    const mouse = { x: -9999, y: -9999 };
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const build = () => {
      const r = canvas.getBoundingClientRect();
      w = r.width; h = r.height;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const off = document.createElement("canvas");
      const W = Math.floor(w), H = Math.floor(h);
      off.width = W; off.height = H;
      const o = off.getContext("2d");
      if (!o) return;
      const cx = w / 2, cy = h * 0.55, R = Math.min(w, h) * 0.32;
      o.fillStyle = "#fff"; o.strokeStyle = "#fff";
      o.lineWidth = R * 0.11; o.lineCap = "round";
      o.beginPath(); o.arc(cx, cy, R, Math.PI * 1.08, Math.PI * 1.92); o.stroke();
      o.lineWidth = R * 0.05;
      o.beginPath(); o.arc(cx, cy + R * 0.04, R * 0.86, Math.PI * 1.12, Math.PI * 1.88); o.stroke();
      for (const side of [-1, 1]) {
        const ex = cx + side * R * 0.95;
        o.beginPath(); o.ellipse(ex, cy + R * 0.25, R * 0.24, R * 0.4, 0, 0, Math.PI * 2); o.fill();
        o.fillRect(ex - R * 0.05, cy - R * 0.25, R * 0.1, R * 0.2);
      }
      const data = o.getImageData(0, 0, W, H).data;
      const step = Math.max(2, Math.round(Math.min(w, h) / 220));
      grains = [];
      for (let y = 0; y < H; y += step)
        for (let x = 0; x < W; x += step) {
          if ((data[(y * W + x) * 4 + 3] ?? 0) > 128) {
            const jx = x + (Math.random() - 0.5) * step, jy = y + (Math.random() - 0.5) * step;
            grains.push({
              x: reduce ? jx : Math.random() * w, y: reduce ? jy : Math.random() * -h,
              hx: jx, hy: jy, vx: 0, vy: 0, s: Math.random() * 1.3 + 0.5, a: Math.random() * 0.6 + 0.4,
            });
          }
        }
    };

    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = color;
      for (const g of grains) {
        const dx = g.x - mouse.x, dy = g.y - mouse.y, d2 = dx * dx + dy * dy;
        if (d2 < 9000) {
          const f = (9000 - d2) / 9000 * 4;
          const d = Math.sqrt(d2) || 1;
          g.vx += (dx / d) * f; g.vy += (dy / d) * f;
        }
        g.vx += (g.hx - g.x) * 0.012; g.vy += (g.hy - g.y) * 0.012 + 0.05;
        g.vx *= 0.88; g.vy *= 0.88;
        g.x += g.vx; g.y += g.vy;
        ctx.globalAlpha = g.a;
        ctx.fillRect(g.x, g.y, g.s, g.s);
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(tick);
    };

    const move = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
    };
    const leave = () => { mouse.x = -9999; mouse.y = -9999; };
    const burst = () => {
      for (const g of grains) { g.vx += (Math.random() - 0.5) * 40; g.vy += (Math.random() - 0.5) * 40; }
    };

    build(); tick();
    const ro = new ResizeObserver(build); ro.observe(canvas);
    window.addEventListener("pointermove", move);
    canvas.addEventListener("pointerleave", leave);
    canvas.addEventListener("click", burst);
    return () => {
      cancelAnimationFrame(raf); ro.disconnect();
      window.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerleave", leave);
      canvas.removeEventListener("click", burst);
    };
  }, []);

  return <canvas ref={ref} aria-label="Headphones drawn in moving grains of sand" role="img" className="h-full w-full cursor-crosshair" />;
}
