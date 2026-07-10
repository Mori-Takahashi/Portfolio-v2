/** GSAP does not respect the CSS prefers-reduced-motion override, so
 *  entrance animations must check this flag themselves. */
export function prefersReducedMotion(): boolean {
  return typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
}
