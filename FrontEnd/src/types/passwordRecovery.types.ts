import type { ActorType } from "../constants/actorEnums";

export interface ForgotPasswordRequest {
  email: string;
  actorType: ActorType;
}

export interface ForgotPasswordResponse {
  accepted: boolean;
}

export interface ResetPasswordRequest {
  token: string;
  actorType: ActorType;
  newPassword: string;
}

export interface ResetPasswordResponse {
  reset: boolean;
}
