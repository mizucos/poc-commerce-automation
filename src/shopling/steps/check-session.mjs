import { requireConfigValue } from "../../core/env.mjs";
import { assertLoggedIn } from "../session.mjs";

export async function checkSession(page, config) {
  const targetUrl = requireConfigValue(
    config,
    "sessionCheckUrl",
    "SHOPLING_SESSION_CHECK_URL"
  );

  await page.goto(targetUrl, { waitUntil: "domcontentloaded" });
  await assertLoggedIn(page, config);

  return {
    url: page.url()
  };
}
