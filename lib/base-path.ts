const PRODUCTION_BASE_PATH = "/Portfolio";

export function withBasePath(path: string) {
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  if (process.env.NODE_ENV === "production") return `${PRODUCTION_BASE_PATH}${path}`;
  return path;
}
