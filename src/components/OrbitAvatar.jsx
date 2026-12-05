/* eslint-disable react/prop-types */
import { useEffect, useRef } from "react";
import { FRONTEND, BACKEND, DATABASES, brandVars } from "../data/skills";
import { prefersReducedMotion } from "../hooks/motion";

const NAMES = [
  "React.js", "TypeScript", "Node.js", "JavaScript",
  "Next.js", "MongoDB", "TailwindCSS", "Firebase",
];
const ALL = [...FRONTEND, ...BACKEND, ...DATABASES];
const ORBIT = NAMES.map((name) => ALL.find((skill) => skill.name === name));

const HOVER_SPEED = 0.55; // radians per second
const INTRO_SPEED = 3.6;
const TILT = -0.19;       // radians

/**
 * The portrait with a tilted 3D ring of tech icons. The ring spins in on load
 * and settles, turns while hovered, and can be flicked by dragging.
 */
const OrbitAvatar = ({ children }) => {
  const rootRef = useRef(null);
  const itemsRef = useRef([]);

  useEffect(() => {
    const root = rootRef.current;
    const still = prefersReducedMotion();
    let angle = 0.35;
    let speed = still ? 0 : INTRO_SPEED;
    let hovering = false;
    let drag = null;
    let frame = 0;
    let last = 0;

    const place = () => {
      const size = root.offsetWidth;
      itemsRef.current.forEach((el, i) => {
        if (!el) return;
        const a = angle + (i / ORBIT.length) * Math.PI * 2;
        const depth = Math.sin(a); // -1 behind, 1 in front
        const x = Math.cos(a) * size * 0.64;
        const y = depth * size * 0.2;
        const px = x * Math.cos(TILT) - y * Math.sin(TILT);
        const py = x * Math.sin(TILT) + y * Math.cos(TILT) + size * 0.17;
        const scale = 0.82 + depth * 0.22;
        el.style.transform = `translate(-50%, -50%) translate(${px}px, ${py}px) scale(${scale})`;
        el.style.zIndex = depth > 0 ? 3 : 1;
        el.style.opacity = 0.7 + (depth + 1) * 0.15;
      });
    };

    const tick = (now) => {
      frame = 0;
      const dt = Math.min((now - (last || now)) / 1000, 0.05);
      last = now;
      if (!drag) {
        const goal = hovering && !still ? HOVER_SPEED : 0;
        speed += (goal - speed) * Math.min(dt * 1.5, 1);
        angle += speed * dt;
      }
      place();
      if (drag || hovering || Math.abs(speed) > 0.02) request();
      else last = 0;
    };
    const request = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const onEnter = (e) => {
      if (e.pointerType === "touch" || still) return;
      hovering = true;
      request();
    };
    const onLeave = () => {
      hovering = false;
    };
    const onDown = (e) => {
      drag = { x: e.clientX, time: e.timeStamp };
      speed = 0;
      root.setPointerCapture(e.pointerId);
      request();
    };
    const onMove = (e) => {
      if (!drag) return;
      const turn = -(e.clientX - drag.x) / (root.offsetWidth * 0.55);
      const dt = Math.max((e.timeStamp - drag.time) / 1000, 0.008);
      angle += turn;
      speed = still ? 0 : Math.max(-7, Math.min(7, turn / dt));
      drag = { x: e.clientX, time: e.timeStamp };
    };
    const onUp = (e) => {
      if (!drag) return;
      // Holding still before letting go means no flick
      if (e.timeStamp - drag.time > 90) speed = 0;
      drag = null;
      request();
    };

    const sizes = new ResizeObserver(() => {
      place();
      request();
    });
    sizes.observe(root);
    const events = {
      pointerenter: onEnter,
      pointerleave: onLeave,
      pointerdown: onDown,
      pointermove: onMove,
      pointerup: onUp,
      pointercancel: onUp,
    };
    Object.entries(events).forEach(([type, fn]) => root.addEventListener(type, fn));

    return () => {
      cancelAnimationFrame(frame);
      sizes.disconnect();
      Object.entries(events).forEach(([type, fn]) => root.removeEventListener(type, fn));
    };
  }, []);

  return (
    <div ref={rootRef} className="orbit">
      <div className="banner-avatar" data-fx="tilt">
        {children}
      </div>
      {ORBIT.map((skill, i) => (
        <span
          key={skill.name}
          ref={(el) => (itemsRef.current[i] = el)}
          className="orbit-item"
          style={brandVars(skill)}
          aria-hidden="true"
        >
          <span className="orbit-badge" title={skill.name}>
            <span className="brand-icon" />
          </span>
        </span>
      ))}
    </div>
  );
};

export default OrbitAvatar;
