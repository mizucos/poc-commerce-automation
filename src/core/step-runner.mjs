export async function runStep(context, logger, name, action) {
  const startedAt = new Date();
  logger.info(`step started: ${name}`);

  try {
    const output = await action();
    const finishedAt = new Date();
    const step = {
      name,
      status: "success",
      startedAt: startedAt.toISOString(),
      finishedAt: finishedAt.toISOString(),
      durationMs: finishedAt.getTime() - startedAt.getTime()
    };
    context.steps.push(step);
    logger.info(`step finished: ${name}`, { durationMs: step.durationMs });
    return output;
  } catch (error) {
    const finishedAt = new Date();
    const message = error instanceof Error ? error.message : String(error);
    const step = {
      name,
      status: "failed",
      startedAt: startedAt.toISOString(),
      finishedAt: finishedAt.toISOString(),
      durationMs: finishedAt.getTime() - startedAt.getTime(),
      error: message
    };
    context.steps.push(step);
    logger.error(`step failed: ${name}`, { error: message });
    throw error;
  }
}
