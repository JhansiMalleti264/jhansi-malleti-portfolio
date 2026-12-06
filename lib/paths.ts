export const BASE_PATH = "/jhansi-malleti-portfolio";

export function assetPath(path: string): string {
  return `${BASE_PATH}${path.startsWith("/") ? path : `/${path}`}`;
}
