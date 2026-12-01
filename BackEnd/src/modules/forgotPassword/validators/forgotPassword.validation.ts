import { z } from "zod";
import { ActorType } from "../../../common/types";
import { ForgotPasswordMessages, ValidationMessage } from "../../../common/constants/messages";

export const requestPasswordResetSchema = z.object({
  email: z.string().trim().email(ForgotPasswordMessages.EMAIL_INVALID).toLowerCase(),
  actorType: z.nativeEnum(ActorType),
});

export const resetPasswordSchema = z.object({
  token: z.string().length(64, ForgotPasswordMessages.TOKEN_INVALID),
  actorType: z.nativeEnum(ActorType),
  newPassword: z.string()
    .min(8, ValidationMessage.PASSWORD_MIN_LENGTH_8)
    .max(128, ValidationMessage.PASSWORD_MAX_LENGTH_128),
});

export type RequestPasswordResetInput = z.infer<
  typeof requestPasswordResetSchema
>;
export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>;
