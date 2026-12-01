import { request } from "./apiClient";

export type SuperAdminAuthResponse = {
  message: string;
  user: {
    id: string;
    fullName: string;
    email: string;
    phoneNumber: string;
    profilePhoto?: string;
    actorType: "ADMIN";
  };
};

export interface SuperAdminProfile {
  id: string;
  fullName: string;
  email: string;
  phoneNumber: string;
  profilePhoto?: string;
  lastLogin?: string | Date | null;
  createdAt: string | Date;
  updatedAt: string | Date;
}

export type CurrentSuperAdminResponse = {
  user: SuperAdminProfile;
};

export const adminApi = {
  loginSuperAdmin(payload: { email: string; password: string }) {
    return request<SuperAdminAuthResponse>("/admin/login", {
      method: "POST",
      body: payload,
    });
  },

  logoutSuperAdmin() {
    return request<{ message: string }>("/admin/logout", {
      method: "POST",
    });
  },

  getCurrentSuperAdmin() {
    return request<CurrentSuperAdminResponse>("/admin/me");
  },
};
