import { readConfig, requireConfigValue } from "../../src/core/env.mjs";
import { createLogger } from "../../src/core/logger.mjs";
import { createRunContext } from "../../src/core/run-context.mjs";
import { writeResult } from "../../src/core/result-writer.mjs";
import { runStep } from "../../src/core/step-runner.mjs";
import { createContext, launchBrowser } from "../../src/shopling/browser.mjs";
import { checkSession } from "../../src/shopling/steps/check-session.mjs";
import { downloadExcel } from "../../src/shopling/steps/download-excel.mjs";
import { processExcel } from "../../src/shopling/steps/process-excel.mjs";
import { uploadExcel } from "../../src/shopling/steps/upload-excel.mjs";

const config = readConfig();
requireConfigValue(config, "sessionCheckUrl", "SHOPLING_SESSION_CHECK_URL");

const context = createRunContext("shopling-negative-stock");
const logger = createLogger(context.logPath);

logger.info("automation started", {
  automation: context.automationName,
  runId: context.runId
});

const browser = await launchBrowser(config);
const browserContext = await createContext(browser, config, { useStorageState: true });
const page = await browserContext.newPage();

try {
  await runStep(context, logger, "check-session", () => checkSession(page, config));
  await runStep(context, logger, "download-excel", () =>
    downloadExcel(page, config, context)
  );
  await runStep(context, logger, "process-excel", () =>
    processExcel(config, context)
  );
  await runStep(context, logger, "upload-excel", () =>
    uploadExcel(page, config, context)
  );

  const result = writeResult(context, "success", "Shopling automation completed.");
  logger.info("automation finished", { status: result.status });
  console.log(`Automation completed: ${context.resultPath}`);
} catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  const result = writeResult(context, "failed", message);
  logger.error("automation failed", {
    failedStep: result.failedStep,
    message
  });
  console.error(`Automation failed: ${message}`);
  console.error(`Result: ${context.resultPath}`);
  process.exitCode = 1;
} finally {
  await browser.close();
}
