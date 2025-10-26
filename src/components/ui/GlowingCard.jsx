// src/components/ui/GlowingCard.jsx
import React, { useRef, useEffect } from 'react';
import { useMousePosition } from '../../hooks/useMousePosition';

const GlowingCard = ({ children, className }) => {
  const ref = useRef(null);
  const { x, y } = useMousePosition();

  useEffect(() => {
    if (ref.current) {
      const { left, top } = ref.current.getBoundingClientRect();
      const mouseX = x - left;
      const mouseY = y - top;
      ref.current.style.setProperty('--mouse-x', `${mouseX}px`);
      ref.current.style.setProperty('--mouse-y', `${mouseY}px`);
    }
  }, [x, y]);

  return (
    <div
      ref={ref}
      className={`relative p-8 rounded-lg shadow-lg ring-1 ring-border-light bg-surface group transition-all duration-300 hover:shadow-2xl hover:shadow-accent-blue/20 ${className}`}
    >
      {/* This is the glow effect div */}
      <div
        className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: `radial-gradient(400px circle at var(--mouse-x) var(--mouse-y), theme(colors.glow-start), transparent)`,
        }}
      />
      <div className="relative">
        {children}
      </div>
    </div>
  );
};

export default GlowingCard;