import { Router } from "express";

import { validateMiddleware } from "../../../common/middlewares/validate.middleware";
import { companyAdminController } from "../controllers/companyAdmin.controller";
import { companyAdminLoginSchema } from "../validators/companyAdmin.validation";
import { authMiddleware } from "../../../common/middlewares/auth.middleware";
import { roleMiddleware } from "../../../common/middlewares/role.middleware";
import { ActorType } from "../../../common/types";

const companyAdminRouter = Router();

companyAdminRouter.get(
  "/me",
  authMiddleware,
  roleMiddleware(ActorType.COMPANY_ADMIN),
  companyAdminController.getProfile.bind(companyAdminController)
);

companyAdminRouter.post(
  "/login",
  validateMiddleware({ body: companyAdminLoginSchema }),
  companyAdminController.login.bind(companyAdminController)
);

companyAdminRouter.post(
  "/refresh-token",
  companyAdminController.refreshToken.bind(companyAdminController)
);

companyAdminRouter.post(
  "/logout",
  companyAdminController.logout.bind(companyAdminController)
);

export default companyAdminRouter;
