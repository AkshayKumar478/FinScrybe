import { ActorType } from "../../../common/types";
import { ForbiddenError } from "../../../common/errors/ForbiddenError";
import { UnauthorizedError } from "../../../common/errors/UnauthorizedError";
import { compareValue } from "../../../common/utils/bcrypt";
import { DUMMY_PASSWORD_HASH } from "../../../common/constants/constants";
import {
  generateAccessToken,
  generateRefreshToken,
} from "../../../common/utils/jwt";
import { mapCompanyAdminLoginResponse } from "../mappers/companyAdmin.mapper";
import { mapCompanyAdminProfile } from "../mappers/companyAdmin.mapper";
import type { CompanyAdminAuthResponse, CompanyAdminProfileResponse } from "../mappers/companyAdmin.mapper.interface";
import { CompanyAdminLoginInput } from "../validators/companyAdmin.validation";

import {
  companyAdminRepository,
} from "../repositories/companyAdmin.repository";
import { ICompanyAdminRepository } from "../repositories/companyAdmin.repository.interface";
import { verifyRefreshToken } from "../../../common/utils/jwt";
import { JwtMessage } from "../../../common/constants/messages";
import { CompanyAdminMessage } from "../../../common/constants/messages";
import { NotFoundError } from "../../../common/errors/NotFoundError";

export interface CompanyAdminAuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface ICompanyAdminService {
  login(payload: CompanyAdminLoginInput): Promise<CompanyAdminAuthResponse>;
  refreshToken(refreshToken: string): Promise<CompanyAdminAuthTokens>;
  getProfile(adminId: string): Promise<CompanyAdminProfileResponse>;
}

class CompanyAdminService implements ICompanyAdminService {
  constructor(private readonly repository: ICompanyAdminRepository) {}

  async login(
    payload: CompanyAdminLoginInput
  ): Promise<CompanyAdminAuthResponse> {
    const admin = await this.repository.findByEmailWithPassword(payload.email);
    const passwordHash = admin?.password ?? DUMMY_PASSWORD_HASH;
    const passwordMatches = await compareValue(payload.password, passwordHash);

    if (!admin || !passwordMatches) {
      throw new UnauthorizedError(CompanyAdminMessage.INVALID_CREDENTIALS);
    }

    if (!admin.isActive) {
      throw new ForbiddenError(CompanyAdminMessage.ACCOUNT_INACTIVE);
    }

    const tokenPayload = {
      id: admin._id.toString(),
      actorType: ActorType.COMPANY_ADMIN,
      tokenVersion: admin.tokenVersion ?? 0,
    };

    void this.repository.updateLastLogin(admin._id.toString(), new Date());

    return mapCompanyAdminLoginResponse({
      accessToken: generateAccessToken(tokenPayload),
      refreshToken: generateRefreshToken(tokenPayload),
      user: admin,
    });
  }

  async refreshToken(refreshToken: string): Promise<CompanyAdminAuthTokens> {
    const payload = verifyRefreshToken(refreshToken);

    if (payload.actorType !== ActorType.COMPANY_ADMIN) {
      throw new UnauthorizedError(JwtMessage.INVALID_REFRESH_TOKEN);
    }

    const admin = await this.repository.findById(payload.id);

    if (
      !admin ||
      !admin.isActive ||
      (payload.tokenVersion ?? 0) !== (admin.tokenVersion ?? 0)
    ) {
      throw new UnauthorizedError(JwtMessage.INVALID_REFRESH_TOKEN);
    }

    const tokenPayload = {
      id: admin._id.toString(),
      actorType: ActorType.COMPANY_ADMIN,
      tokenVersion: admin.tokenVersion ?? 0,
    };

    return {
      accessToken: generateAccessToken(tokenPayload),
      refreshToken: generateRefreshToken(tokenPayload),
    };
  }

  async getProfile(adminId: string): Promise<CompanyAdminProfileResponse> {
    const admin = await this.repository.findById(adminId);

    if (!admin) {
      throw new NotFoundError(CompanyAdminMessage.NOT_FOUND);
    }

    return mapCompanyAdminProfile(admin);
  }

}

export const companyAdminService = new CompanyAdminService(
  companyAdminRepository
);
