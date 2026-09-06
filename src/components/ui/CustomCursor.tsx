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
    // Touch & reduced motion checks - only disable if purely coarse pointer (no mouse)
    const isTouchOnly =
      window.matchMedia('(pointer: coarse)').matches &&
      !window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (isTouchOnly || reducedMotion) {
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

    // High performance RAF loop using refs
    let animId: number;
    const render = () => {
      // Lerp trailing ring
      trailingRef.current.x += (mouseRef.current.x - trailingRef.current.x) * 0.22;
      trailingRef.current.y += (mouseRef.current.y - trailingRef.current.y) * 0.22;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseRef.current.x - 3.5}px, ${mouseRef.current.y - 3.5}px, 0)`;
      }

      if (ringRef.current) {
        const ringOffset = isHovered ? 20 : 14;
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
          isClicking ? 'scale-75 bg-red-500' : isHovered ? 'scale-150 bg-orange-400' : 'bg-orange-500'
        }`}
        style={{ willChange: 'transform' }}
      />

      {/* Trailing Outer Ring */}
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 pointer-events-none z-[9998] rounded-full transition-all duration-200 ${
          isHovered
            ? 'w-10 h-10 bg-orange-500/10 border border-orange-500/50 shadow-[0_0_20px_rgba(249,115,22,0.35)] scale-110'
            : isClicking
            ? 'w-7 h-7 bg-red-500/15 border border-red-500/60 scale-90'
            : 'w-7 h-7 bg-transparent border border-orange-500/30 scale-100'
        }`}
        style={{ willChange: 'transform' }}
      />
    </>
  );
};
