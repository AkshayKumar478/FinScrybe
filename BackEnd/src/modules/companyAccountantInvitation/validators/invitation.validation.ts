
import { z } from "zod";
import { InvitationMessages } from "../../../common/constants/messages";

export const createInvitationSchema = z.object({
  email: z
    .string()
    .trim()
    .email(InvitationMessages.VALID_EMAIL_REQUIRED)
    .toLowerCase(),

  department: z
    .string()
    .trim()
    .min(1, InvitationMessages.DEPARTMENT_REQUIRED),
});

export const resendInvitationParamsSchema = z.object({
  invitationId: z.string().regex(/^[a-f\d]{24}$/i, InvitationMessages.INVALID_INVITATION_ID),
});

export const validateInvitationParamsSchema = z.object({
  invitationId: z.string().regex(/^[a-f\d]{24}$/i, InvitationMessages.INVALID_INVITATION_ID),
});

export const validateInvitationQuerySchema = z.object({
  token: z.string().min(1, InvitationMessages.TOKEN_REQUIRED),
});

export const acceptInvitationSchema = z.object({
  token: z.string().min(1, InvitationMessages.TOKEN_REQUIRED),
  fullName: z.string().trim().min(1, InvitationMessages.FULL_NAME_REQUIRED),
  password: z.string().min(6, InvitationMessages.PASSWORD_TOO_SHORT),
  phoneNumber: z.string().trim().min(1, InvitationMessages.PHONE_NUMBER_REQUIRED),
});

export type CreateInvitationInput = z.infer<typeof createInvitationSchema>;
export type ResendInvitationParams = z.infer<typeof resendInvitationParamsSchema>;
export type ValidateInvitationParams = z.infer<typeof validateInvitationParamsSchema>;
export type ValidateInvitationQuery = z.infer<typeof validateInvitationQuerySchema>;
export type AcceptInvitationInput = z.infer<typeof acceptInvitationSchema>;
