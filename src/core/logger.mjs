import fs from "node:fs";

export function createLogger(logPath) {
  return {
    info(message, meta) {
      write(logPath, "INFO", message, meta);
    },
    warn(message, meta) {
      write(logPath, "WARN", message, meta);
    },
    error(message, meta) {
      write(logPath, "ERROR", message, meta);
    }
  };
}

function write(logPath, level, message, meta) {
  const timestamp = new Date().toISOString();
  const suffix = meta ? ` ${JSON.stringify(meta)}` : "";
  fs.appendFileSync(logPath, `[${timestamp}] ${level} ${message}${suffix}\n`, "utf8");
}
