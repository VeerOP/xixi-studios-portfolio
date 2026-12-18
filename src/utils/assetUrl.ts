/**
 * Prefix public asset paths and srcSet entries with Vite's BASE_URL so the app
 * works identically at root (`/`) and on GitHub Pages subpaths (`/repo-name/`).
 */
export function assetUrl(path: string): string {
  const base = import.meta.env.BASE_URL || '/';
  const cleanBase = base.endsWith('/') ? base : `${base}/`;
  const cleanPath = path.startsWith('/') ? path.slice(1) : path;
  return `${cleanBase}${cleanPath}`;
}

export function assetSrcSet(srcSet: string): string {
  return srcSet
    .split(',')
    .map((part) => {
      const trimmed = part.trim();
      const [url, descriptor] = trimmed.split(/\s+/);
      return descriptor ? `${assetUrl(url)} ${descriptor}` : assetUrl(url);
    })
    .join(', ');
}
