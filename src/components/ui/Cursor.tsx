import { useEffect, useState } from 'react';

export default function Cursor() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia(
      '(hover: hover) and (pointer: fine)'
    );

    setEnabled(finePointer.matches);

    const handlePointerChange = (event: MediaQueryListEvent) => {
      setEnabled(event.matches);
    };

    finePointer.addEventListener('change', handlePointerChange);

    return () => {
      finePointer.removeEventListener('change', handlePointerChange);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const dot = document.querySelector<HTMLElement>('.cursor-dot');
    const ring = document.querySelector<HTMLElement>('.cursor-ring');

    if (!dot || !ring) return;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let animationFrame = 0;

    const moveCursor = (event: MouseEvent) => {
      mouseX = event.clientX;
      mouseY = event.clientY;

      dot.style.left = `${mouseX}px`;
      dot.style.top = `${mouseY}px`;
    };

    const animateRing = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;

      ring.style.left = `${ringX}px`;
      ring.style.top = `${ringY}px`;

      animationFrame = requestAnimationFrame(animateRing);
    };

    const handlePointerDown = () => {
      document.body.classList.add('cursor-clicking');
    };

    const handlePointerUp = () => {
      document.body.classList.remove('cursor-clicking');
    };

    const handleHover = (event: MouseEvent) => {
      const target = event.target;

      if (!(target instanceof Element)) return;

      const interactive = target.closest(
        'a, button, input, textarea, select, [role="button"], .project-card'
      );

      document.body.classList.toggle(
        'cursor-hovering',
        Boolean(interactive)
      );
    };

    const handleMouseLeave = () => {
  document.body.classList.add('cursor-hidden');
};

const handleMouseEnter = () => {
  document.body.classList.remove('cursor-hidden');
};

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mousedown', handlePointerDown);
    window.addEventListener('mouseup', handlePointerUp);
    window.addEventListener('mouseover', handleHover);
    document.documentElement.addEventListener('mouseleave', handleMouseLeave);
    document.documentElement.addEventListener('mouseenter', handleMouseEnter);

    animateRing();

    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mousedown', handlePointerDown);
      window.removeEventListener('mouseup', handlePointerUp);
      window.removeEventListener('mouseover', handleHover);
      document.documentElement.removeEventListener('mouseleave', handleMouseLeave);
      document.documentElement.removeEventListener('mouseenter', handleMouseEnter);
      document.body.classList.remove(
        'cursor-clicking',
        'cursor-hovering',
        'cursor-hidden'
      );
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div className="cursor-ring" aria-hidden="true" />
      <div className="cursor-dot" aria-hidden="true" />
    </>
  );
}