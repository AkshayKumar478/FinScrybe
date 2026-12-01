import type { ClientSession } from "mongoose";
import type { ActorType } from "../../../common/types";
import type { IPasswordResetToken } from "../model/passwordResetToken.model.interface";

export interface IPasswordResetTokenRepository {
  createToken(input: {
    actorType: ActorType;
    actorId: string;
    tokenHash: string;
    expiresAt: Date;
  }): Promise<IPasswordResetToken>;
  findUsableToken(
    actorType: ActorType,
    tokenHash: string,
    now: Date
  ): Promise<IPasswordResetToken | null>;
  revokeOutstanding(actorType: ActorType, actorId: string): Promise<void>;
  revokeById(id: string, revokedAt: Date): Promise<void>;
  consumeToken(
    id: string,
    now: Date,
    session: ClientSession
  ): Promise<IPasswordResetToken | null>;
}
