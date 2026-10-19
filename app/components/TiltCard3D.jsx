"use client";

import { useRef } from "react";

/**
 * Multi-Layer 3D Perspective Card with real Z-axis elevation,
 * dynamic 3D starlight specular reflection, and smooth spring recovery.
 */
export default function TiltCard3D({
  children,
  className = "",
  maxTilt = 9,
  glareColor = "rgba(255, 255, 255, 0.12)",
}) {
  const cardRef = useRef(null);
  const glareRef = useRef(null);
  const rafRef = useRef(null);

  const handleMouseMove = (e) => {
    const el = cardRef.current;
    if (!el) return;

    if (rafRef.current) cancelAnimationFrame(rafRef.current);

    const clientX = e.clientX;
    const clientY = e.clientY;

    rafRef.current = requestAnimationFrame(() => {
      if (!cardRef.current) return;
      const rect = cardRef.current.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -maxTilt;
      const rotateY = ((x - centerX) / centerX) * maxTilt;

      cardRef.current.style.transition = "transform 110ms ease-out";
      cardRef.current.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(
        2
      )}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(10px) scale3d(1.015, 1.015, 1.015)`;

      if (glareRef.current) {
        const gx = ((x / rect.width) * 100).toFixed(1);
        const gy = ((y / rect.height) * 100).toFixed(1);
        glareRef.current.style.opacity = "1";
        glareRef.current.style.background = `radial-gradient(circle at ${gx}% ${gy}%, ${glareColor}, transparent 60%)`;
      }
    });
  };

  const handleMouseLeave = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    if (cardRef.current) {
      cardRef.current.style.transition =
        "transform 650ms cubic-bezier(0.16, 1, 0.3, 1)";
      cardRef.current.style.transform =
        "perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px) scale3d(1, 1, 1)";
    }
    if (glareRef.current) {
      glareRef.current.style.opacity = "0";
    }
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`group/tilt relative [transform-style:preserve-3d] ${className}`}
      style={{
        transform:
          "perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px) scale3d(1, 1, 1)",
        transition: "transform 650ms cubic-bezier(0.16, 1, 0.3, 1)",
      }}
    >
      {/* Dynamic 3D Starlight Reflection */}
      <div
        ref={glareRef}
        className="pointer-events-none absolute inset-0 rounded-3xl z-20 transition-opacity duration-500 opacity-0"
      />
      {children}
    </div>
  );
}
