import { z } from "zod";
import { CommonProfileMessages, CompanyAdminMessage, CompanyRegistrationMessage } from "../../../common/constants/messages";
import { profileUpdateFields } from "../../../common/validators/Validators";

export const companyAdminIdParamsSchema = z.object({
  companyAdminId: z.string().min(1, CompanyAdminMessage.COMPANY_ADMIN_ID_REQUIRED),
});

export const companyIdParamsSchema = z.object({
  companyId: z.string().min(1, CompanyRegistrationMessage.COMPANY_ID_REQUIRED),
});

export const updateCompanyAdminStatusSchema = z.object({
  isActive: z.boolean(),
});
export const companyAdminLoginSchema = z.object({
  email: z.string().email(CompanyAdminMessage.VALID_EMAIL_REQUIRED).trim().toLowerCase(),
  password: z.string().min(1, CompanyAdminMessage.PASSWORD_REQUIRED),
});

export const updateAdminProfileSchema = profileUpdateFields.strict().refine(data => Object.keys(data).length > 0, {
  message:CommonProfileMessages.PROVIDE_AT_LEAST_ONE_FILED ,
});

export type UpdateAdminProfileInput = z.infer<typeof updateAdminProfileSchema>;

export type CompanyAdminLoginInput = z.infer<typeof companyAdminLoginSchema>;
