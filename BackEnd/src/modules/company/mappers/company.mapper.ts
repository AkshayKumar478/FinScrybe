import { ICompany } from "../model/model.interface";
import { ICompanySummary } from "../contracts";
import {CompanyDto,CompanyProfileDto,CompanyRegistrationResponse,AuthCompanyResponse,RegistrationStartResponse} from './company.mapper.interface'
import {CompanyRegistrationMessage} from '../../../common/constants/messages'
import {ICompanyRegistrationStaging} from '../model/registrationStaging.model.interface'
import  {ICompanyRegistrationPayload} from '../contracts'
import type { ICompanyAdmin } from "../../companyAdmin/model/model";


export function mapCompany(company: ICompany): CompanyDto {
  return {
    id: company._id.toString(),
    companyName: company.companyName,
    industry: company.industry,
    companyEmail: company.companyEmail,
    companyPhone: company.companyPhone,
    gstin: company.gstin,
    companyAdminId: company.companyAdminId?.toString(),
    createdAt: company.createdAt,
    updatedAt: company.updatedAt,
  };
}

export function mapCompanyProfile(
  company: ICompany,
  companyAdmin: ICompanyAdmin | null
): CompanyProfileDto {
  return {
    ...mapCompany(company),
    companyAdmin: companyAdmin
      ? {
          id: companyAdmin._id.toString(),
          fullName: companyAdmin.fullName,
          email: companyAdmin.email,
          phoneNumber: companyAdmin.phoneNumber,
          profilePhoto: companyAdmin.profilePhoto,
          role: companyAdmin.role,
        }
      : null,
  };
}
export function mapCompanySummary(
  company: ICompanySummary
): AuthCompanyResponse {
  return {
    id: company._id.toString(),
    companyName: company.companyName,
    companyEmail: company.companyEmail,
    gstin: company.gstin,
  };
}

export function mapRegistrationStartResponse(
  registrationId: string,
  message: string
): RegistrationStartResponse {
  return {
    registrationId,
    message,
  };
}

export function mapCompanyRegistrationResponse(
  company: ICompanySummary,
  companyAdmin: ICompanyAdmin
): CompanyRegistrationResponse {
  return {
    message: CompanyRegistrationMessage.REGISTRATION_SUCCESS,
    company: mapCompanySummary(company),
    companyAdmin: {
      id: companyAdmin._id.toString(),
      companyId: companyAdmin.companyId.toString(),
      fullName: companyAdmin.fullName,
      email: companyAdmin.email,
      phoneNumber: companyAdmin.phoneNumber,
    },
  };
}

export function mapStagingToRegistrationPayload(
  staging: ICompanyRegistrationStaging
): ICompanyRegistrationPayload {
  return {
    company: {
      companyName: staging.companyName,
      industry: staging.industry,
      companyEmail: staging.companyEmail,
      companyPhone: staging.companyPhone,
      gstin: staging.gstin,
    },

    companyAdmin: {
      fullName: staging.adminFullName,
      email: staging.adminEmail,
      password: staging.adminPassword,
      phoneNumber: staging.adminPhoneNumber,
    },
  };
}


export function mapCompanies(companies: ICompany[]): CompanyDto[] {
  return companies.map(mapCompany);
}
