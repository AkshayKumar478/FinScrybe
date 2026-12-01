import type { CompanyAdminRole } from "../../../common/types";

export interface CompanyAdminAccountResponse {
  id: string;
  email: string;
  fullName: string;
  role: CompanyAdminRole;
}

export interface CompanyAdminProfileResponse extends CompanyAdminAccountResponse {
  phoneNumber: string;
  profilePhoto?: string;
  lastLogin?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface CompanyAdminAuthResponse {
  message: string;
  accessToken: string;
  refreshToken: string;
  user: CompanyAdminAccountResponse;
}
