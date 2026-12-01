import dotenv from "dotenv";
import { z } from "zod";
import { ConfigurationMessage, LoggerMessage } from "../common/constants/messages";

dotenv.config();

const envSchema = z.object({
    NODE_ENV: z.enum([
        "development",
        "production",
        "test",
    ]),
    LOG_LEVEL: z.enum(["debug", "info", "warn", "error"]).optional(),

    PORT: z.coerce.number(),

    MONGODB_URI: z.string(),

    JWT_ACCESS_SECRET: z.string(),

    JWT_ACCESS_EXPIRES_IN: z.string(),

    JWT_REFRESH_SECRET: z.string(),

    JWT_REFRESH_EXPIRES_IN: z.string(),

    SMTP_HOST: z.string(),

    SMTP_PORT: z.coerce.number(),

    SMTP_EMAIL: z.string().email(),

    MAIL_FROM: z.string().email().optional(),

    SMTP_PASSWORD: z.string(),

    CLIENT_URL: z.string().url(),
    REGISTRATION_VERIFICATION_TOKEN_SECRET:z.string(),

    REGISTRATION_VERIFICATION_TOKEN_EXPIRES_IN: z.string(),
    
});

const parsedEnv = envSchema.safeParse(process.env);

if (!parsedEnv.success) {
    process.stderr.write(`${JSON.stringify({
        timestamp: new Date().toISOString(),
        level: "error",
        message: LoggerMessage.CONFIGURATION_VALIDATION_FAILED,
        issues: parsedEnv.error.issues.map(({ path, message }) => ({ path, message })),
    })}\n`);

    throw new Error(ConfigurationMessage.INVALID_ENVIRONMENT_VARIABLES);
}

export const env = parsedEnv.data;
