import { useEffect } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

/*
 * Smooth "momentum" scrolling for mouse wheel / trackpad using Lenis (~4 KB).
 *
 * Accessibility and UX safeguards:
 * - Not started at all when the user prefers reduced motion (OS setting)
 * - Keyboard scrolling (arrows, Space, Page Down) stays native
 * - Touch devices keep native scrolling (Lenis' default)
 * - anchors: true makes in-page links like #main glide instead of jumping
 * - Elements with data-lenis-prevent (e.g. the phone menu) scroll natively
 *
 * Trade-off (noted for the Task 4 write-up): adds a small library and one
 * requestAnimationFrame loop; React rendering is not affected.
 */
const useSmoothScroll = (): void => {
    useEffect(() => {
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (prefersReducedMotion) return;

        const lenis = new Lenis({
            autoRaf: true, // Lenis runs its own animation loop
            anchors: true, // smooth-scroll to #id links
            lerp: 0.7, // smoothness: lower = floatier, higher = snappier
        });

        // Clean up when the app unmounts (and on StrictMode's double-run in dev)
        return () => lenis.destroy();
    }, []);
};

export default useSmoothScroll;
