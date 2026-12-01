import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import mongoose from "mongoose";
import {HttpStatus} from '../constants/httpstatus'
import {ValidationMessage,DatabaseMessage, JwtMessage, GeneralMessage} from '../constants/messages'


import { AppError } from "../errors/AppError";
import { failureResponse } from "../utils/apiResponse";
import { logger } from "../utils/logger";
import { LoggerMessage } from "../constants/messages";

export const errorMiddleware = (
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
) => {
  if (err instanceof AppError) {
    const errors = Array.isArray(err.details) ? err.details : null;
    return res.status(err.statusCode).json(
      failureResponse(err.message, err.name || "APP_ERROR", errors)
    );
  }

  if (isZodError(err)) {
    return res.status(HttpStatus.BAD_REQUEST).json(
      failureResponse(ValidationMessage.FAILED, "VALIDATION_ERROR", err.issues.map((issue) => ({
        field: issue.path.join("."),
        message: issue.message,
      })))
    );
  }

  if (err instanceof mongoose.Error.ValidationError) {
    return res.status(HttpStatus.BAD_REQUEST).json(
      failureResponse(DatabaseMessage.VALIDATION_FAILED, "DATABASE_VALIDATION_ERROR", Object.values(err.errors).map((issue) => ({
        field: issue.path,
        message: issue.message,
      })))
    );
  }

  if (isDuplicateKeyError(err)) {
    return res.status(HttpStatus.RESOURCE_CONFLICT).json(
      failureResponse(DatabaseMessage.DUPLICATE_VALUE, "DUPLICATE_VALUE", Object.keys(err.keyValue ?? {}).map((field) => ({
        field,
        message: `${field} ${DatabaseMessage.FIELD_ALREADY_EXISTS}`,
      })))
    );
  }

  if (
    err instanceof jwt.JsonWebTokenError ||
    err instanceof jwt.TokenExpiredError
  ) {
    return res.status(HttpStatus.UNAUTHORIZED).json(
      failureResponse(JwtMessage.INVALID_OR_EXPIRED_TOKEN, "INVALID_OR_EXPIRED_TOKEN")
    );
  }

  logger.error(LoggerMessage.UNHANDLED_REQUEST_ERROR, {
    error: err,
    method: _req.method,
    path: _req.path,
  });

  const payload = failureResponse(
    GeneralMessage.INTERNAL_SERVER_ERROR,
    "INTERNAL_SERVER_ERROR"
  );

  return res.status(HttpStatus.INTERNAL_SERVER_ERROR).json(payload);
};

const isZodError = (
  error: unknown
): error is { issues: Array<{ path: (string | number)[]; message: string }> } => {
  return (
    typeof error === "object" &&
    error !== null &&
    "issues" in error &&
    Array.isArray((error as { issues?: unknown }).issues)
  );
};

const isDuplicateKeyError = (
  error: unknown
): error is mongoose.mongo.MongoServerError & {
  keyValue?: Record<string,string>;
} => {
  return (
    error instanceof mongoose.mongo.MongoServerError &&
    error.code === HttpStatus.MONGOOSE_DUPLICATE_KEY_ERROR
  );
};
