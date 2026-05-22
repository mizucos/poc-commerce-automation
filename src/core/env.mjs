import fs from "node:fs";
import path from "node:path";

export function loadDotEnv(filePath = ".env") {
  if (!fs.existsSync(filePath)) {
    return;
  }

  const body = fs.readFileSync(filePath, "utf8");
  for (const line of body.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) {
      continue;
    }

    const separatorIndex = trimmed.indexOf("=");
    if (separatorIndex === -1) {
      continue;
    }

    const key = trimmed.slice(0, separatorIndex).trim();
    const rawValue = trimmed.slice(separatorIndex + 1).trim();
    const value = rawValue.replace(/^["']|["']$/g, "");
    if (!process.env[key]) {
      process.env[key] = value;
    }
  }
}

export function readConfig() {
  loadDotEnv();

  return {
    loginUrl: process.env.SHOPLING_LOGIN_URL ?? "",
    sessionCheckUrl: process.env.SHOPLING_SESSION_CHECK_URL ?? "",
    downloadUrl: process.env.SHOPLING_DOWNLOAD_URL ?? "",
    uploadUrl: process.env.SHOPLING_UPLOAD_URL ?? "",
    storageStatePath:
      process.env.SHOPLING_STORAGE_STATE_PATH ??
      "storage/auth/shopling.storageState.json",
    headless: parseBoolean(process.env.HEADLESS, false),
    slowMoMs: parseNumber(process.env.SLOW_MO_MS, 80),
    loginTimeoutMs: parseNumber(process.env.LOGIN_TIMEOUT_MS, 300000)
  };
}

export function requireConfigValue(config, key, envName) {
  if (!config[key]) {
    throw new Error(`${envName} is required. Copy .env.example to .env and set it.`);
  }
  return config[key];
}

function parseBoolean(value, defaultValue) {
  if (value == null || value === "") {
    return defaultValue;
  }
  return ["1", "true", "yes", "y"].includes(value.toLowerCase());
}

function parseNumber(value, defaultValue) {
  if (value == null || value === "") {
    return defaultValue;
  }
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : defaultValue;
}

export function resolveFromRoot(relativePath) {
  return path.resolve(process.cwd(), relativePath);
}
