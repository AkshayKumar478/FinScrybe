import type { CompanyAdminRole } from "../../../common/types";

export interface CompanyDto {
  id: string;
  companyName: string;
  industry: string;
  companyEmail: string;
  companyPhone: string;
  gstin: string;
  companyAdminId?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CompanyAdminSummaryDto {
  id: string;
  fullName: string;
  email: string;
  phoneNumber: string;
  profilePhoto?: string;
  role: CompanyAdminRole;
}

export interface CompanyProfileDto extends CompanyDto {
  companyAdmin: CompanyAdminSummaryDto | null;
}

export interface RegistrationOtpResendResponse {
  message: string;
}

export interface AuthCompanyResponse {
  id: string;
  companyName: string;
  companyEmail: string;
  gstin: string;
}

export interface CompanyRegistrationResponse {
  message: string;
  company: AuthCompanyResponse;
  companyAdmin: {
    id: string;
    companyId:String
    fullName: string;
    email: string;
    phoneNumber: string;
  };
}
export interface RegistrationOtpVerificationResponse {
  message: string;
  verificationToken: string;
}
export interface RegistrationStartResponse {
  registrationId: string;
  message: string;
}
