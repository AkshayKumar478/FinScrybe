import { createHash, randomBytes } from "crypto";
import mongoose from "mongoose";
import { ActorType } from "../../../common/types";
import normalizeEmail from "../../../common/utils/emailNormalize";
import { hashValue } from "../../../common/utils/bcrypt";
import { env } from "../../../config/env";
import { emailService } from "../../../common/services/emailService/email.service";
import type { IEmailService } from "../../../common/services/emailService/email.service.interface";
import { adminRepository } from "../../admin/repositories/admin.repository";
import type { IAdminRepository } from "../../admin/repositories/admin.repository.interface";
import { companyAdminRepository } from "../../companyAdmin/repositories/companyAdmin.repository";
import type { ICompanyAdminRepository } from "../../companyAdmin/repositories/companyAdmin.repository.interface";
import { accountantRepository } from "../../companyAccountant/repositories/accountant.repository";
import type { IAccountantRepository } from "../../companyAccountant/repositories/accountant.repository.interface";
import { UnauthorizedError } from "../../../common/errors/UnauthorizedError";
import { passwordResetTokenRepository } from "../repositories/passwordResetToken.repository";
import type { IPasswordResetTokenRepository } from "../repositories/passwordResetToken.repository.interface";
import { passwordResetTemplate } from "../templates/forgotPassword.template";
import type {
  RequestPasswordResetInput,
  ResetPasswordInput,
} from "../validators/forgotPassword.validation";
import type { IPasswordRecoveryService } from "./forgotPassword.service.interface";
import { ForgotPasswordMessages } from "../../../common/constants/messages";
import { logger } from "../../../common/utils/logger";
import { LoggerMessage } from "../../../common/constants/messages";

const RESET_TOKEN_TTL_MINUTES = 30;


class PasswordRecoveryService implements IPasswordRecoveryService {
  constructor(
    private readonly admins: IAdminRepository,
    private readonly companyAdmins: ICompanyAdminRepository,
    private readonly accountants: IAccountantRepository,
    private readonly resetTokens: IPasswordResetTokenRepository,
    private readonly mailer: IEmailService
  ) {}

  private async findAccountByEmail(actorType: ActorType, email: string) {
    switch (actorType) {
      case ActorType.ADMIN:
        return this.admins.findByEmail(email);
      case ActorType.COMPANY_ADMIN:
        return this.companyAdmins.findByEmail(email);
      case ActorType.ACCOUNTANT:
        return this.accountants.findByEmail(email);
    }
  }

  async requestPasswordReset(input: RequestPasswordResetInput): Promise<void> {
    const email = normalizeEmail(input.email);
    const account = await this.findAccountByEmail(input.actorType, email);

    if (!account) {
      return;
    }

    const rawToken = randomBytes(32).toString("hex");
    const tokenHash = createHash("sha256").update(rawToken).digest("hex");
    const expiresAt = new Date(
      Date.now() + RESET_TOKEN_TTL_MINUTES * 60 * 1000
    );

    await this.resetTokens.revokeOutstanding(
      input.actorType,
      account._id.toString()
    );

    const resetToken = await this.resetTokens.createToken({
      actorType: input.actorType,
      actorId: account._id.toString(),
      tokenHash,
      expiresAt,
    });

    const resetUrl = new URL("/reset-password", env.CLIENT_URL);
    resetUrl.searchParams.set("token", rawToken);
    resetUrl.searchParams.set("actorType", input.actorType);

    try {
      await this.mailer.sendEmail(
        email,
        ForgotPasswordMessages.RESET_EMAIL_SUBJECT,
        passwordResetTemplate(resetUrl.toString())
      );
    } catch (error) {
      await this.resetTokens.revokeById(resetToken._id.toString(), new Date());
      logger.error(LoggerMessage.PASSWORD_RESET_EMAIL_DELIVERY_FAILED, { error });
    }
  }

  private resetAccountPassword(
    actorType: ActorType,
    actorId: string,
    passwordHash: string,
    session: mongoose.ClientSession
  ) {
    switch (actorType) {
      case ActorType.ADMIN:
        return this.admins.resetPassword(actorId, passwordHash, session);
      case ActorType.COMPANY_ADMIN:
        return this.companyAdmins.resetPassword(actorId, passwordHash, session);
      case ActorType.ACCOUNTANT:
        return this.accountants.resetPassword(actorId, passwordHash, session);
    }
  }

  async resetPassword(input: ResetPasswordInput): Promise<void> {
    const tokenHash = createHash("sha256").update(input.token).digest("hex");
    const now = new Date();
    const resetToken = await this.resetTokens.findUsableToken(
      input.actorType,
      tokenHash,
      now
    );

    if (!resetToken) {
      throw new UnauthorizedError(ForgotPasswordMessages.INVALID_RESET_TOKEN_MESSAGE);
    }

    const passwordHash = await hashValue(input.newPassword);
    const session = await mongoose.startSession();

    await session
      .withTransaction(async () => {
        const consumedToken = await this.resetTokens.consumeToken(
          resetToken._id.toString(),
          new Date(),
          session
        );

        if (!consumedToken) {
          throw new UnauthorizedError(ForgotPasswordMessages.INVALID_RESET_TOKEN_MESSAGE);
        }

        const updatedAccount = await this.resetAccountPassword(
          input.actorType,
          resetToken.actorId.toString(),
          passwordHash,
          session
        );

        if (!updatedAccount) {
          throw new UnauthorizedError(ForgotPasswordMessages.INVALID_RESET_TOKEN_MESSAGE);
        }
      })
      .finally(() => session.endSession());
  }
}

export const passwordRecoveryService = new PasswordRecoveryService(
  adminRepository,
  companyAdminRepository,
  accountantRepository,
  passwordResetTokenRepository,
  emailService
);
