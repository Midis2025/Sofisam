/**
 * The opening curtain has been retired: nothing is drawn over the page and
 * scrolling is never held. The component stays as a no-op so the layout's
 * slot and the head script keep a single, documented home.
 */
export function Preloader() {
  return null;
}

/**
 * Runs before first paint. Kept as a string so it can be inlined into the
 * document head without a hydration boundary.
 *
 * The curtain is no longer rendered, so the page is never marked as waiting
 * for it: a `pending` mark held the page's scroll locked and its heroes back
 * for up to four seconds on every first visit, behind a curtain that was not
 * there.
 */
export const preloadInitScript = `document.documentElement.dataset.preload='done';`;
