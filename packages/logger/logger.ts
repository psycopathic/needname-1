import winston from "winston";

const { combine, errors, json, metadata, timestamp } = winston.format;

export const logger = winston.createLogger({
  level: "info",
  defaultMeta: {
    function: process.env.SERVICE_NAME ?? "Need Name",
    enviroment: process.env.NODE_ENV ?? "development",
  },
  format: combine(
    timestamp({ format: "YYYY-MM-DD HH:mm:ss" }),
    errors({ stack: true }),
    metadata({
      fillExcept: ["level", "message", "timestamp", "function", "enviroment"],
    }),
    json(),
  ),
  transports: [new winston.transports.Console()],
  exitOnError: false,
});


