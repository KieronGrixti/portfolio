/*
 * Responsive project screenshots (Task 7 loading optimisation).
 * Each screenshot exists in three WebP sizes in public/images:
 *   name-480.webp, name-960.webp and name.webp (1600px wide).
 * getSrcSet builds the srcset so the browser downloads only the size it needs.
 */
const RESPONSIVE_WIDTHS = [480, 960] as const;
const FULL_WIDTH = 1600;

export const getSrcSet = (src: string): string | undefined => {
    // Only our own WebP screenshots have size variants (e.g. not Storybook's demo image)
    if (!src.endsWith('.webp')) return undefined;

    const variants = RESPONSIVE_WIDTHS.map(
        (width) => `${src.replace(/\.webp$/, `-${width}.webp`)} ${width}w`,
    );
    return [...variants, `${src} ${FULL_WIDTH}w`].join(', ');
};

// How wide the image is shown, matching the grid: 1 column on phones, 2 on tablets, 3 on desktop
export const CARD_IMAGE_SIZES = '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px';

// The detail page shows the screenshot across the page container (max 75rem = 1200px)
export const DETAIL_IMAGE_SIZES = '(max-width: 1200px) 100vw, 1200px';
