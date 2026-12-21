/**
 * Hero photos per page URL. Files live in public/img/pages/. Every entry must describe what the
 * image actually shows; generated or illustrative images say so in the caption.
 */
export type PageImage = { src: string; alt: string; caption: string; width: number; height: number };

export const PAGE_IMAGES: Record<string, PageImage> = {};
