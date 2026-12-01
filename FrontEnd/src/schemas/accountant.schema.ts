import { z } from "zod";

export const createInvitationSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Email address is required")
    .email("Please provide a valid email address")
    .toLowerCase(),
  department: z
    .string()
    .trim()
    .min(1, "Department is required"),
});

export type CreateInvitationFormValues = z.infer<typeof createInvitationSchema>;

export const acceptInvitationFormSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Full name must be at least 2 characters"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters"),
  phoneNumber: z
    .string()
    .trim()
    .min(10, "Phone number must be at least 10 digits"),
});

export type AcceptInvitationFormValues = z.infer<typeof acceptInvitationFormSchema>;

export const accountantLoginSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Email address is required")
    .email("Please provide a valid email address")
    .toLowerCase(),
  password: z
    .string()
    .min(1, "Password is required"),
});

export type AccountantLoginFormValues = z.infer<typeof accountantLoginSchema>;
