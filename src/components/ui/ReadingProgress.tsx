import { useEffect, useState } from 'react';

export interface ReadingProgressProps {
  label?: string;
  className?: string;
}

export function ReadingProgress({
  label = 'Reading progress',
  className = '',
}: ReadingProgressProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const doc = document.documentElement;
      const scrollTop = window.scrollY;
      const maxScroll = doc.scrollHeight - doc.clientHeight;
      if (maxScroll <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(100, Math.max(0, (scrollTop / maxScroll) * 100)));
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(progress)}
      className={`no-print fixed left-0 right-0 top-0 z-50 h-[3px] bg-paper-tint/40 pointer-events-none ${className}`}
    >
      <div
        className="h-full bg-deep-sage transition-[width] duration-75"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}
