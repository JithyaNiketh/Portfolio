import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import "./DotField.css";

const SPACING = 32;
const DOT_RADIUS = 1.2;
const MAX_DOT_RADIUS = 3; 
const INFLUENCE_RADIUS = 150; 
const PUSH = 26; 
const BASE_ALPHA = 0.1; 
const MAX_ALPHA = 0.85; 
const STIFFNESS = 0.1; 
const DAMPING = 0.78; 

const TRAIL_LIFETIME = 450; 
const TRAIL_WIDTH = 8; 
const TRAIL_ALPHA = 0.5; 
const TRAIL_MIN_STEP = 2;  

const IDLE_GRACE = 900; 
const EDGE_MARGIN = 60; 
const TAU = Math.PI * 2;

const RESPECT_REDUCED_MOTION = false;

function parseHex(value) {
  const hex = (value || "").trim().replace("#", "");
  if (!/^([0-9a-f]{3}|[0-9a-f]{6})$/i.test(hex)) return null;
  const full =
    hex.length === 3
      ? hex
          .split("")
          .map((c) => c + c)
          .join("")
      : hex;
  const n = parseInt(full, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function readColor(name, fallback) {
  const raw = getComputedStyle(document.documentElement).getPropertyValue(name);
  return parseHex(raw) || parseHex(fallback);
}

export default function DotField() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    const accent = readColor("--accent", "#b6a0ff");
    const base = readColor("--text-primary", "#f5f5f5");
    const restFill = `rgba(${base[0]},${base[1]},${base[2]},${BASE_ALPHA})`;

    const reduceMotion =
      RESPECT_REDUCED_MOTION &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const interactive =
      window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
      !reduceMotion;

    let width = 0;
    let height = 0;
    let cols = 0;
    let rows = 0; 
    let offX = new Float32Array(0);
    let offY = new Float32Array(0);
    let velX = new Float32Array(0);
    let velY = new Float32Array(0);

    const activeX = [];
    const activeY = [];
    const activeProx = [];
    const trail = [];

    const mouse = { x: 0, y: 0 }; 
    let cursorEl = null;
    let hasMoved = false;
    let pointerInside = false;
    let lastActivity = 0;
    let lastTime = 0;
    let rafId = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const nextCols = Math.max(1, Math.floor(width / SPACING));
      if (nextCols !== cols) {
        cols = nextCols;
        rows = 0;
        offX = new Float32Array(0);
        offY = new Float32Array(0);
        velX = new Float32Array(0);
        velY = new Float32Array(0);
      }
    };

    const ensureRows = (needed) => {
      if (needed <= rows) return;
      const nextRows = needed + 32;
      const grow = (old) => {
        const next = new Float32Array(cols * nextRows);
        next.set(old);
        return next;
      };
      offX = grow(offX);
      offY = grow(offY);
      velX = grow(velX);
      velY = grow(velY);
      rows = nextRows;
    };

    const getPointer = () => {
      if (!interactive || !hasMoved || !pointerInside) return null;
      if (document.body.classList.contains("intro-playing")) return null;

      if (!cursorEl) cursorEl = document.querySelector(".custom-cursor");

      return {
        x: cursorEl ? gsap.getProperty(cursorEl, "x") : mouse.x,
        y: cursorEl ? gsap.getProperty(cursorEl, "y") : mouse.y,
      };
    };

    const frame = (now) => {
      rafId = 0;

      const dt = lastTime ? Math.min((now - lastTime) / 16.667, 3) : 1;
      lastTime = now;

      const scrollY = window.scrollY || window.pageYOffset || 0;
      const p = getPointer();
      const pageY = p ? p.y + scrollY : 0; 
      if (
        p &&
        p.x > -40 &&
        p.x < width + 40 &&
        p.y > -40 &&
        p.y < height + 40
      ) {
        const last = trail[trail.length - 1];
        if (!last || Math.hypot(p.x - last.x, pageY - last.y) >= TRAIL_MIN_STEP) {
          trail.push({ x: p.x, y: pageY, t: now });
        }
      }
      while (trail.length && now - trail[0].t > TRAIL_LIFETIME) trail.shift();

      const firstRow = Math.max(0, Math.floor((scrollY - EDGE_MARGIN) / SPACING));
      const lastRow = Math.ceil((scrollY + height + EDGE_MARGIN) / SPACING);
      ensureRows(lastRow + 1);

      const startX = (width - (cols - 1) * SPACING) / 2;
      const R = INFLUENCE_RADIUS;
      const R2 = R * R;
      const damp = Math.pow(DAMPING, dt);
      let moving = false;

      ctx.clearRect(0, 0, width, height);

      activeX.length = 0;
      activeY.length = 0;
      activeProx.length = 0;

      ctx.fillStyle = restFill;
      ctx.beginPath();

      for (let r = firstRow; r <= lastRow; r++) {
        const hy = SPACING / 2 + r * SPACING;

        for (let c = 0; c < cols; c++) {
          const i = r * cols + c;
          const hx = startX + c * SPACING;
          let tx = 0;
          let ty = 0;
          let prox = 0;

          if (p) {
            const dx = hx - p.x;
            const dy = hy - pageY;
            const d2 = dx * dx + dy * dy;
            if (d2 < R2) {
              const d = Math.sqrt(d2) || 0.0001;
              prox = 1 - d / R;
              const push = prox * prox * PUSH;
              tx = (dx / d) * push;
              ty = (dy / d) * push;
            }
          }

          let ox = offX[i];
          let oy = offY[i];
          const vx = (velX[i] + (tx - ox) * STIFFNESS * dt) * damp;
          const vy = (velY[i] + (ty - oy) * STIFFNESS * dt) * damp;
          ox += vx * dt;
          oy += vy * dt;

          offX[i] = ox;
          offY[i] = oy;
          velX[i] = vx;
          velY[i] = vy;

          if (
            Math.abs(vx) > 0.02 ||
            Math.abs(vy) > 0.02 ||
            Math.abs(tx - ox) > 0.05 ||
            Math.abs(ty - oy) > 0.05
          ) {
            moving = true;
          }

          const x = hx + ox;
          const y = hy + oy - scrollY; 

          if (prox > 0) {
            activeX.push(x);
            activeY.push(y);
            activeProx.push(prox);
          } else {
            ctx.moveTo(x + DOT_RADIUS, y);
            ctx.arc(x, y, DOT_RADIUS, 0, TAU);
          }
        }
      }
      ctx.fill();

      for (let k = 0; k < activeProx.length; k++) {
        const prox = activeProx[k];
        const e = prox * prox * (3 - 2 * prox); // smoothstep
        const radius = DOT_RADIUS + (MAX_DOT_RADIUS - DOT_RADIUS) * e;
        const alpha = BASE_ALPHA + (MAX_ALPHA - BASE_ALPHA) * e;
        const mix = Math.min(1, e * 1.5);
        const cr = Math.round(base[0] + (accent[0] - base[0]) * mix);
        const cg = Math.round(base[1] + (accent[1] - base[1]) * mix);
        const cb = Math.round(base[2] + (accent[2] - base[2]) * mix);

        ctx.fillStyle = `rgba(${cr},${cg},${cb},${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(activeX[k], activeY[k], radius, 0, TAU);
        ctx.fill();
      }

      if (trail.length > 1) {
        ctx.lineCap = "round";
        for (let i = 1; i < trail.length; i++) {
          const a = trail[i - 1];
          const b = trail[i];
          if (b.t - a.t > 120) continue;
          const life = 1 - (now - b.t) / TRAIL_LIFETIME;
          if (life <= 0) continue;

          ctx.strokeStyle = `rgba(${accent[0]},${accent[1]},${accent[2]},${(
            TRAIL_ALPHA * life
          ).toFixed(3)})`;
          ctx.lineWidth = TRAIL_WIDTH * life;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y - scrollY);
          ctx.lineTo(b.x, b.y - scrollY);
          ctx.stroke();
        }
      }

      const keepGoing =
        moving || trail.length > 0 || now - lastActivity < IDLE_GRACE;

      if (keepGoing) {
        rafId = requestAnimationFrame(frame);
      } else {
        lastTime = 0;
      }
    };

    const redraw = () => {
      if (!rafId) rafId = requestAnimationFrame(frame);
    };

    const wake = () => {
      lastActivity = performance.now();
      redraw();
    };
    const handleMove = (event) => {
      mouse.x = event.clientX;
      mouse.y = event.clientY;
      hasMoved = true;
      pointerInside = true;
      wake();
    };

    const handleLeave = () => {
      pointerInside = false;
      wake();
    };

    const handleScroll = () => wake();

    const resizeObserver = new ResizeObserver(() => {
      resize();
      redraw();
    });
    resizeObserver.observe(canvas);

    window.addEventListener("scroll", handleScroll, { passive: true });

    if (interactive) {
      window.addEventListener("mousemove", handleMove, { passive: true });
      document.documentElement.addEventListener("mouseleave", handleLeave);
    }

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("mousemove", handleMove);
      document.documentElement.removeEventListener("mouseleave", handleLeave);
    };
  }, []);

  return <canvas ref={canvasRef} className="dot-field" aria-hidden="true" />;
}