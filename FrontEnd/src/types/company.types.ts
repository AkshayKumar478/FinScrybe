import type { CompanyAdminRole } from "../constants/actorEnums";

export interface CompanyAdminProfile {
  id: string;
  email: string;
  fullName: string;
  role: CompanyAdminRole;
  phoneNumber: string;
  profilePhoto?: string;
  lastLogin?: string | Date | null;
  createdAt: string | Date;
  updatedAt: string | Date;
}

export interface CurrentCompanyAdminResponse {
  user: CompanyAdminProfile;
}

export interface CompanyAdminSummary {
  id: string;
  fullName: string;
  email: string;
  phoneNumber: string;
  profilePhoto?: string;
  role: CompanyAdminRole;
}

export interface CompanyProfile {
  id: string;
  companyName: string;
  industry: string;
  companyEmail: string;
  companyPhone: string;
  gstin: string;
  companyAdminId?: string;
  createdAt: string | Date;
  updatedAt: string | Date;
  companyAdmin: CompanyAdminSummary | null;
}
