import expressWinston from "express-winston";
import { logger } from "./logger";

export const httpLogger = expressWinston.logger({
    winstonInstance: logger,
    meta: true,
    msg: "HTTP {{req.method}} {{req.url}} {{res.statusCode}} {{res.responseTime}}ms",
    statusLevels: true,
    requestWhitelist: ["url", "method", "httpVersion", "originalUrl", "query", "body"],
    responseWhitelist: ["statusCode", "responseTime", "body"],
    headerBlacklist: ["authorization", "cookie", "set-cookie"],
});