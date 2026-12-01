import { z } from "zod";
import { AccountantMessage, CommonProfileMessages, CompanyRegistrationMessage, InvitationMessages, ValidationMessage } from "../../../common/constants/messages";
import { profileUpdateFields } from "../../../common/validators/Validators";

export const accountantIdParamsSchema = z.object({
  accountantId: z.string().min(1, AccountantMessage.ACCOUNTANT_ID_REQUIRED),
});

export const companyIdParamsSchema = z.object({
  companyId: z.string().min(1, CompanyRegistrationMessage.COMPANY_ID_REQUIRED),
});

export const updateAccountantStatusSchema = z.object({
  isActive: z.boolean(),
});
export const acceptInvitationSchema = z.object({
  invitationId: z.string().min(1, InvitationMessages.INVALID_INVITATION_ID),
  token: z.string().min(1, InvitationMessages.TOKEN_REQUIRED),
  fullName: z.string().trim().min(2, InvitationMessages.FULL_NAME_REQUIRED),
  password: z.string().min(8, ValidationMessage.PASSWORD_MIN_LENGTH_8),
  phoneNumber: z.string().trim().min(10, InvitationMessages.PHONE_NUMBER_REQUIRED),
});

export const accountantLoginSchema = z.object({
  email: z.string().trim().email(InvitationMessages.VALID_EMAIL_REQUIRED),
  password: z.string().min(1, AccountantMessage.PASSWORD_REQUIRED),
});



export const updateAccountantProfileSchema = profileUpdateFields.strict().refine(data => Object.keys(data).length > 0, {
  message:CommonProfileMessages.PROVIDE_AT_LEAST_ONE_FILED ,
});

export type UpdateAdminProfileInput = z.infer<typeof updateAccountantProfileSchema>;
export type AcceptInvitationInput = z.infer<typeof acceptInvitationSchema>;
export type AccountantLoginInput = z.infer<typeof accountantLoginSchema>;
