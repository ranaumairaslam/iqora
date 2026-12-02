export const SITE_ORIGIN = 'https://iqoracleaningservices.com';

const normalizeCanonicalPath = (path = '/') => {
  let normalized = String(path || '/').trim();

  if (!normalized.startsWith('/')) {
    normalized = `/${normalized}`;
  }

  if (normalized !== '/' && normalized.endsWith('/')) {
    normalized = normalized.slice(0, -1);
  }

  return normalized || '/';
};

export const getCanonicalUrl = (path = '/') =>
  `${SITE_ORIGIN}${normalizeCanonicalPath(path)}`;

export const setCanonicalUrl = (path) => {
  if (typeof document === 'undefined') return;

  let linkCanonical = document.querySelector('link[rel="canonical"]');

  if (!path || String(path).startsWith('/admin')) {
    if (linkCanonical) {
      linkCanonical.remove();
    }
    return;
  }

  if (!linkCanonical) {
    linkCanonical = document.createElement('link');
    linkCanonical.rel = 'canonical';
    document.head.appendChild(linkCanonical);
  }

  linkCanonical.href = getCanonicalUrl(path);
};
