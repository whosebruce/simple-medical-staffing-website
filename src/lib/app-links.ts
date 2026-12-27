// Where Sign In, Apply Now and Request Staff go. The web app at app.simplemedicalstaffing.com can't be reached
// (found 2026-12-26: its address no longer resolves), so all three stay on this site, on pages that give the
// phone and email. No page may link to the app while it is down: scripts/verify-site.mjs refuses any outside link
// besides the two social profiles. scripts/copy-requirements.mjs and scripts/verify-browser.cjs mirror this list.
//
// When the app is back, revert the commit that added this note, rebuild docs/ and check that all three app
// addresses open before publishing.
export const APP_LINKS = {
  signIn: "/app/",
  apply: "/apply/",
  requestStaff: "/request-staff/",
} as const;
