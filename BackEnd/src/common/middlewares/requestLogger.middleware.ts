import morgan from "morgan";
import { LoggerMessage } from "../constants/messages";

const requestLogFormat: morgan.FormatFn = (tokens, req, res) =>
  JSON.stringify({
    timestamp: new Date().toISOString(),
    level: "info",
    message: LoggerMessage.HTTP_REQUEST,
    method: tokens.method(req, res),
    path: (req.url ?? "/").split("?", 1)[0],
    statusCode: Number(tokens.status(req, res) ?? res.statusCode),
    contentLength: tokens.res(req, res, "content-length") ?? undefined,
    responseTimeMs: Number(tokens["response-time"](req, res) ?? 0),
  });

export const requestLogger = morgan(requestLogFormat, {
  stream: {
    write: (line) => process.stdout.write(line),
  },
});
