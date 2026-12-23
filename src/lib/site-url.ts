export function siteUrl(site: URL | undefined): string {
  if (!site) throw new Error('The `site` option is missing in astro.config.mjs');
  return new URL(import.meta.env.BASE_URL, site).href;
}
