import { useEffect, useRef } from "react";

const ACCENT = { r: 227, g: 43, b: 60 };
const TAU = Math.PI * 2;

function rgba(r, g, b, a) {
  return `rgba(${r}, ${g}, ${b}, ${a})`;
}

function createParticles(count, radius) {
  return Array.from({ length: count }, () => ({
    radius: radius * (0.42 + Math.random() * 0.72),
    speed: 0.18 + Math.random() * 0.42,
    phase: Math.random() * TAU,
    tilt: 0.22 + Math.random() * 0.7,
    yaw: Math.random() * TAU,
    size: 0.6 + Math.random() * 1.7,
    alpha: 0.18 + Math.random() * 0.42,
    drift: 0.08 + Math.random() * 0.2,
  }));
}

export const AICore = ({ reducedMotion = false }) => {
  const canvasRef = useRef(null);
  const wrapperRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrapper = wrapperRef.current;
    if (!canvas || !wrapper) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let rafId = 0;
    let running = true;
    let visible = true;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let particles = [];
    let start = performance.now();

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const prefersReduce =
      reducedMotion ||
      (typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches);

    const resize = () => {
      const rect = wrapper.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 1.6);
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const base = Math.min(width, height);
      const count = prefersReduce
        ? 18
        : width < 360
          ? 28
          : width < 520
            ? 42
            : 62;
      particles = createParticles(count, base * 0.42);
    };

    const onPointerMove = (event) => {
      const rect = wrapper.getBoundingClientRect();
      const nx = (event.clientX - (rect.left + rect.width / 2)) / Math.max(220, window.innerWidth * 0.35);
      const ny = (event.clientY - (rect.top + rect.height / 2)) / Math.max(220, window.innerHeight * 0.35);
      pointer.tx = Math.max(-1, Math.min(1, nx));
      pointer.ty = Math.max(-1, Math.min(1, ny));
    };

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      const cx = width / 2;
      const cy = height / 2;
      const core = Math.min(width, height) * 0.22;
      drawScene(ctx, {
        width,
        height,
        cx,
        cy,
        core,
        t: 0,
        pulse: 1,
        px: 0,
        py: 0,
        particles,
        animate: false,
      });
    };

    const tick = (now) => {
      if (!running) return;
      if (!visible || document.hidden) {
        rafId = requestAnimationFrame(tick);
        return;
      }

      const t = (now - start) / 1000;
      pointer.x += (pointer.tx - pointer.x) * 0.045;
      pointer.y += (pointer.ty - pointer.y) * 0.045;

      ctx.clearRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;
      const core = Math.min(width, height) * 0.22;
      const pulse = 1 + Math.sin(t * 1.15) * 0.038;
      const px = pointer.x * 10;
      const py = pointer.y * 8;

      drawScene(ctx, {
        width,
        height,
        cx,
        cy,
        core,
        t,
        pulse,
        px,
        py,
        particles,
        animate: true,
      });

      rafId = requestAnimationFrame(tick);
    };

    resize();

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { threshold: 0.08 }
    );
    observer.observe(wrapper);

    window.addEventListener("resize", resize, { passive: true });
    if (!prefersReduce) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
    }

    if (prefersReduce) {
      drawStatic();
    } else {
      rafId = requestAnimationFrame(tick);
    }

    return () => {
      running = false;
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, [reducedMotion]);

  return (
    <div ref={wrapperRef} className="ai-core" aria-hidden="true">
      <canvas ref={canvasRef} className="ai-core-canvas" />
    </div>
  );
};

function drawScene(ctx, { width, height, cx, cy, core, t, pulse, px, py, particles, animate }) {
  const ox = cx + px;
  const oy = cy + py;
  const r = core * pulse;

  const ambient = ctx.createRadialGradient(ox, oy, r * 0.15, ox, oy, r * 5.4);
  ambient.addColorStop(0, rgba(ACCENT.r, ACCENT.g, ACCENT.b, 0.28));
  ambient.addColorStop(0.28, rgba(ACCENT.r, ACCENT.g, ACCENT.b, 0.1));
  ambient.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = ambient;
  ctx.fillRect(0, 0, width, height);

  if (animate) {
    for (let i = 0; i < 3; i += 1) {
      const cycle = ((t * 0.2 + i / 3) % 1);
      const waveR = r * (1.55 + cycle * 2.8);
      ctx.beginPath();
      ctx.arc(ox, oy, waveR, 0, TAU);
      ctx.strokeStyle = rgba(ACCENT.r, ACCENT.g, ACCENT.b, 0.16 * (1 - cycle));
      ctx.lineWidth = 1.25;
      ctx.stroke();
    }
  }

  const rings = [
    { radius: r * 1.72, tilt: 0.32, speed: 0.24, offset: 0.15, width: 1.35, alpha: 0.62 },
    { radius: r * 2.18, tilt: 0.5, speed: -0.17, offset: 1.1, width: 1.2, alpha: 0.48 },
    { radius: r * 2.68, tilt: 0.22, speed: 0.12, offset: 2.05, width: 1.05, alpha: 0.36 },
    { radius: r * 3.18, tilt: 0.64, speed: -0.09, offset: 0.7, width: 0.9, alpha: 0.24 },
  ];

  rings.forEach((ring) => {
    const rot = animate ? t * ring.speed + ring.offset : ring.offset;
    ctx.save();
    ctx.translate(ox, oy);
    ctx.rotate(rot);
    ctx.scale(1, ring.tilt);
    ctx.beginPath();
    ctx.arc(0, 0, ring.radius, 0, TAU);
    ctx.strokeStyle = rgba(ACCENT.r, ACCENT.g, ACCENT.b, ring.alpha);
    ctx.lineWidth = ring.width / ring.tilt;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(0, 0, ring.radius, -0.55, 0.85);
    ctx.strokeStyle = rgba(255, 180, 188, ring.alpha * 0.85);
    ctx.lineWidth = (ring.width + 0.4) / ring.tilt;
    ctx.stroke();
    ctx.restore();
  });

  particles.forEach((p) => {
    const a = p.phase + (animate ? t * p.speed : 0);
    const wobble = animate ? Math.sin(t * p.drift + p.phase) * 4 : 0;
    const x = ox + Math.cos(a + p.yaw) * (p.radius + wobble);
    const y = oy + Math.sin(a) * p.radius * p.tilt;
    const depth = (Math.sin(a) + 1) * 0.5;
    ctx.beginPath();
    ctx.arc(x, y, p.size * (0.7 + depth * 0.5), 0, TAU);
    ctx.fillStyle = rgba(255, 176, 182, p.alpha * (0.55 + depth * 0.6));
    ctx.fill();
  });

  const halo = ctx.createRadialGradient(ox, oy, r * 0.15, ox, oy, r * 2.15);
  halo.addColorStop(0, rgba(ACCENT.r, ACCENT.g, ACCENT.b, 0.42));
  halo.addColorStop(0.5, rgba(ACCENT.r, ACCENT.g, ACCENT.b, 0.14));
  halo.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(ox, oy, r * 2.35, 0, TAU);
  ctx.fill();

  const sphere = ctx.createRadialGradient(
    ox - r * 0.28,
    oy - r * 0.32,
    r * 0.08,
    ox,
    oy,
    r
  );
  sphere.addColorStop(0, "rgba(255, 214, 218, 0.95)");
  sphere.addColorStop(0.18, rgba(255, 120, 130, 0.95));
  sphere.addColorStop(0.46, rgba(ACCENT.r, ACCENT.g, ACCENT.b, 0.98));
  sphere.addColorStop(0.78, "rgba(92, 12, 20, 0.96)");
  sphere.addColorStop(1, "rgba(18, 8, 10, 0.96)");
  ctx.fillStyle = sphere;
  ctx.beginPath();
  ctx.arc(ox, oy, r, 0, TAU);
  ctx.fill();

  ctx.save();
  ctx.beginPath();
  ctx.arc(ox, oy, r, 0, TAU);
  ctx.clip();
  const bandY = oy + Math.sin(t * 0.9) * r * 0.12;
  const band = ctx.createLinearGradient(ox - r, bandY, ox + r, bandY);
  band.addColorStop(0, "rgba(255,255,255,0)");
  band.addColorStop(0.5, "rgba(255, 186, 192, 0.18)");
  band.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = band;
  ctx.fillRect(ox - r, bandY - r * 0.08, r * 2, r * 0.16);
  ctx.restore();

  ctx.beginPath();
  ctx.arc(ox - r * 0.28, oy - r * 0.34, r * 0.18, 0, TAU);
  const spec = ctx.createRadialGradient(
    ox - r * 0.28,
    oy - r * 0.34,
    0,
    ox - r * 0.28,
    oy - r * 0.34,
    r * 0.18
  );
  spec.addColorStop(0, "rgba(255,255,255,0.55)");
  spec.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = spec;
  ctx.fill();
}

export default AICore;
