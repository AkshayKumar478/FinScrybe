import { z } from "zod";
import {ValidationMessage} from '../../../common/constants/messages'
import { profileUpdateFields } from "../../../common/validators/Validators";
import { CommonProfileMessages } from "../../../common/constants/messages";

export const superAdminLoginSchema = z.object({
  email: z.string().email(ValidationMessage.INVALID_EMAIL).trim().toLowerCase(),
  password: z.string().min(8, ValidationMessage.PASSWORD_MUST_CONTAIN),
});

export const updateAdminProfileSchema = profileUpdateFields.strict().refine(data => Object.keys(data).length > 0, {
  message:CommonProfileMessages.PROVIDE_AT_LEAST_ONE_FILED ,
});

export type UpdateAdminProfileInput = z.infer<typeof updateAdminProfileSchema>;
export type SuperAdminLoginInput= z.infer<typeof superAdminLoginSchema>
