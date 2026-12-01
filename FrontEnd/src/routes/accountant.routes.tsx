import type { RouteObject } from "react-router-dom";
import { Navigate } from "react-router-dom";
import AuthGuard from "./guards/AuthGuard";
import { AccountantLoginPage } from "../pages/AccountantLoginPage";
import { AccountantAcceptInvitationPage } from "../pages/AccountantAcceptInvitationPage";
import { AccountantDashboardPage } from "../pages/AccountantDashboardPage";

export const accountantRoutes: RouteObject[] = [
  {
    path: "/accountant/accept-invitation",
    element: <AccountantAcceptInvitationPage />,
  },
  {
    path: "/accountant/login",
    element: (
      <AuthGuard type="accountant" mode="guest" redirectTo="/accountant/dashboard">
        <AccountantLoginPage />
      </AuthGuard>
    ),
  },
  {
    path: "/accountant/dashboard",
    element: (
      <AuthGuard type="accountant" mode="protected" redirectTo="/accountant/login">
        <AccountantDashboardPage />
      </AuthGuard>
    ),
  },
  {
    path: "/accountant",
    element: <Navigate to="/accountant/dashboard" replace />,
  },
];
