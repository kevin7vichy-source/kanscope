/** Prefix for files in `public/`. Empty in local dev; `/kanscope` on GitHub Pages. */
export const publicBasePath = (process.env.NEXT_PUBLIC_BASE_PATH || "").replace(/\/$/, "");

export function publicAsset(path: string): string {
  if (!path) return path;
  if (/^(?:https?:|data:|blob:)/i.test(path)) return path;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  if (
    publicBasePath &&
    (normalized === publicBasePath || normalized.startsWith(`${publicBasePath}/`))
  ) {
    return normalized;
  }
  return `${publicBasePath}${normalized}`;
}
