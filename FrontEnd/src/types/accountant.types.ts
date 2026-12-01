export interface AccountantUser {
  id: string;
  email: string;
  fullName: string;
  department: string;
  actorType?: "ACCOUNTANT";
  companyId?: string;
}

export interface AccountantProfile {
  id: string;
  companyId?: string;
  fullName: string;
  email: string;
  phoneNumber?: string;
  department: string;
  profilePhoto?: string;
  isActive: boolean;
  lastLogin?: string | Date | null;
  createdAt?: string | Date;
  updatedAt?: string | Date;
}

export type InvitationStatusType = "PENDING" | "ACCEPTED" | "CANCELLED" | "EXPIRED";

export interface AccountantInvitation {
  id: string;
  email: string;
  department: string;
  status: InvitationStatusType;
  expiresAt: string | Date;
  acceptedAt?: string | Date;
  cancelledAt?: string | Date;
  createdAt: string | Date;
}

export interface InvitationValidationResponse {
  invitationId: string;
  email: string;
  department: string;
  expiresAt: string | Date;
}

export interface CreateInvitationPayload {
  email: string;
  department: string;
}

export interface AcceptInvitationPayload {
  invitationId: string;
  token: string;
  fullName: string;
  password: string;
  phoneNumber: string;
}

export interface CurrentAccountantProfile {
  id: string;
  fullName: string;
  email: string;
  phoneNumber: string;
  department: string;
  profilePhoto?: string;
  lastLogin?: string | Date | null;
  createdAt: string | Date;
  updatedAt: string | Date;
}

export interface CurrentAccountantResponse {
  user: CurrentAccountantProfile;
}

export interface AccountantLoginPayload {
  email: string;
  password: string;
}
