/* SVS RenoZ website: settings that change per place the site is hosted.
 * apiBase: the SVS admin server that serves the public, read-only content
 *   (GET {apiBase}/api/public/website/content: Our team, Completed projects, Reviews).
 *   Empty ("") or unreachable: Our team and Completed projects stay hidden and the
 *   reviews come from the copy built into index.html.
 *   staging    : "https://svs-renoz-admin-server-staging-253020828933.asia-southeast1.run.app"   (now, for the owner's review on GitHub Pages)
 *   production : "https://svs-renoz-admin-server-253020828933.asia-southeast1.run.app"           (at go-live)
 *   local SVS-119 bundle: "http://localhost:6431"
 * The admin server must list this website's address in WEBSITE_ORIGINS. */
window.SVS_SITE_CONFIG = {
  apiBase: "https://svs-renoz-admin-server-staging-253020828933.asia-southeast1.run.app"
};
