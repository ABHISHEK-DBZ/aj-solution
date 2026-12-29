'use client';

import React, { useRef, useState, useCallback } from 'react';
import { soundEngine } from '@/audio/soundEngine';

interface MotionCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  enableTilt?: boolean;
  enableSpotlight?: boolean;
  spotlightColor?: string;
  glowOnHover?: boolean;
}

export default function MotionCard({
  children,
  className = '',
  enableTilt = true,
  enableSpotlight = true,
  spotlightColor = 'rgba(0, 240, 255, 0.16)',
  glowOnHover = true,
  onMouseEnter,
  onMouseLeave,
  onMouseMove,
  ...props
}: MotionCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: -200, y: -200 });
  const [isHovered, setIsHovered] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const card = cardRef.current;
      if (!card) return;

      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      setMousePos({ x, y });

      if (enableTilt) {
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((y - centerY) / centerY) * -4;
        const rotateY = ((x - centerX) / centerX) * 4;
        setTilt({ x: rotateX, y: rotateY });
      }

      onMouseMove?.(e);
    },
    [enableTilt, onMouseMove]
  );

  const handleMouseEnter = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      setIsHovered(true);
      soundEngine.playHoverBlip();
      onMouseEnter?.(e);
    },
    [onMouseEnter]
  );

  const handleMouseLeave = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      setIsHovered(false);
      setTilt({ x: 0, y: 0 });
      setMousePos({ x: -200, y: -200 });
      onMouseLeave?.(e);
    },
    [onMouseLeave]
  );

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: enableTilt
          ? `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`
          : undefined,
        transition: isHovered
          ? 'transform 0.12s ease-out, border-color 0.3s ease, box-shadow 0.3s ease'
          : 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.3s ease, box-shadow 0.3s ease',
      }}
      className={`relative overflow-hidden rounded-2xl glass-panel group ${className}`}
      {...props}
    >
      {/* Dynamic Cursor Spotlight Background */}
      {enableSpotlight && (
        <div
          className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100 z-0"
          style={{
            background: `radial-gradient(400px circle at ${mousePos.x}px ${mousePos.y}px, ${spotlightColor}, transparent 70%)`,
          }}
          aria-hidden="true"
        />
      )}

      {/* Cyber Circuit Grid Pattern (Motion Graphic Texture) */}
      <div
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-15 transition-opacity duration-500 z-0"
        style={{
          backgroundImage: `radial-gradient(rgba(0, 240, 255, 0.5) 1px, transparent 1px), radial-gradient(rgba(0, 240, 255, 0.3) 1px, transparent 1px)`,
          backgroundSize: '24px 24px',
          backgroundPosition: '0 0, 12px 12px',
        }}
        aria-hidden="true"
      />

      {/* Specular Interactive Edge Sheen */}
      {glowOnHover && (
        <div
          className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0"
          style={{
            background: `radial-gradient(280px circle at ${mousePos.x}px ${mousePos.y}px, rgba(255, 255, 255, 0.14), transparent 60%)`,
          }}
          aria-hidden="true"
        />
      )}

      {/* Card Content */}
      <div className="relative z-10 size-full">{children}</div>
    </div>
  );
}
