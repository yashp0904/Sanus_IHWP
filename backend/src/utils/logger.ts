export type LogLevel = "debug" | "info" | "warn" | "error";

export interface Logger {
  debug(message: string, meta?: unknown): void;
  info(message: string, meta?: unknown): void;
  warn(message: string, meta?: unknown): void;
  error(message: string, meta?: unknown): void;
}

export function createLogger(prefix = "backend"): Logger {
  const format = (level: LogLevel, message: string, meta?: unknown) => {
    const time = new Date().toISOString();
    const suffix = meta === undefined ? "" : ` | ${JSON.stringify(meta)}`;
    return `[${time}] [${prefix}] [${level.toUpperCase()}] ${message}${suffix}`;
  };

  return {
    debug(message, meta) {
      // eslint-disable-next-line no-console
      console.debug(format("debug", message, meta));
    },
    info(message, meta) {
      // eslint-disable-next-line no-console
      console.info(format("info", message, meta));
    },
    warn(message, meta) {
      // eslint-disable-next-line no-console
      console.warn(format("warn", message, meta));
    },
    error(message, meta) {
      // eslint-disable-next-line no-console
      console.error(format("error", message, meta));
    },
  };
}


