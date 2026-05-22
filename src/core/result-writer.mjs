import fs from "node:fs";

export function writeResult(context, status, message) {
  const finishedAt = new Date();
  const failedStep = context.steps.find((step) => step.status === "failed");
  const result = {
    automation: context.automationName,
    runId: context.runId,
    status,
    message,
    startedAt: context.startedAt.toISOString(),
    finishedAt: finishedAt.toISOString(),
    durationMs: finishedAt.getTime() - context.startedAt.getTime(),
    failedStep: failedStep?.name ?? null,
    artifacts: {
      originalExcel: context.originalExcelPath,
      processedExcel: context.processedExcelPath,
      log: context.logPath,
      screenshots: context.screenshotsDir
    },
    steps: context.steps
  };

  fs.writeFileSync(context.resultPath, `${JSON.stringify(result, null, 2)}\n`, "utf8");
  return result;
}
