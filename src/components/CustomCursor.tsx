import { useEffect, useState } from 'react';

export function CustomCursor() {
  const [pos, setPos] = useState<{ x: number; y: number; visible: boolean }>({
    x: -100,
    y: -100,
    visible: false,
  });
  const [cursorText, setCursorText] = useState<string>('');

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px) and (pointer: fine)');
    if (!mq.matches) return;

    const handleMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY, visible: true });
      const target = (e.target as HTMLElement | null)?.closest('[data-cursor]');
      const label = target?.getAttribute('data-cursor') || '';
      setCursorText(label);
    };

    const handleLeave = () => {
      setPos((prev) => ({ ...prev, visible: false }));
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, []);

  const isExpanded = Boolean(cursorText);

  return (
    <div
      aria-hidden="true"
      style={{
        transform: `translate3d(${pos.x}px, ${pos.y}px, 0)`,
        opacity: pos.visible ? 1 : 0,
      }}
      className={`pointer-events-none fixed top-0 left-0 z-50 hidden lg:flex items-center justify-center rounded-full border border-light-on-primary/80 transition-[width,height,margin,opacity,background-color] duration-150 ease-out ${
        isExpanded
          ? 'w-[60px] h-[60px] -ml-[30px] -mt-[30px] bg-light-primary-container/90 text-light-on-primary'
          : 'w-8 h-8 -ml-4 -mt-4 bg-light-primary-container/25'
      }`}
    >
      {isExpanded && (
        <span className="font-label text-[11px] uppercase tracking-wider text-light-on-primary">
          {cursorText}
        </span>
      )}
    </div>
  );
}
