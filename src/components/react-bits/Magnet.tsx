'use client';

import { useEffect, useRef, type HTMLAttributes, type ReactNode } from 'react';

export type MagnetAxis = 'both' | 'x' | 'y';

export interface MagnetSpring {
  stiffness?: number;
  damping?: number;
  mass?: number;
}

export interface MagnetProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  padding?: number;
  disabled?: boolean;
  magnetStrength?: number;
  maxOffset?: number;
  exclusive?: boolean;
  axis?: MagnetAxis;
  tilt?: number;
  scale?: number;
  spring?: MagnetSpring;
  onActiveChange?: (active: boolean) => void;
  wrapperClassName?: string;
  innerClassName?: string;
}

const Magnet = ({
  children,
  padding = 100,
  disabled = false,
  magnetStrength = 2,
  maxOffset,
  exclusive = true,
  axis = 'both',
  tilt = 0,
  scale = 1,
  spring,
  onActiveChange,
  wrapperClassName = '',
  innerClassName = '',
  style,
  ...props
}: MagnetProps) => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const settingsRef = useRef({ padding, disabled, strength: magnetStrength, maxOffset, exclusive, axis, tilt, scale, spring, onActiveChange });

  useEffect(() => {
    settingsRef.current = { padding, disabled, strength: magnetStrength, maxOffset, exclusive, axis, tilt, scale, spring, onActiveChange };
  });

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const inner = innerRef.current;
    if (!wrapper || !inner) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const stiffness = spring?.stiffness ?? 170;
    const damping = spring?.damping ?? 16;
    const mass = spring?.mass ?? 1;
    const current = { x: 0, y: 0, tiltX: 0, tiltY: 0, scale: 1 };
    const velocity = { x: 0, y: 0, tiltX: 0, tiltY: 0, scale: 0 };
    let raf = 0;
    let last = 0;
    let active = false;

    const frame = (now: number) => {
      raf = 0;
      const rect = wrapper.getBoundingClientRect();
      const pointer = frame as typeof frame & { x?: number; y?: number };
      const target = { x: 0, y: 0, tiltX: 0, tiltY: 0, scale: 1 };
      const settings = settingsRef.current;

      if (pointer.x !== undefined && pointer.y !== undefined && !settings.disabled) {
        const dx = pointer.x - (rect.left + rect.width / 2);
        const dy = pointer.y - (rect.top + rect.height / 2);
        const outside = Math.hypot(Math.max(0, Math.abs(dx) - rect.width / 2), Math.max(0, Math.abs(dy) - rect.height / 2));
        if (outside <= settings.padding) {
          const pull = 1 - Math.min(1, outside / Math.max(1, settings.padding));
          let x = settings.axis === 'y' ? 0 : (dx / Math.max(0.1, settings.strength)) * pull;
          let y = settings.axis === 'x' ? 0 : (dy / Math.max(0.1, settings.strength)) * pull;
          if (settings.maxOffset !== undefined) {
            const length = Math.hypot(x, y);
            if (length > settings.maxOffset) {
              x *= settings.maxOffset / length;
              y *= settings.maxOffset / length;
            }
          }
          target.x = x;
          target.y = y;
          target.tiltX = -(dy / Math.max(rect.height / 2, 1)) * settings.tilt * pull;
          target.tiltY = (dx / Math.max(rect.width / 2, 1)) * settings.tilt * pull;
          target.scale = 1 + (settings.scale - 1) * pull;
        }
      }

      const dt = last ? Math.min((now - last) / 1000, 1 / 30) : 1 / 60;
      last = now;
      let resting = true;

      (Object.keys(current) as (keyof typeof current)[]).forEach((key) => {
        const force = stiffness * (target[key] - current[key]) - damping * velocity[key];
        velocity[key] += (force / mass) * dt;
        current[key] += velocity[key] * dt;
        const epsilon = key === 'scale' ? 0.001 : 0.05;
        if (Math.abs(target[key] - current[key]) > epsilon || Math.abs(velocity[key]) > epsilon) resting = false;
      });

      const engaged = target.x !== 0 || target.y !== 0 || target.scale !== 1;
      if (engaged !== active) {
        active = engaged;
        if (engaged) wrapper.setAttribute('data-magnet-active', '');
        else wrapper.removeAttribute('data-magnet-active');
        settings.onActiveChange?.(engaged);
      }

      inner.style.transform = `translate3d(${current.x.toFixed(2)}px, ${current.y.toFixed(2)}px, 0) perspective(800px) rotateX(${current.tiltX.toFixed(2)}deg) rotateY(${current.tiltY.toFixed(2)}deg) scale(${current.scale.toFixed(4)})`;

      if (!resting) raf = requestAnimationFrame(frame);
      else last = 0;
    };

    const pointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      (frame as typeof frame & { x: number; y: number }).x = event.clientX;
      (frame as typeof frame & { x: number; y: number }).y = event.clientY;
      if (!raf) raf = requestAnimationFrame(frame);
    };

    const pointerLeave = () => {
      const pointer = frame as typeof frame & { x?: number; y?: number };
      pointer.x = undefined;
      pointer.y = undefined;
      if (!raf) raf = requestAnimationFrame(frame);
    };

    window.addEventListener('pointermove', pointerMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', pointerLeave);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', pointerMove);
      document.documentElement.removeEventListener('pointerleave', pointerLeave);
    };
  }, [spring?.damping, spring?.mass, spring?.stiffness]);

  return (
    <div ref={wrapperRef} className={wrapperClassName} style={{ position: 'relative', display: 'inline-block', ...style }} {...props}>
      <div ref={innerRef} className={innerClassName} style={{ willChange: 'transform' }}>{children}</div>
    </div>
  );
};

export default Magnet;
