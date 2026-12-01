import mongoose from "mongoose";
import { env } from "./env";
import { logger } from "../common/utils/logger";
import { LoggerMessage } from "../common/constants/messages";

export const connectDB = async (): Promise<void> => {
    try {
        await mongoose.connect(env.MONGODB_URI);

        logger.info(LoggerMessage.DATABASE_CONNECTED);
    } catch (error) {
        logger.error(LoggerMessage.DATABASE_CONNECTION_FAILED, { error });

        process.exit(1);
    }
};
