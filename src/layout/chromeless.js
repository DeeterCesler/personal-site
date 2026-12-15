// Full-bleed pages that render without the site nav and footer.
const CHROMELESS = ['/war'];

// Matches the route itself and anything under it (/war/<slug> result links).
export const isChromeless = (pathname = '') => {
  const path = pathname.replace(/\/+$/, '');
  return CHROMELESS.some((r) => path === r || path.startsWith(`${r}/`));
};
