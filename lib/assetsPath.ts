const basePath = process.env.NODE_ENV === "production"
  ? ""
  : "";

export function assetPath(path: string) {
  return `${basePath}${path.startsWith("/") ? path : `/${path}`}`;
}
