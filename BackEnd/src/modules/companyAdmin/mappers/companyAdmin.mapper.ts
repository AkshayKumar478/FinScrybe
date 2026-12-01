import type { ICompanyAdmin } from "../model/model";
import type { CompanyAdminRole } from "../../../common/types";
import type {
  CompanyAdminAccountResponse,
  CompanyAdminAuthResponse,
  CompanyAdminProfileResponse,
} from "./companyAdmin.mapper.interface";
import { CompanyAdminMessage } from "../../../common/constants/messages";

export function mapCompanyAdminAccount(account: {
  _id: { toString(): string };
  email: string;
  fullName: string;
  role: CompanyAdminRole;
}): CompanyAdminAccountResponse {
  return {
    id: account._id.toString(),
    email: account.email,
    fullName: account.fullName,
    role: account.role,
  };
}

export function mapCompanyAdminProfile(
  admin: ICompanyAdmin
): CompanyAdminProfileResponse {
  return {
    ...mapCompanyAdminAccount(admin),
    phoneNumber: admin.phoneNumber,
    profilePhoto: admin.profilePhoto,
    lastLogin: admin.lastLogin,
    createdAt: admin.createdAt,
    updatedAt: admin.updatedAt,
  };
}

export const mapCompanyAdminLoginResponse = (params: {
  accessToken: string;
  refreshToken: string;
  user: ICompanyAdmin;
}): CompanyAdminAuthResponse => ({
  message: CompanyAdminMessage.LOGIN_SUCCESS,
  accessToken: params.accessToken,
  refreshToken: params.refreshToken,
  user: mapCompanyAdminAccount(params.user),
});
