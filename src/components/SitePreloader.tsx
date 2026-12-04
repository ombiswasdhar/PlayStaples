import React, { useEffect, useLayoutEffect, useState } from 'react';
import { brandLogoHighRes } from '../assets';

/**
 * Full-screen loading curtain that locks page scroll and reveals the storefront
 * cleanly once fonts, window load, and eager images have finished loading.
 */
export const SitePreloader: React.FC = () => {
  const [progress, setProgress] = useState(8);
  const [isExiting, setIsExiting] = useState(false);
  const [isDone, setIsDone] = useState(false);

  // Remove the pre-React HTML boot placeholder once React owns the viewport
  useLayoutEffect(() => {
    const bootEl = document.getElementById('boot-preloader');
    if (bootEl) {
      bootEl.remove();
    }
  }, []);

  // Lock vertical scroll cleanly while the curtain is covering the site
  useLayoutEffect(() => {
    if (isDone) return;
    document.documentElement.style.overflowY = 'hidden';
    document.body.style.overflowY = 'hidden';
    return () => {
      document.documentElement.style.overflowY = '';
      document.body.style.overflowY = '';
    };
  }, [isDone]);

  useEffect(() => {
    let cancelled = false;
    let settledCount = 0;
    let totalCount = 1;
    let finishTriggered = false;
    const cleanups: Array<() => void> = [];

    const triggerComplete = () => {
      if (cancelled || finishTriggered) return;
      finishTriggered = true;
      setProgress(100);

      const prefersReduced = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches;
      const holdMs = prefersReduced ? 40 : 200;
      const exitMs = prefersReduced ? 80 : 380;

      const t1 = window.setTimeout(() => {
        if (cancelled) return;
        setIsExiting(true);
        const t2 = window.setTimeout(() => {
          if (!cancelled) setIsDone(true);
        }, exitMs);
        cleanups.push(() => window.clearTimeout(t2));
      }, holdMs);
      cleanups.push(() => window.clearTimeout(t1));
    };

    const advanceProgress = () => {
      if (cancelled) return;
      settledCount += 1;
      const next = Math.min(99, Math.max(12, Math.round((settledCount / totalCount) * 100)));
      setProgress((prev) => Math.max(prev, next));
      if (settledCount >= totalCount) {
        triggerComplete();
      }
    };

    const waitForWindowLoad = new Promise<void>((resolve) => {
      if (document.readyState === 'complete') {
        resolve();
      } else {
        const onLoad = () => resolve();
        window.addEventListener('load', onLoad, { once: true });
        cleanups.push(() => window.removeEventListener('load', onLoad));
      }
    });

    const waitForFonts =
      'fonts' in document && document.fonts?.ready
        ? document.fonts.ready.catch(() => undefined)
        : Promise.resolve();

    // Defer image inspection by two animation frames so initial route components are mounted
    let raf1 = 0;
    let raf2 = 0;
    raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(() => {
        if (cancelled) return;

        const eagerImages = Array.from(document.querySelectorAll('img')).filter(
          (img) => img.loading !== 'lazy' && img.getAttribute('src'),
        );

        totalCount = 2 + eagerImages.length;

        waitForWindowLoad.then(advanceProgress);
        waitForFonts.then(advanceProgress);

        for (const img of eagerImages) {
          if (img.complete) {
            if (typeof img.decode === 'function') {
              img.decode().catch(() => undefined).finally(advanceProgress);
            } else {
              advanceProgress();
            }
          } else {
            const onDone = () => {
              img.removeEventListener('load', onDone);
              img.removeEventListener('error', onDone);
              if (typeof img.decode === 'function') {
                img.decode().catch(() => undefined).finally(advanceProgress);
              } else {
                advanceProgress();
              }
            };
            img.addEventListener('load', onDone, { once: true });
            img.addEventListener('error', onDone, { once: true });
            cleanups.push(() => {
              img.removeEventListener('load', onDone);
              img.removeEventListener('error', onDone);
            });
          }
        }
      });
    });

    // Failsafe timeout so a stalled third-party request never locks out visitors
    const failsafeTimer = window.setTimeout(triggerComplete, 12000);

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(raf1);
      window.cancelAnimationFrame(raf2);
      window.clearTimeout(failsafeTimer);
      for (const fn of cleanups) fn();
    };
  }, []);

  if (isDone) return null;

  return (
    <div
      id="site-preloader"
      role="status"
      aria-live="polite"
      aria-busy={!isExiting}
      aria-label={`Loading page ${progress}%`}
      className={`fixed inset-0 z-[9999] bg-white text-black flex flex-col items-center justify-center px-6 transition-all duration-[380ms] ease-out ${
        isExiting
          ? 'opacity-0 -translate-y-3 pointer-events-none'
          : 'opacity-100 translate-y-0 pointer-events-auto'
      }`}
    >
      <div className="flex flex-col items-center">
        <img
          src={brandLogoHighRes}
          alt="Play Staples"
          className="h-11 sm:h-14 w-auto object-contain mb-7 select-none"
        />

        <div className="w-[220px] sm:w-[270px] h-[8px] border border-black bg-white overflow-hidden">
          <div
            className="h-full bg-[#ff5159] transition-[width] duration-200 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="w-[220px] sm:w-[270px] flex items-center justify-between pt-2.5">
          <span className="font-barlow font-bold text-xs tracking-[2.2px] uppercase text-black/75">
            Loading
          </span>
          <span className="font-rajdhani font-bold text-sm tabular-nums text-black">
            {progress}%
          </span>
        </div>
      </div>
    </div>
  );
};
