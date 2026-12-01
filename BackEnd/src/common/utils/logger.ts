type LogLevel = "debug" | "info" | "warn" | "error";
type LogContext = Record<string, unknown>;

const priorities: Record<LogLevel, number> = {
  debug: 10,
  info: 20,
  warn: 30,
  error: 40,
};

const isLogLevel = (value: string | undefined): value is LogLevel =>
  value === "debug" || value === "info" || value === "warn" || value === "error";

const configuredLevel = isLogLevel(process.env.LOG_LEVEL)
  ? process.env.LOG_LEVEL
  : process.env.NODE_ENV === "production"
    ? "info"
    : process.env.NODE_ENV === "test"
      ? "warn"
      : "debug";

const normalizeContext = (context?: LogContext): LogContext | undefined => {
  if (!context) {
    return undefined;
  }

  return Object.fromEntries(
    Object.entries(context).map(([key, value]) => [
      key,
      value instanceof Error
        ? { name: value.name, message: value.message, stack: value.stack }
        : value,
    ])
  );
};

const writeLog = (level: LogLevel, message: string, context?: LogContext): void => {
  if (priorities[level] < priorities[configuredLevel]) {
    return;
  }

  const entry = {
    timestamp: new Date().toISOString(),
    level,
    message,
    ...(normalizeContext(context) ?? {}),
  };
  const output = `${JSON.stringify(entry)}\n`;

  if (level === "error") {
    process.stderr.write(output);
    return;
  }

  process.stdout.write(output);
};

export const logger = {
  debug: (message: string, context?: LogContext) => writeLog("debug", message, context),
  info: (message: string, context?: LogContext) => writeLog("info", message, context),
  warn: (message: string, context?: LogContext) => writeLog("warn", message, context),
  error: (message: string, context?: LogContext) => writeLog("error", message, context),
};
