import { request } from "./apiClient";
import type {
  AccountantUser,
  AccountantProfile,
  CurrentAccountantResponse,
  AccountantInvitation,
  InvitationValidationResponse,
  CreateInvitationPayload,
  AcceptInvitationPayload,
  AccountantLoginPayload,
} from "../types/accountant.types";

export const accountantApi = {
  createInvitation(payload: CreateInvitationPayload) {
    return request<AccountantInvitation>("/accountant/invitation", {
      method: "POST",
      body: payload,
    });
  },

  resendInvitation(invitationId: string) {
    return request<AccountantInvitation>(`/accountant/${invitationId}/resend`, {
      method: "POST",
    });
  },

  cancelInvitation(invitationId: string) {
    return request<AccountantInvitation>(`/accountant/invitation/${invitationId}`, {
      method: "DELETE",
    });
  },

  getInvitations() {
    return request<AccountantInvitation[]>("/accountant/invitations", {
      method: "GET",
    });
  },

  getCompanyAccountants() {
    return request<AccountantProfile[]>("/accountant/my-company", {
      method: "GET",
    });
  },

  validateInvitation(invitationId: string, token: string) {
    return request<InvitationValidationResponse>(
      `/accountant/invitation/${invitationId}/validate?token=${encodeURIComponent(token)}`,
      {
        method: "GET",
      }
    );
  },

  acceptInvitation(payload: AcceptInvitationPayload) {
    return request<AccountantUser>("/accountant/accept-invitation", {
      method: "POST",
      body: payload,
    });
  },

  login(payload: AccountantLoginPayload) {
    return request<AccountantUser>("/accountant/login", {
      method: "POST",
      body: payload,
    });
  },

  logout() {
    return request<{ message: string }>("/accountant/logout", {
      method: "POST",
    });
  },

  getProfile() {
    return request<CurrentAccountantResponse>("/accountant/me");
  },
};
