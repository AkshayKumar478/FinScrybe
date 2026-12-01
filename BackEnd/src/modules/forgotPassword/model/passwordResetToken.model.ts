import { Schema, model, models } from "mongoose";
import { ActorType } from "../../../common/types";
import type { IPasswordResetToken } from "./passwordResetToken.model.interface";

const passwordResetTokenSchema = new Schema<IPasswordResetToken>(
  {
    actorType: {
      type: String,
      enum: Object.values(ActorType),
      required: true,
    },
    actorId: {
      type: Schema.Types.ObjectId,
      required: true,
      index: true,
    },
    tokenHash: {
      type: String,
      required: true,
      unique: true,
      select: false,
    },
    expiresAt: {
      type: Date,
      required: true,
      index: { expires: 0 },
    },
    usedAt: {
      type: Date,
      default: null,
    },
    revokedAt: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true, versionKey: false }
);

passwordResetTokenSchema.index({ actorType: 1, actorId: 1, createdAt: -1 });

export const PasswordResetToken =
  models.PasswordResetToken ||
  model<IPasswordResetToken>("PasswordResetToken", passwordResetTokenSchema);
