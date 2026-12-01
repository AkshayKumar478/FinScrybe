import { Router } from "express";
import { rateLimit } from "express-rate-limit";
import { validateMiddleware } from "../../../common/middlewares/validate.middleware";
import { failureResponse } from "../../../common/utils/apiResponse";
import { passwordRecoveryController } from "../controllers/forgotPassword.controller";
import {
  requestPasswordResetSchema,
  resetPasswordSchema,
} from "../validators/forgotPassword.validation";
import { ForgotPasswordMessages } from "../../../common/constants/messages";

const passwordRecoveryRouter = Router();

const passwordRecoveryLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  handler: (_req, res) =>
    res
      .status(429)
      .json(failureResponse(ForgotPasswordMessages.Too_MANY_PASSWORD_REQUESTS, "RATE_LIMITED")),
});

passwordRecoveryRouter.post(
  "/forgot",
  passwordRecoveryLimiter,
  validateMiddleware({ body: requestPasswordResetSchema }),
  passwordRecoveryController.requestPasswordReset.bind(
    passwordRecoveryController
  )
);

passwordRecoveryRouter.post(
  "/reset",
  passwordRecoveryLimiter,
  validateMiddleware({ body: resetPasswordSchema }),
  passwordRecoveryController.resetPassword.bind(passwordRecoveryController)
);

export default passwordRecoveryRouter;
