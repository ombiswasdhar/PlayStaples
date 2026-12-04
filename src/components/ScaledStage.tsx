import React, { useEffect, useRef, useState } from 'react';

interface ScaledStageProps {
  designWidth?: number;
  designHeight: number;
  children: React.ReactNode;
  className?: string;
  allowVerticalOverflow?: boolean;
}

/**
 * Scales an art-directed fixed-coordinate Figma section proportionally
 * so it fills 100% of the container width with zero horizontal overflow
 * and an exact matching outer layout height.
 */
export const ScaledStage: React.FC<ScaledStageProps> = ({
  designWidth = 1920,
  designHeight,
  children,
  className = '',
  allowVerticalOverflow = false,
}) => {
  const outerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState<number>(() =>
    typeof window !== 'undefined' ? window.innerWidth / designWidth : 1,
  );

  useEffect(() => {
    const el = outerRef.current;
    if (!el) return;

    const update = () => {
      const w = el.clientWidth;
      if (w > 0) {
        setScale(w / designWidth);
      }
    };

    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [designWidth]);

  return (
    <div
      ref={outerRef}
      className={`relative w-full ${
        allowVerticalOverflow ? 'overflow-x-clip overflow-y-visible' : 'overflow-hidden'
      } ${className}`}
      style={{ height: `${designHeight * scale}px` }}
    >
      <div
        style={{
          width: `${designWidth}px`,
          height: `${designHeight}px`,
          transform: `scale(${scale})`,
          transformOrigin: 'top left',
        }}
      >
        {children}
      </div>
    </div>
  );
};
