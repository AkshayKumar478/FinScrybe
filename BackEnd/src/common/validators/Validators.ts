import z from "zod";
import { CommonProfileMessages } from "../constants/messages";

export const profileUpdateFields = z.object({
  fullName: z.string().trim()
    .min(2, CommonProfileMessages.FULL_NAME_TOO_SHORT)
    .max(100, CommonProfileMessages.FULL_NAME_TOO_LONG)
    .optional(),
  phoneNumber: z.string().trim()
    .regex(/^\+?[1-9]\d{9,14}$/, CommonProfileMessages.INVALID_PHONE_NUMBER)
    .optional(),
});
