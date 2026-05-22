import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright";
import { resolveFromRoot } from "../core/env.mjs";

export async function launchBrowser(config) {
  return chromium.launch({
    headless: config.headless,
    slowMo: config.slowMoMs
  });
}

export async function createContext(browser, config, options = {}) {
  const contextOptions = {
    acceptDownloads: true
  };

  const storageStatePath = resolveFromRoot(config.storageStatePath);
  if (options.useStorageState && fs.existsSync(storageStatePath)) {
    contextOptions.storageState = storageStatePath;
  }

  return browser.newContext(contextOptions);
}

export function ensureStorageStateDirectory(config) {
  const storageStatePath = resolveFromRoot(config.storageStatePath);
  fs.mkdirSync(path.dirname(storageStatePath), { recursive: true });
  return storageStatePath;
}

export async function captureFailure(page, context, stepName) {
  const screenshotPath = path.join(context.screenshotsDir, `${stepName}.png`);
  await page.screenshot({ path: screenshotPath, fullPage: true });
  return screenshotPath;
}
