import fs from "node:fs";
import path from "node:path";

export function createRunContext(automationName) {
  const runId = createRunId();
  const runDir = path.resolve("storage", "runs", runId);
  const screenshotsDir = path.join(runDir, "screenshots");

  fs.mkdirSync(screenshotsDir, { recursive: true });

  return {
    automationName,
    runId,
    runDir,
    screenshotsDir,
    logPath: path.join(runDir, "run.log"),
    resultPath: path.join(runDir, "result.json"),
    originalExcelPath: path.join(runDir, "original.xlsx"),
    processedExcelPath: path.join(runDir, "processed.xlsx"),
    steps: [],
    startedAt: new Date()
  };
}

function createRunId() {
  const date = new Date();
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
  return local.toISOString().replace("T", "_").replace(/:/g, "").slice(0, 17);
}
