import { request } from "./apiClient";
import type {
  ForgotPasswordRequest,
  ForgotPasswordResponse,
  ResetPasswordRequest,
  ResetPasswordResponse,
} from "../types/passwordRecovery.types";

export const passwordRecoveryApi = {
  requestPasswordReset(payload: ForgotPasswordRequest): Promise<ForgotPasswordResponse> {
    return request<ForgotPasswordResponse>("/auth/password/forgot", {
      method: "POST",
      body: payload,
    });
  },

  resetPassword(payload: ResetPasswordRequest): Promise<ResetPasswordResponse> {
    return request<ResetPasswordResponse>("/auth/password/reset", {
      method: "POST",
      body: payload,
    });
  },
};
