import type { NextFunction, Request, Response } from "express";
import { GeneralMessage } from "../constants/messages";
import { NotFoundError } from "../errors/NotFoundError";

export const notFoundMiddleware = (
  _req: Request,
  _res: Response,
  next: NextFunction
): void => {
  next(new NotFoundError(GeneralMessage.NOT_FOUND));
};
