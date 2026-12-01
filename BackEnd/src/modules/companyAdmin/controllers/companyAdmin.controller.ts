import { Request, Response } from "express";

import {
  accessTokenCookieOptions,
  refreshTokenCookieOptions,
} from "../../../common/utils/cookies";
import {
  companyAdminService,
} from "../services/companyAdmin.service";
import { ICompanyAdminController } from "./companyAdmin.controller.interface";
import { ICompanyAdminService } from "../services/companyAdmin.service";
import { HttpStatus } from "../../../common/constants/httpstatus";
import { UnauthorizedError } from "../../../common/errors/UnauthorizedError";
import { JwtMessage } from "../../../common/constants/messages";
import { successResponse } from "../../../common/utils/apiResponse";
import { CompanyAdminMessage } from "../../../common/constants/messages";



class CompanyAdminController implements ICompanyAdminController {
  constructor(private readonly service: ICompanyAdminService) {}

  async login(req: Request, res: Response,): Promise<void> {
   
      const response = await this.service.login(req.body);

      res
        .cookie("accessToken", response.accessToken, accessTokenCookieOptions)
        .cookie("refreshToken", response.refreshToken, refreshTokenCookieOptions)
        .status(HttpStatus.OK)
        .json(successResponse({ message: response.message, user: response.user }, response.message));
  
  }

  async refreshToken(req: Request, res: Response): Promise<void> {
    const refreshToken = req.cookies.refreshToken;

    if (!refreshToken) {
      throw new UnauthorizedError(JwtMessage.REFRESH_TOKEN_REQUIRED);
    }

    const tokens = await this.service.refreshToken(refreshToken);

    res
      .cookie("accessToken", tokens.accessToken, accessTokenCookieOptions)
      .cookie("refreshToken", tokens.refreshToken, refreshTokenCookieOptions)
      .status(HttpStatus.OK)
      .json(successResponse({ message: JwtMessage.Token_REFRESHED }, JwtMessage.Token_REFRESHED));
  }

  async logout(_req: Request, res: Response): Promise<void> {
   
      res.clearCookie("accessToken").clearCookie("refreshToken").status(HttpStatus.OK).json(
        successResponse({ message: CompanyAdminMessage.LOGOUT_SUCCESS }, CompanyAdminMessage.LOGOUT_SUCCESS)
      );
    
  }

  async getProfile(req: Request, res: Response): Promise<void> {
    if (!req.user?.id) {
      throw new UnauthorizedError(JwtMessage.AUTHENTICATION_REQUIRED);
    }

    const profile = await this.service.getProfile(req.user.id);
    res.status(HttpStatus.OK).json(successResponse({ user: profile }));
  }
}

export const companyAdminController = new CompanyAdminController(companyAdminService);
