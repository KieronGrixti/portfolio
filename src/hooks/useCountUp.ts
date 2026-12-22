import { useEffect, useState } from 'react';

const prefersReducedMotion = () =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/*
 * Counts from 0 up to `target` (ease-out) once `start` becomes true.
 * With reduced motion it simply returns the target straight away.
 */
const useCountUp = (target: number, start: boolean, durationMs = 1200): number => {
    const [current, setCurrent] = useState(0);
    const reduceMotion = prefersReducedMotion();

    useEffect(() => {
        if (!start || reduceMotion) return;

        let frame = 0;
        const startTime = performance.now();

        const tick = (now: number) => {
            const progress = Math.min((now - startTime) / durationMs, 1);
            const eased = 1 - Math.pow(1 - progress, 3); // fast at first, slows at the end
            setCurrent(Math.round(eased * target));
            if (progress < 1) frame = requestAnimationFrame(tick);
        };

        frame = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(frame);
    }, [start, target, durationMs, reduceMotion]);

    return reduceMotion ? target : current;
};

export default useCountUp;