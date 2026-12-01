import { NextFunction, Request, Response } from "express";
import { HttpStatus }from '../../../common/constants/httpstatus'
import { UnauthorizedError } from "../../../common/errors/UnauthorizedError";
import { adminService } from "../services/admin.service";
import {IAdminService} from '../services/admin.service.interface'
import {
  accessTokenCookieOptions,
  refreshTokenCookieOptions,
} from "../../../common/utils/cookies";
import IAdminController from './admin.controller.Interface'
import {SuperAdminMessage,JwtMessage} from '../../../common/constants/messages'
import { jwt } from "zod";
import { successResponse } from "../../../common/utils/apiResponse";
class AdminController implements IAdminController {
  constructor(private readonly adminService: IAdminService) { 

  }
  async login(
    req: Request,
    res: Response,

  ): Promise<void> {

      const response = await this.adminService.login(req.body)
     res.cookie(
        "accessToken",
        response.accessToken,
        accessTokenCookieOptions
      )
      .cookie(
        "refreshToken",
        response.refreshToken,
        refreshTokenCookieOptions
      )
      .status(HttpStatus.OK)
      .json(successResponse({
        message: response.message,
        user: response.user,
      }, response.message));

   
  }

 async refreshToken(
  req: Request,
  res: Response,
): Promise<void> {

    const refreshToken = req.cookies.refreshToken;

    if (!refreshToken) {
      throw new UnauthorizedError(JwtMessage.REFRESH_TOKEN_REQUIRED);
    }

    const tokens = await this.adminService.refreshToken(refreshToken);

    res
      .cookie(
        "accessToken",
        tokens.accessToken,
        accessTokenCookieOptions
      )
      .cookie(
        "refreshToken",
        tokens.refreshToken,
        refreshTokenCookieOptions
      )
      .status(HttpStatus.OK)
      .json(successResponse({
        message: JwtMessage.Token_REFRESHED,
      }, JwtMessage.Token_REFRESHED));

 }
  async logout(
  _req: Request,
  res: Response,
): Promise<void> {

    res
      .clearCookie("accessToken")
      .clearCookie("refreshToken")
      .status(HttpStatus.OK)
      .json(successResponse({
        message: SuperAdminMessage.LOGOUT_SUCCESS,
      }, SuperAdminMessage.LOGOUT_SUCCESS));
  
}

  async getCurrentAdmin(
    req: Request,
    res: Response,
  ): Promise<void> {

      if (!req.user?.id) {
        throw new UnauthorizedError(JwtMessage.AUTHENTICATION_REQUIRED);
      }

      const user = await this.adminService.getCurrentAdmin(req.user.id);
      res.status(HttpStatus.OK).json(successResponse({ user }));

  }
}

export const adminController = new AdminController(adminService);
 
