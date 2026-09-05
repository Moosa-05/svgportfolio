import React, { useEffect, useRef, useState } from 'react';

export const CustomCursor: React.FC = () => {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);

  const mouseRef = useRef({ x: -100, y: -100 });
  const trailingRef = useRef({ x: -100, y: -100 });

  const [isHovered, setIsHovered] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(true);

  useEffect(() => {
    // Touch / mobile detection
    const isTouch =
      'ontouchstart' in window ||
      navigator.maxTouchPoints > 0 ||
      window.matchMedia('(pointer: coarse)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (isTouch || reducedMotion) {
      setIsTouchDevice(true);
      return;
    }

    setIsTouchDevice(false);
    document.documentElement.classList.add('has-custom-cursor');

    const onMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
    };

    const onMouseDown = () => setIsClicking(true);
    const onMouseUp = () => setIsClicking(false);

    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.closest('a') ||
        target.closest('button') ||
        target.closest('[role="button"]') ||
        target.classList.contains('cursor-pointer') ||
        target.getAttribute('data-cursor-hover') === 'true'
      ) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    window.addEventListener('mouseover', onMouseOver);

    // High performance RAF loop using refs (0 React re-renders on mousemove)
    let animId: number;
    const render = () => {
      // Lerp trailing position
      trailingRef.current.x += (mouseRef.current.x - trailingRef.current.x) * 0.2;
      trailingRef.current.y += (mouseRef.current.y - trailingRef.current.y) * 0.2;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseRef.current.x - 4}px, ${mouseRef.current.y - 4}px, 0)`;
      }

      if (ringRef.current) {
        const ringOffset = isHovered ? 24 : 16;
        ringRef.current.style.transform = `translate3d(${trailingRef.current.x - ringOffset}px, ${trailingRef.current.y - ringOffset}px, 0)`;
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      document.documentElement.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      window.removeEventListener('mouseover', onMouseOver);
      cancelAnimationFrame(animId);
    };
  }, [isHovered]);

  if (isTouchDevice) return null;

  return (
    <>
      {/* Central Cursor Dot */}
      <div
        ref={dotRef}
        className={`fixed top-0 left-0 w-2 h-2 rounded-full pointer-events-none z-[9999] transition-transform duration-100 ${
          isClicking ? 'scale-50 bg-cyan-300' : isHovered ? 'scale-150 bg-cyan-300' : 'bg-cyan-400'
        }`}
        style={{ willChange: 'transform' }}
      />

      {/* Trailing Outer Ring */}
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 pointer-events-none z-[9998] rounded-full border transition-all duration-200 ${
          isHovered
            ? 'w-12 h-12 bg-cyan-500/15 border-cyan-300 shadow-[0_0_20px_rgba(6,182,212,0.4)] scale-110'
            : isClicking
            ? 'w-8 h-8 bg-cyan-500/10 border-cyan-400 scale-90'
            : 'w-8 h-8 bg-transparent border-cyan-400/40 scale-100'
        }`}
        style={{ willChange: 'transform' }}
      />
    </>
  );
};
