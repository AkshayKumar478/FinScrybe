import type {
  RequestPasswordResetInput,
  ResetPasswordInput,
} from "../validators/forgotPassword.validation";

export interface IPasswordRecoveryService {
  requestPasswordReset(input: RequestPasswordResetInput): Promise<void>;
  resetPassword(input: ResetPasswordInput): Promise<void>;
}
