/** True only while `pnpm build:pages` is producing the GitHub Pages export. */
export function isPagesExport(): boolean {
  return process.env.PAGES_EXPORT === "1";
}
