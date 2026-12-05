import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "../hooks/motion";

const GAP = 30;
const REACH = 170;
const RIPPLE_SPEED = 620; // px per second
const RIPPLE_LIFE = 2.2;  // seconds

/**
 * A dot grid behind the hero that bends and lights up around the cursor and
 * ripples on click. It only draws while something is moving.
 */
const HeroCanvas = () => {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const section = canvas.parentElement;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const still = prefersReducedMotion();

    let width = 0;
    let height = 0;
    let frame = 0;
    let colors = {};
    let ripples = [];
    const pointer = { x: 0, y: 0, tx: 0, ty: 0, power: 0, target: 0 };

    const readColors = () => {
      const css = getComputedStyle(document.documentElement);
      colors = {
        dot: css.getPropertyValue("--dot").trim(),
        a: css.getPropertyValue("--dot-a").trim(),
        b: css.getPropertyValue("--dot-b").trim(),
      };
    };

    const draw = (now) => {
      frame = 0;
      pointer.x += (pointer.tx - pointer.x) * 0.14;
      pointer.y += (pointer.ty - pointer.y) * 0.14;
      pointer.power += (pointer.target - pointer.power) * 0.08;
      ripples = ripples.filter((r) => (now - r.start) / 1000 < RIPPLE_LIFE);

      ctx.clearRect(0, 0, width, height);
      const lit = [];
      for (let gx = GAP / 2; gx < width; gx += GAP) {
        for (let gy = GAP / 2; gy < height; gy += GAP) {
          let x = gx;
          let y = gy;
          let glow = 0;

          const dx = gx - pointer.x;
          const dy = gy - pointer.y;
          const dist = Math.hypot(dx, dy) || 1;
          if (dist < REACH) {
            const f = (1 - dist / REACH) ** 2 * pointer.power;
            x += (dx / dist) * f * 26;
            y += (dy / dist) * f * 26;
            glow = f * 1.8;
          }

          for (const r of ripples) {
            const age = Math.max(0, (now - r.start) / 1000);
            const rx = gx - r.x;
            const ry = gy - r.y;
            const d = Math.hypot(rx, ry) || 1;
            const band = 1 - Math.abs(d - age * RIPPLE_SPEED) / 70;
            if (band <= 0) continue;
            const f = band * (1 - age / RIPPLE_LIFE);
            x += (rx / d) * f * 12;
            y += (ry / d) * f * 12;
            glow += f;
          }

          if (glow > 0.03) lit.push([x, y, Math.min(glow, 1), dist]);
          else {
            ctx.fillStyle = colors.dot;
            ctx.fillRect(x - 1, y - 1, 2, 2);
          }
        }
      }

      for (const [x, y, glow, dist] of lit) {
        ctx.globalAlpha = 0.35 + glow * 0.65;
        ctx.fillStyle = dist < REACH / 2 ? colors.b : colors.a;
        ctx.beginPath();
        ctx.arc(x, y, 1 + glow * 2, 0, Math.PI * 2);
        ctx.fill();
        // Link the brightest dots to the cursor
        if (glow > 0.22 && dist < REACH && pointer.power > 0.1) {
          ctx.globalAlpha = glow * 0.35;
          ctx.strokeStyle = colors.a;
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.stroke();
        }
      }
      ctx.globalAlpha = 1;

      const moving =
        ripples.length > 0 ||
        Math.abs(pointer.tx - pointer.x) > 0.3 ||
        Math.abs(pointer.ty - pointer.y) > 0.3 ||
        Math.abs(pointer.target - pointer.power) > 0.005;
      if (moving) request();
    };

    const request = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = section.clientWidth;
      height = section.clientHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      request();
    };

    const locate = (e) => {
      const box = canvas.getBoundingClientRect();
      return { x: e.clientX - box.left, y: e.clientY - box.top };
    };
    const onMove = (e) => {
      if (still || e.pointerType === "touch") return;
      const { x, y } = locate(e);
      if (pointer.power < 0.02) Object.assign(pointer, { x, y });
      Object.assign(pointer, { tx: x, ty: y, target: 1 });
      request();
    };
    const onLeave = () => {
      pointer.target = 0;
      request();
    };
    const onDown = (e) => {
      if (still) return;
      ripples.push({ ...locate(e), start: performance.now() });
      request();
    };

    readColors();
    const sizes = new ResizeObserver(resize);
    sizes.observe(section);
    const themes = new MutationObserver(() => {
      readColors();
      request();
    });
    themes.observe(document.documentElement, { attributeFilter: ["data-theme"] });

    section.addEventListener("pointermove", onMove);
    section.addEventListener("pointerleave", onLeave);
    section.addEventListener("pointerdown", onDown);

    // A single welcome ripple, starting behind the portrait
    if (!still) {
      const wide = window.innerWidth >= 768;
      ripples.push({
        x: section.clientWidth * (wide ? 0.72 : 0.5),
        y: section.clientHeight * (wide ? 0.52 : 0.3),
        start: performance.now() + 250,
      });
    }

    return () => {
      cancelAnimationFrame(frame);
      sizes.disconnect();
      themes.disconnect();
      section.removeEventListener("pointermove", onMove);
      section.removeEventListener("pointerleave", onLeave);
      section.removeEventListener("pointerdown", onDown);
    };
  }, []);

  return <canvas ref={ref} className="hero-canvas" aria-hidden="true" />;
};

export default HeroCanvas;
