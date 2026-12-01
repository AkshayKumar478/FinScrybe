import { ActorType } from "../../types";
import type { ITransactionContext } from "../../contracts/transaction.contracts.interface";

export interface IPasswordService {
  changePassword(actorType: ActorType, actorId: string, currentPassword: string, newPassword: string): Promise<void>;
  resetPassword(actorType: ActorType, actorId: string, newPassword: string, transaction?: ITransactionContext): Promise<void>;
}