// src/components/ui/Cursor.tsx

import { useEffect, useRef } from 'react';

export default function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let mouseX = 0;
    let mouseY = 0;

    let ringX = 0;
    let ringY = 0;

    let scale = 1;

    let animId: number;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      // Small center dot
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX - 4}px, ${mouseY - 4}px, 0)`;
      }
    };

    const animate = () => {
      ringX += (mouseX - ringX) * 0.15;
      ringY += (mouseY - ringY) * 0.15;

      if (ringRef.current) {
        ringRef.current.style.transform = `
          translate3d(${ringX - 18}px, ${ringY - 18}px, 0)
          scale(${scale})
        `;
      }

      animId = requestAnimationFrame(animate);
    };

    const onEnterLink = () => {
      scale = 1.8;

      if (dotRef.current) {
        dotRef.current.style.opacity = '0';
      }
    };

    const onLeaveLink = () => {
      scale = 1;

      if (dotRef.current) {
        dotRef.current.style.opacity = '1';
      }
    };

    window.addEventListener('mousemove', onMove);

    document.querySelectorAll('a, button, [role="button"]').forEach((el) => {
      el.addEventListener('mouseenter', onEnterLink);
      el.addEventListener('mouseleave', onLeaveLink);
    });

    animId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', onMove);

      document.querySelectorAll('a, button, [role="button"]').forEach((el) => {
        el.removeEventListener('mouseenter', onEnterLink);
        el.removeEventListener('mouseleave', onLeaveLink);
      });

      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className="cursor-dot" />
      <div ref={ringRef} className="cursor-ring" />
    </>
  );
}