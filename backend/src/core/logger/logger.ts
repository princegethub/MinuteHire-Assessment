export type LogLevel = 'info' | 'warn' | 'error' | 'debug';

interface LogMeta {
  requestId?: string;
  [key: string]: unknown;
}

function formatMessage(level: LogLevel, message: string, meta?: LogMeta): string {
  const payload = {
    timestamp: new Date().toISOString(),
    level: level.toUpperCase(),
    message,
    ...(meta && Object.keys(meta).length > 0 ? { meta } : {}),
  };

  if (process.env.NODE_ENV === 'production') {
    return JSON.stringify(payload);
  }

  const reqTag = meta?.requestId ? ` [req:${meta.requestId}]` : '';
  const extra =
    meta && Object.keys(meta).filter((k) => k !== 'requestId').length > 0
      ? ` ${JSON.stringify(
          Object.fromEntries(Object.entries(meta).filter(([k]) => k !== 'requestId'))
        )}`
      : '';

  return `[${payload.timestamp}] ${payload.level}${reqTag}: ${message}${extra}`;
}

export const logger = {
  info(message: string, meta?: LogMeta): void {
    console.log(formatMessage('info', message, meta));
  },
  warn(message: string, meta?: LogMeta): void {
    console.warn(formatMessage('warn', message, meta));
  },
  error(message: string, meta?: LogMeta): void {
    console.error(formatMessage('error', message, meta));
  },
  debug(message: string, meta?: LogMeta): void {
    if (process.env.NODE_ENV !== 'production') {
      console.debug(formatMessage('debug', message, meta));
    }
  },
};
