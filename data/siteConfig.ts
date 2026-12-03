function getSiteUrl() {
  const configuredUrl = process.env.SITE_URL?.trim();
  const deploymentHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  const rawUrl =
    configuredUrl ??
    (deploymentHost
      ? `https://${deploymentHost}`
      : "https://riyannugraha.vercel.app");
  const normalizedUrl = /^https?:\/\//i.test(rawUrl)
    ? rawUrl
    : `https://${rawUrl}`;

  return new URL(normalizedUrl).origin;
}

export const SITE_URL = getSiteUrl();