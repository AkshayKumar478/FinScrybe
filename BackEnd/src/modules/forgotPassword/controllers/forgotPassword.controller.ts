import type { Request, Response } from "express";
import { HttpStatus } from "../../../common/constants/httpstatus";
import { ForgotPasswordMessages } from "../../../common/constants/messages";
import { successResponse } from "../../../common/utils/apiResponse";
import { passwordRecoveryService } from "../services/forgotPassword.service";
import type { IPasswordRecoveryService } from "../services/forgotPassword.service.interface";
import type { IPasswordRecoveryController } from "./forgotPassword.controller.interface";
import type {
  RequestPasswordResetInput,
  ResetPasswordInput,
} from "../validators/forgotPassword.validation";




class PasswordRecoveryController implements IPasswordRecoveryController {
  constructor(private readonly service: IPasswordRecoveryService) {}

  async requestPasswordReset(req: Request, res: Response): Promise<void> {
    await this.service.requestPasswordReset(
      req.body as RequestPasswordResetInput
    );

    res
      .status(HttpStatus.ACCEPTED)
      .json(successResponse({ accepted: true }, ForgotPasswordMessages.REQUEST_MESSAGE));
  }

  async resetPassword(req: Request, res: Response): Promise<void> {
    await this.service.resetPassword(req.body as ResetPasswordInput);

    res
      .status(HttpStatus.OK)
      .json(successResponse({ reset: true }, ForgotPasswordMessages.RESET_SUCCESS_MESSAGE));
  }
}

export const passwordRecoveryController = new PasswordRecoveryController(
  passwordRecoveryService
);
