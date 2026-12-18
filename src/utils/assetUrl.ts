/**
 * Resolves static asset URLs against Vite's configured `BASE_URL` so images work
 * identically at root (`/`), AI Studio preview hosts, and GitHub Pages subpaths
 * (e.g. `https://<org>.github.io/<repo>/` or relative `./` builds).
 */
export function resolveAssetUrl(
  assetPath: string,
  baseUrl?: string,
): string {
  const runtimeBase =
    baseUrl ??
    ((import.meta as unknown as { env?: { BASE_URL?: string } }).env?.BASE_URL || '/');
  const cleanPath = assetPath.replace(/^\/+/, '');
  const cleanBase = runtimeBase.endsWith('/') ? runtimeBase : `${runtimeBase}/`;
  return `${cleanBase}${cleanPath}`;
}
