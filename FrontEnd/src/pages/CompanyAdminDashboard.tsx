import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import {
  LayoutDashboard,
  Users,
  Network,
  ArrowLeftRight,
  FileBarChart,
  TrendingUp,
  Sparkles,
  FileCheck,
  Tag,
  Settings,
  UserCircle2,
  type LucideIcon,
} from "lucide-react";

import { useAuthStore } from "../store/authStore";
import { companyAdminApi } from "../services/companyAdminApi";
import { getMyCompany } from "../services/companyApi";
import { CompanyAdminSidebar } from "../components/organisms/companyAdmin/CompanyAdminSidebar";
import { CompanyAdminHeader } from "../components/organisms/companyAdmin/CompanyAdminHeader";
import { AccountantsManager } from "../components/organisms/companyAdmin/AccountantsManager";
import { ProfileOverviewCard } from "../components/organisms/profile/ProfileOverviewCard";
import { CompanyDetailsCard } from "../components/organisms/profile/CompanyDetailsCard";
import type { CompanyAdminNavItemId } from "../types/companyAdminNavigation";

const NAV_ITEM_DETAILS: Record<
  CompanyAdminNavItemId,
  { label: string; icon: LucideIcon; description: string }
> = {
  dashboard: {
    label: "Dashboard",
    icon: LayoutDashboard,
    description: "Monitor real-time company finances, transactions, and platform activities.",
  },
  accountants: {
    label: "Accountants",
    icon: Users,
    description: "Manage internal accounting team members, assignments, and permissions.",
  },
  categories: {
    label: "Categories",
    icon: Network,
    description: "Organize ledger charts of accounts, expense categories, and cost centers.",
  },
  transactions: {
    label: "Transactions",
    icon: ArrowLeftRight,
    description: "Review incoming and outgoing company cash flows, invoices, and expenses.",
  },
  reports: {
    label: "Reports",
    icon: FileBarChart,
    description: "Generate and export audited financial statements, P&L, and balance sheets.",
  },
  forecasting: {
    label: "Forecasting",
    icon: TrendingUp,
    description: "Predict future financial trends, burn rates, and quarterly revenues.",
  },
  "ai-insights": {
    label: "AI Insights",
    icon: Sparkles,
    description: "Leverage automated intelligence recommendations and anomaly detections.",
  },
  claims: {
    label: "Claims",
    icon: FileCheck,
    description: "Track and approve employee reimbursement claims, travel, and allowances.",
  },
  subscription: {
    label: "Subscription",
    icon: Tag,
    description: "Manage enterprise plan tiers, licenses, billing cycles, and payment methods.",
  },
  profile: {
    label: "Profile",
    icon: UserCircle2,
    description: "View your company administrator profile and registered organization details.",
  },
  settings: {
    label: "Settings",
    icon: Settings,
    description: "Configure portal security policies, enterprise notifications, and integrations.",
  },
};

export const CompanyAdminDashboard = () => {
  const navigate = useNavigate();
  const companyAdmin = useAuthStore((state) => state.companyAdmin);
  const logoutCompanyAdmin = useAuthStore((state) => state.logoutCompanyAdmin);

  const [activeItem, setActiveItem] =
    useState<CompanyAdminNavItemId>("dashboard");
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const profileQuery = useQuery({
    queryKey: ["company-admin-profile", companyAdmin?.id],
    queryFn: companyAdminApi.getProfile,
    enabled: Boolean(companyAdmin?.id),
  });

  const companyQuery = useQuery({
    queryKey: ["company-admin-company", companyAdmin?.id],
    queryFn: getMyCompany,
    enabled: activeItem === "profile" && Boolean(companyAdmin?.id),
  });

  const handleLogout = async () => {
    try {
      await companyAdminApi.logout();
    } catch (err) {
      console.error("Logout failed:", err);
    } finally {
      logoutCompanyAdmin();
      navigate("/login");
    }
  };

  const currentNav = NAV_ITEM_DETAILS[activeItem];
  const CurrentIcon = currentNav.icon;
  const profile = profileQuery.data?.user;

  return (
    <div className="min-h-screen bg-[#F4F6FA] flex text-slate-900 font-sans antialiased">
      <CompanyAdminSidebar
        activeItem={activeItem}
        onSelect={(id) => setActiveItem(id)}
        onLogout={handleLogout}
        isMobileOpen={isMobileOpen}
        onCloseMobile={() => setIsMobileOpen(false)}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <CompanyAdminHeader
          adminName={profile?.fullName || companyAdmin?.fullName || ""}
          adminRole={profile?.role || companyAdmin?.role || ""}
          profilePhoto={profile?.profilePhoto}
          onToggleMobile={() => setIsMobileOpen((prev) => !prev)}
          onOpenProfile={() => setActiveItem("profile")}
        />

        {activeItem === "accountants" ? (
          <main className="flex-1 p-4 sm:p-8 lg:p-10 overflow-y-auto">
            <AccountantsManager />
          </main>
        ) : activeItem === "profile" ? (
          <main className="flex-1 p-4 sm:p-8 lg:p-10 overflow-y-auto">
            <div className="w-full max-w-6xl mx-auto space-y-6">
              <div>
                <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                  Profile & Company Details
                </h1>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  Review your administrator account information and registered company profile.
                </p>
              </div>

              <ProfileOverviewCard
                title="My Profile"
                subtitle="Your authenticated company administrator account details."
                portalLabel={
                  profile?.role
                    ? `Company ${profile.role}`
                    : companyAdmin?.role
                      ? `Company ${companyAdmin.role}`
                      : "Company Admin"
                }
                profile={profile}
                isLoading={profileQuery.isLoading}
                isFetching={profileQuery.isFetching}
                isError={profileQuery.isError}
                errorMessage={
                  profileQuery.error instanceof Error
                    ? profileQuery.error.message
                    : undefined
                }
                onRetry={() => {
                  void profileQuery.refetch();
                }}
              />

              <CompanyDetailsCard
                company={companyQuery.data}
                isLoading={companyQuery.isLoading}
                isFetching={companyQuery.isFetching}
                isError={companyQuery.isError}
                errorMessage={
                  companyQuery.error instanceof Error
                    ? companyQuery.error.message
                    : undefined
                }
                onRetry={() => {
                  void companyQuery.refetch();
                }}
              />
            </div>
          </main>
        ) : (
          <main className="flex-1 flex items-center justify-center p-6 sm:p-10">
            <div className="w-full max-w-xl bg-white rounded-2xl border border-slate-200/80 shadow-[0_4px_24px_rgba(15,23,42,0.05)] p-8 sm:p-12 text-center">
              <div className="w-16 h-16 rounded-2xl bg-indigo-50 text-[#635BFF] flex items-center justify-center mx-auto mb-5 shadow-sm">
                <CurrentIcon size={28} className="stroke-[2.2]" />
              </div>

              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-2">
                Welcome to {currentNav.label}
              </h1>

              <p className="text-sm text-slate-500 max-w-md mx-auto leading-relaxed mb-6">
                {currentNav.description}
              </p>

              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-50 border border-slate-200/60 text-xs font-medium text-slate-600">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                <span>
                  Enterprise Portal &bull;{" "}
                  <strong className="text-slate-800">
                    {profile?.fullName || companyAdmin?.fullName || "Company Administrator"}
                  </strong>
                </span>
              </div>
            </div>
          </main>
        )}
      </div>
    </div>
  );
};
