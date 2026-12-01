import nodemailer from "nodemailer";
import { env } from "./env";
import { logger } from "../common/utils/logger";
import { LoggerMessage } from "../common/constants/messages";

export const transporter = nodemailer.createTransport({
    host: env.SMTP_HOST,
    port: env.SMTP_PORT,
    secure: env.SMTP_PORT === 465,

    auth: {
        user: env.SMTP_EMAIL,
        pass: env.SMTP_PASSWORD,
    },
});

/**
 * Verifies the SMTP connection when the server starts.
 */
export const verifyMailConnection = async (): Promise<void> => {
    try {
        await transporter.verify();
        logger.info(LoggerMessage.MAIL_SERVER_CONNECTED);
    } catch (error) {
        logger.error(LoggerMessage.MAIL_SERVER_CONNECTION_FAILED, { error });

        process.exit(1);
    }
};
