import { readConfig, requireConfigValue } from "../../src/core/env.mjs";
import { launchBrowser, createContext } from "../../src/shopling/browser.mjs";
import { checkSession } from "../../src/shopling/steps/check-session.mjs";

const config = readConfig();
requireConfigValue(config, "sessionCheckUrl", "SHOPLING_SESSION_CHECK_URL");

const browser = await launchBrowser(config);
const context = await createContext(browser, config, { useStorageState: true });
const page = await context.newPage();

try {
  const result = await checkSession(page, config);
  console.log("Shopling session is valid.");
  console.log(`Current URL: ${result.url}`);
} finally {
  await browser.close();
}
