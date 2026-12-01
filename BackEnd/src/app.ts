import cors from "cors";
import cookieParser from "cookie-parser";
import express from "express";

import apiRoutes from "./routes";
import { errorMiddleware } from "./common/middlewares/error.middleware";
import { notFoundMiddleware } from "./common/middlewares/notFound.middleware";
import { env } from "./config/env";
import { requestLogger } from "./common/middlewares/requestLogger.middleware";

const app = express();

app.use(
  cors({
    origin: env.CLIENT_URL,
    credentials: true,
  })
);
app.use(requestLogger);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());



app.use("/", apiRoutes);
app.use(notFoundMiddleware);
app.use(errorMiddleware);

export default app;
