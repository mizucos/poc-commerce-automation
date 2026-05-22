import { readConfig, requireConfigValue } from "../../src/core/env.mjs";
import {
  createContext,
  ensureStorageStateDirectory,
  launchBrowser
} from "../../src/shopling/browser.mjs";

const config = readConfig();
const loginUrl = requireConfigValue(config, "loginUrl", "SHOPLING_LOGIN_URL");
const storageStatePath = ensureStorageStateDirectory(config);

const browser = await launchBrowser(config);
const context = await createContext(browser, config);
const page = await context.newPage();

console.log("Opening Shopling login page...");
await page.goto(loginUrl, { waitUntil: "domcontentloaded" });

console.log("");
console.log("Complete ID/PW/CAPTCHA login in the opened browser.");
console.log("After login, keep the browser open and return here.");
console.log(`Waiting up to ${Math.round(config.loginTimeoutMs / 1000)} seconds...`);

await page.waitForFunction(
  (url) => !window.location.href.replace(/\/+$/, "").startsWith(url.replace(/\/+$/, "")),
  loginUrl,
  { timeout: config.loginTimeoutMs }
);

await page.waitForLoadState("domcontentloaded").catch(() => {});
await context.storageState({ path: storageStatePath });

console.log(`Saved Shopling storage state: ${storageStatePath}`);
await browser.close();
