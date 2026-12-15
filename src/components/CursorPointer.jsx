import { useEffect, useRef } from 'react';

const CursorPointer = () => {
  const pointerRef = useRef(null);

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (!finePointer.matches || !pointerRef.current) return undefined;

    const pointer = pointerRef.current;
    document.body.classList.add('has-custom-cursor');

    const move = (event) => {
      if (event.pointerType === 'touch') return;
      pointer.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
      pointer.classList.add('is-visible');
      const interactive = event.target instanceof Element && event.target.closest('a, button, [role="button"]');
      pointer.classList.toggle('is-interactive', Boolean(interactive));
    };
    const leave = () => pointer.classList.remove('is-visible');
    const enter = () => pointer.classList.add('is-visible');
    const press = () => pointer.classList.add('is-pressed');
    const release = () => pointer.classList.remove('is-pressed');

    window.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerleave', leave);
    document.addEventListener('pointerenter', enter);
    window.addEventListener('pointerdown', press);
    window.addEventListener('pointerup', release);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('pointermove', move);
      document.removeEventListener('pointerleave', leave);
      document.removeEventListener('pointerenter', enter);
      window.removeEventListener('pointerdown', press);
      window.removeEventListener('pointerup', release);
    };
  }, []);

  return (
    <div ref={pointerRef} className="custom-cursor" aria-hidden="true">
      <svg className="custom-cursor-arrow" viewBox="0 0 24 24">
        <path d="M4 2.8 20.2 14l-7.4 1.25-3.4 6.9L4 2.8Z" />
      </svg>
      <span className="custom-cursor-badge">Shehan Dissanayake</span>
    </div>
  );
};

export default CursorPointer;
