import type { Request, Response } from "express";

export interface IPasswordRecoveryController {
  requestPasswordReset(req: Request, res: Response): Promise<void>;
  resetPassword(req: Request, res: Response): Promise<void>;
}
