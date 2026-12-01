import { Request, Response, NextFunction } from "express";
import { ZodTypeAny } from "zod";

type ValidationSchemas = {
  body?: ZodTypeAny;
  params?: ZodTypeAny;
  query?: ZodTypeAny;
};

export const validateMiddleware = (
  schemas: ValidationSchemas
) => {
  return (req: Request, res: Response, next: NextFunction) => {
    if (schemas.body) {
      req.body = schemas.body.parse(req.body);
    }

    if (schemas.params) {
      req.params = schemas.params.parse(req.params) as Request["params"];
    }

    if (schemas.query) {
      res.locals.validatedQuery = schemas.query.parse(req.query);
    }

    next();
  };
};
