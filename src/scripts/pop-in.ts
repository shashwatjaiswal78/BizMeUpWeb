/**
 * Pop-art entrance used on the About page (story panels, team cards). The homepage Founders section has its own
 * copy of the same pattern.
 *
 * Sets `data-armed` (CSS then hides the `.pop` pieces), adds `is-in` once the section's top is a quarter of the way
 * up the screen (CSS plays the pop), and toggles `is-visible` so idle floats pause off screen.
 * No-JS and reduced motion: never armed, so everything shows, still.
 */
export function armPopIn(selector: string) {
  document.querySelectorAll<HTMLElement>(selector).forEach((section) => {
    if (section.dataset.popReady) return;
    section.dataset.popReady = 'true';
    if (!('IntersectionObserver' in window)) {
      section.classList.add('is-in', 'is-visible');
      return;
    }
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) section.dataset.armed = '';
    const popper = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          section.classList.add('is-in');
          popper.disconnect();
        }
      },
      { rootMargin: '0px 0px -25% 0px' },
    );
    popper.observe(section);
    new IntersectionObserver(([entry]) => section.classList.toggle('is-visible', entry.isIntersecting)).observe(section);
  });
}
