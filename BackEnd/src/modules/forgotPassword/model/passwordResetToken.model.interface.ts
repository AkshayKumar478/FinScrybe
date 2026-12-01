import type { Document, Types } from "mongoose";
import type { ActorType } from "../../../common/types";

export interface IPasswordResetToken extends Document {
  actorType: ActorType;
  actorId: Types.ObjectId;
  tokenHash: string;
  expiresAt: Date;
  usedAt: Date | null;
  revokedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
}
