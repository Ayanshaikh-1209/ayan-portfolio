import { useEffect, useRef } from "react";
import { useMotion } from "../context/MotionContext";

/**
 * Swarmline Full-Website Interactive Cursor Engine
 *
 * Provides a high-visibility, full-viewport multiplayer cursor flocking layer.
 * 4 distinct agent cursors (Ada, Alan, Grace, Linus) flock around the user's pointer
 * across the entire website (Header, Hero, About, Skills, Projects, Education,
 * Contact, Footer) and during continuous scrolling.
 *
 * Features:
 * - Crisp, prominent 20px pointer arrows with authentic drop-shadow and white borders
 * - Clearly legible, high-contrast rectangular identity badges (Ada, Alan, Grace, Linus)
 * - Tapered, luminous ribbon motion trails
 * - Dynamic pursuit velocity: effortlessly keeps up with fast mouse flicking
 * - Fluid boids flocking with angular orbit distribution and inter-agent separation (no overlap)
 * - Orbiting idle motion around the cursor when mouse is still
 * - Full-viewport fixed layer (pointer-events: none, z-index: 99999, non-blocking)
 * - Touch support on mobile devices
 * - Controlled by the top Header Motion button (useMotion)
 */

// Authentic multiplayer arrow cursor path (hotspot at 0, 0)
const ARROW_PATH = new Path2D(
  "M0 0 L15.5 6.4 C16.5 6.8 16.4 8.2 15.3 8.4 L9.1 9.9 C8.6 10 8.2 10.4 8.1 10.9 L6.5 17.2 C6.3 18.2 5.0 18.3 4.6 17.4 Z"
);

const AGENT_CONFIGS = [
  {
    name: "Ada",
    color: "#FF334B", // High-visibility bright red
    stroke: "#FFFFFF",
    speed: 420,
    force: 1400,
    orbit: 72,
    angleOffset: 0,
    badgeBg: "#FF334B",
    badgeBorder: "rgba(255, 255, 255, 0.4)",
    badgeColor: "#FFFFFF",
  },
  {
    name: "Alan",
    color: "#FFFFFF", // Crisp pure white
    stroke: "#FF334B",
    speed: 390,
    force: 1300,
    orbit: 104,
    angleOffset: Math.PI * 0.5,
    badgeBg: "#161616",
    badgeBorder: "#FF334B",
    badgeColor: "#FFFFFF",
  },
  {
    name: "Grace",
    color: "#E32B3C", // Signature brand accent red
    stroke: "#FFFFFF",
    speed: 370,
    force: 1250,
    orbit: 88,
    angleOffset: Math.PI,
    badgeBg: "#C52231",
    badgeBorder: "rgba(255, 255, 255, 0.3)",
    badgeColor: "#FFFFFF",
  },
  {
    name: "Linus",
    color: "#DC2626", // Deep ruby red
    stroke: "#FFFFFF",
    speed: 440,
    force: 1450,
    orbit: 120,
    angleOffset: Math.PI * 1.5,
    badgeBg: "#991B1B",
    badgeBorder: "rgba(255, 255, 255, 0.3)",
    badgeColor: "#FFFFFF",
  },
];

const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

export const Swarmline = () => {
  const canvasRef = useRef(null);
  const { enabled: motionEnabled } = useMotion();

  // Mutable pointer ref: tracks viewport client coordinates without React re-renders
  const pointerRef = useRef({
    x: typeof window !== "undefined" ? window.innerWidth * 0.72 : 800,
    y: typeof window !== "undefined" ? window.innerHeight * 0.38 : 350,
    active: false,
    lastMoved: 0,
  });

  useEffect(() => {
    if (!motionEnabled) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    // Viewport-wide sizing with High-DPI support
    const handleResize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
    };

    handleResize();
    window.addEventListener("resize", handleResize, { passive: true });

    // Pointer update handler across the full viewport
    const updatePointer = (clientX, clientY) => {
      pointerRef.current.x = clientX;
      pointerRef.current.y = clientY;
      pointerRef.current.active = true;
      pointerRef.current.lastMoved = performance.now();
    };

    const handlePointerMove = (e) => updatePointer(e.clientX, e.clientY);
    const handlePointerDown = (e) => updatePointer(e.clientX, e.clientY);

    const handleTouchMove = (e) => {
      if (e.touches && e.touches.length > 0) {
        updatePointer(e.touches[0].clientX, e.touches[0].clientY);
      }
    };

    const handleTouchStart = (e) => {
      if (e.touches && e.touches.length > 0) {
        updatePointer(e.touches[0].clientX, e.touches[0].clientY);
      }
    };

    // Keep agents responsive during page scroll
    const handleScroll = () => {
      if (pointerRef.current.active) {
        pointerRef.current.lastMoved = performance.now();
      }
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: true });
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });

    // Initialize agent flock with distributed positions
    const isMobile = width < 768;
    const activeAgents = AGENT_CONFIGS.slice(0, isMobile ? 3 : 4).map((cfg) => {
      const angle = cfg.angleOffset;
      const initialRadius = cfg.orbit;
      return {
        ...cfg,
        x: pointerRef.current.x + Math.cos(angle) * initialRadius,
        y: pointerRef.current.y + Math.sin(angle) * initialRadius,
        vx: (Math.random() - 0.5) * 40,
        vy: (Math.random() - 0.5) * 40,
        trail: [],
      };
    });

    let lastTime = performance.now();
    let clock = 0;

    const render = (now) => {
      const dt = Math.min(0.04, (now - lastTime) / 1000);
      lastTime = now;
      clock += dt;

      // Re-apply High-DPI transform and clear full viewport
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      // Flocking center target:
      // If user moved mouse: always flock to user's cursor location (even when still)
      // If fresh page load (no mouse movement yet): gentle floating drift in hero area
      let targetCenterX, targetCenterY;
      if (pointerRef.current.active) {
        targetCenterX = pointerRef.current.x;
        targetCenterY = pointerRef.current.y;
      } else {
        targetCenterX = width * 0.72 + Math.sin(clock * 0.45) * (width * 0.1);
        targetCenterY = height * 0.38 + Math.cos(clock * 0.35) * (height * 0.08);
      }

      // Smooth pursuit & orbiting parameters
      const isMoving = pointerRef.current.active && (now - pointerRef.current.lastMoved < 650);
      const baseRadius = (isMoving ? 68 : 88) * (1 + 0.12 * Math.sin(clock * 0.9));

      // Step 1: Compute distributed orbital target points around targetCenter in synchronized constellation
      const targets = activeAgents.map((agent) => {
        const orbitAngle = clock * (isMoving ? 1.1 : 0.7) + agent.angleOffset;
        const r = baseRadius + (agent.orbit - 88) * 0.45;
        const tx = clamp(targetCenterX + Math.cos(orbitAngle) * r, 25, width - 25);
        const ty = clamp(targetCenterY + Math.sin(orbitAngle) * (r * 0.8), 25, height - 25);
        return { tx, ty };
      });

      // Step 2: Boids steering, dynamic speed scaling, and inter-agent separation
      for (let i = 0; i < activeAgents.length; i++) {
        const agent = activeAgents[i];
        const { tx, ty } = targets[i];

        const dx = tx - agent.x;
        const dy = ty - agent.y;
        const dist = Math.hypot(dx, dy) || 0.001;

        // Dynamic speed scaling: accelerates dynamically so agents never lag behind fast cursor sweeps!
        const targetSpeed = Math.max(agent.speed, dist * 8.5);
        const desiredVx = (dx / dist) * targetSpeed;
        const desiredVy = (dy / dist) * targetSpeed;

        const steerX = (desiredVx - agent.vx) * 6.5;
        const steerY = (desiredVy - agent.vy) * 6.5;

        // Strong separation force: guarantee agents never overlap labels
        let sepX = 0;
        let sepY = 0;
        for (let j = 0; j < activeAgents.length; j++) {
          if (j === i) continue;
          const other = activeAgents[j];
          const ox = agent.x - other.x;
          const oy = agent.y - other.y;
          const od = Math.hypot(ox, oy) || 0.001;
          const minSep = 95;
          if (od < minSep) {
            const factor = (minSep - od) / minSep;
            sepX += (ox / od) * factor * 1100;
            sepY += (oy / od) * factor * 1100;
          }
        }

        agent.vx += (steerX + sepX) * dt;
        agent.vy += (steerY + sepY) * dt;

        // Damping / Friction
        agent.vx *= 0.92;
        agent.vy *= 0.92;

        agent.x += agent.vx * dt;
        agent.y += agent.vy * dt;

        // Keep inside viewport bounds
        agent.x = clamp(agent.x, 15, width - 15);
        agent.y = clamp(agent.y, 15, height - 15);

        // Record trail history
        agent.trail.push({ x: agent.x, y: agent.y });
        const maxTrail = isMobile ? 10 : 16;
        if (agent.trail.length > maxTrail) {
          agent.trail.shift();
        }

        // Render luminous, tapered ribbon motion trail
        if (agent.trail.length > 2) {
          for (let p = 0; p < agent.trail.length - 1; p++) {
            const pt1 = agent.trail[p];
            const pt2 = agent.trail[p + 1];
            const progress = p / (agent.trail.length - 1); // 0 (tail) -> 1 (near head)

            ctx.beginPath();
            ctx.moveTo(pt1.x, pt1.y);
            ctx.lineTo(pt2.x, pt2.y);
            ctx.strokeStyle = agent.color;
            ctx.lineWidth = 1.2 + progress * 2.0; // Tapering width
            ctx.lineCap = "round";
            ctx.globalAlpha = 0.08 + progress * 0.65; // Dynamic alpha glow
            ctx.stroke();
          }
          ctx.globalAlpha = 1.0;
        }

        // Render Cursor Agent
        ctx.save();
        ctx.translate(agent.x, agent.y);

        // Dynamic tilt based on horizontal velocity
        const tilt = clamp((agent.vx / agent.speed) * 0.28, -0.32, 0.32);
        ctx.rotate(tilt);
        ctx.scale(1.05, 1.05);

        // Strong Cursor Drop Shadow for high contrast over text and cards
        ctx.shadowColor = "rgba(0, 0, 0, 0.85)";
        ctx.shadowBlur = 8;
        ctx.shadowOffsetX = 1;
        ctx.shadowOffsetY = 3;

        // Draw Cursor Arrow
        ctx.fillStyle = agent.color;
        ctx.strokeStyle = agent.stroke;
        ctx.lineWidth = 1.8;
        ctx.lineJoin = "round";
        ctx.lineCap = "round";
        ctx.fill(ARROW_PATH);
        ctx.stroke(ARROW_PATH);

        // Draw Attached Identity Badge
        ctx.shadowColor = "rgba(0, 0, 0, 0.75)";
        ctx.shadowBlur = 6;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 2;

        ctx.font = "700 10.5px 'Manrope', system-ui, sans-serif";
        const tagText = agent.name;
        const textW = ctx.measureText(tagText).width;
        const badgeW = Math.max(textW + 12, 30);
        const badgeH = 17;
        const badgeX = 14;
        const badgeY = 13;

        // Badge Background Container
        ctx.fillStyle = agent.badgeBg;
        ctx.beginPath();
        if (typeof ctx.roundRect === "function") {
          ctx.roundRect(badgeX, badgeY, badgeW, badgeH, 3.5);
        } else {
          ctx.rect(badgeX, badgeY, badgeW, badgeH);
        }
        ctx.fill();

        // Badge Border
        if (agent.badgeBorder) {
          ctx.strokeStyle = agent.badgeBorder;
          ctx.lineWidth = 1.2;
          ctx.stroke();
        }

        // Badge Identity Label Text
        ctx.shadowColor = "transparent";
        ctx.fillStyle = agent.badgeColor;
        ctx.fillText(tagText, badgeX + 6, badgeY + 12.5);

        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [motionEnabled]);

  if (!motionEnabled) {
    return null;
  }

  return (
    <canvas
      ref={canvasRef}
      className="swarmline-canvas"
      aria-hidden="true"
    />
  );
};

export default Swarmline;
