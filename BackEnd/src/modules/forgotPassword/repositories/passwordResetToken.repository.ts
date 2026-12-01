import type { ClientSession } from "mongoose";
import { PasswordResetToken } from "../model/passwordResetToken.model";
import type { IPasswordResetTokenRepository } from "./passwordResetToken.repository.interface";
import type { ActorType } from "../../../common/types";

class PasswordResetTokenRepository implements IPasswordResetTokenRepository {
  createToken(input: {
    actorType: ActorType;
    actorId: string;
    tokenHash: string;
    expiresAt: Date;
  }) {
    return PasswordResetToken.create(input);
  }

  findUsableToken(actorType: ActorType, tokenHash: string, now: Date) {
    return PasswordResetToken.findOne({
      actorType,
      tokenHash,
      usedAt: null,
      revokedAt: null,
      expiresAt: { $gt: now },
    }).select("+tokenHash");
  }

  async revokeOutstanding(actorType: ActorType, actorId: string): Promise<void> {
    await PasswordResetToken.updateMany(
      { actorType, actorId, usedAt: null, revokedAt: null },
      { $set: { revokedAt: new Date() } }
    );
  }

  async revokeById(id: string, revokedAt: Date): Promise<void> {
    await PasswordResetToken.updateOne(
      { _id: id, usedAt: null },
      { $set: { revokedAt } }
    );
  }

  consumeToken(id: string, now: Date, session: ClientSession) {
    return PasswordResetToken.findOneAndUpdate(
      {
        _id: id,
        usedAt: null,
        revokedAt: null,
        expiresAt: { $gt: now },
      },
      { $set: { usedAt: now } },
      { new: true, session }
    ).select("+tokenHash");
  }
}

export const passwordResetTokenRepository = new PasswordResetTokenRepository();
