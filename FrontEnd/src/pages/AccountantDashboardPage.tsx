import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import {
  LayoutDashboard,
  FileText,
  Landmark,
  ArrowLeftRight,
  Wallet,
  Tags,
  FileCheck,
  Settings,
  LogOut,
  Bell,
  Menu,
  X,
  User,
  UserCircle2,
  ShieldCheck,
  Building,
  type LucideIcon,
} from "lucide-react";
import { useAuthStore } from "../store/authStore";
import { accountantApi } from "../services/accountantApi";
import { getMyCompany } from "../services/companyApi";
import { ProfileOverviewCard } from "../components/organisms/profile/ProfileOverviewCard";
import { CompanyDetailsCard } from "../components/organisms/profile/CompanyDetailsCard";

interface AccountantNavItem {
  id: string;
  label: string;
  icon: LucideIcon;
  description: string;
}

const ACCOUNTANT_MAIN_NAV: AccountantNavItem[] = [
  {
    id: "dashboard",
    label: "Dashboard",
    icon: LayoutDashboard,
    description: "Monitor operational financial activities and organizational health.",
  },
  {
    id: "invoices",
    label: "Invoices",
    icon: FileText,
    description: "Process, audit, and reconcile client and vendor invoices.",
  },
  {
    id: "bank-statements",
    label: "Bank Statements",
    icon: Landmark,
    description: "Reconcile corporate bank statement balances and entries.",
  },
  {
    id: "transactions",
    label: "Transactions",
    icon: ArrowLeftRight,
    description: "Record, classify, and verify all ledger transactions.",
  },
  {
    id: "payroll",
    label: "Payroll",
    icon: Wallet,
    description: "Manage monthly staff salaries, pay slips, and disbursement batches.",
  },
  {
    id: "categories",
    label: "Categories",
    icon: Tags,
    description: "Manage expense categorization rules and accounting codes.",
  },
  {
    id: "claims",
    label: "Claims",
    icon: FileCheck,
    description: "Review employee reimbursement requests, travel, and claims.",
  },
];

function getInitials(name: string | undefined): string {
  if (!name) {
    return "";
  }
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) {
    return "";
  }
  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase();
  }
  return `${parts[0].charAt(0)}${parts[parts.length - 1].charAt(0)}`.toUpperCase();
}

export function AccountantDashboardPage() {
  const navigate = useNavigate();
  const accountant = useAuthStore((state) => state.accountant);
  const logoutAccountant = useAuthStore((state) => state.logoutAccountant);

  const [activeItemId, setActiveItemId] = useState<string>("dashboard");
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [failedPhotoUrl, setFailedPhotoUrl] = useState<string | null>(null);

  const profileQuery = useQuery({
    queryKey: ["accountant-profile", accountant?.id],
    queryFn: accountantApi.getProfile,
    enabled: Boolean(accountant?.id),
  });

  const companyQuery = useQuery({
    queryKey: ["accountant-company", accountant?.id],
    queryFn: getMyCompany,
    enabled: activeItemId === "profile" && Boolean(accountant?.id),
  });

  const profile = profileQuery.data?.user;
  const displayName = profile?.fullName || accountant?.fullName || "";
  const displayDepartment = profile?.department || accountant?.department || "";
  const displayEmail = profile?.email || accountant?.email || "";
  const photoUrl = profile?.profilePhoto?.trim() || "";
  const showPhoto = Boolean(photoUrl) && failedPhotoUrl !== photoUrl;

  const handleLogout = async () => {
    setIsLoggingOut(true);
    try {
      await accountantApi.logout();
    } catch (err) {
      console.error("Accountant logout error:", err);
    } finally {
      logoutAccountant();
      navigate("/accountant/login", { replace: true });
    }
  };

  const activeItem =
    ACCOUNTANT_MAIN_NAV.find((item) => item.id === activeItemId) ||
    (activeItemId === "settings"
      ? {
          id: "settings",
          label: "Settings",
          icon: Settings,
          description: "Configure workspace settings and preferences.",
        }
      : activeItemId === "profile"
        ? {
            id: "profile",
            label: "Profile",
            icon: UserCircle2,
            description: "View your accountant profile details and security status.",
          }
        : ACCOUNTANT_MAIN_NAV[0]);

  const CurrentIcon = activeItem.icon;

  const renderNav = () => (
    <div className="flex flex-col flex-1 justify-between p-4 overflow-y-auto">
      <div>
        <div className="px-3 pt-2 pb-6 flex items-center justify-between">
          <div>
            <div className="text-2xl font-black tracking-tight select-none">
              <span className="text-[#0B132B] md:text-white">Fin</span>
              <span className="text-[#635BFF]">Scrybe</span>
            </div>
            <p className="text-[10px] font-semibold tracking-widest text-slate-400 uppercase mt-0.5">
              Financial Intelligence
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsMobileOpen(false)}
            className="md:hidden p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
            aria-label="Close navigation"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="space-y-1" aria-label="Accountant Navigation">
          {ACCOUNTANT_MAIN_NAV.map((item) => {
            const Icon = item.icon;
            const isActive = activeItemId === item.id;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveItemId(item.id);
                  setIsMobileOpen(false);
                }}
                className={`w-full flex items-center gap-3.5 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all text-left cursor-pointer ${
                  isActive
                    ? "bg-[#635BFF] text-white shadow-[0_2px_10px_rgba(99,91,255,0.35)] font-semibold"
                    : "text-slate-400 hover:text-slate-200 hover:bg-white/[0.06]"
                }`}
              >
                <Icon size={18} className="shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      <div className="pt-4 border-t border-slate-800 space-y-1">
        <button
          type="button"
          onClick={() => {
            setActiveItemId("profile");
            setIsMobileOpen(false);
          }}
          className={`w-full flex items-center gap-3.5 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all text-left cursor-pointer ${
            activeItemId === "profile"
              ? "bg-[#635BFF] text-white shadow-[0_2px_10px_rgba(99,91,255,0.35)] font-semibold"
              : "text-slate-400 hover:text-slate-200 hover:bg-white/[0.06]"
          }`}
        >
          <UserCircle2 size={18} className="shrink-0" />
          <span>Profile</span>
        </button>

        <button
          type="button"
          onClick={() => {
            setActiveItemId("settings");
            setIsMobileOpen(false);
          }}
          className={`w-full flex items-center gap-3.5 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all text-left cursor-pointer ${
            activeItemId === "settings"
              ? "bg-[#635BFF] text-white shadow-[0_2px_10px_rgba(99,91,255,0.35)] font-semibold"
              : "text-slate-400 hover:text-slate-200 hover:bg-white/[0.06]"
          }`}
        >
          <Settings size={18} className="shrink-0" />
          <span>Settings</span>
        </button>

        <button
          type="button"
          onClick={handleLogout}
          disabled={isLoggingOut}
          className="w-full flex items-center gap-3.5 px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-400 hover:text-rose-300 hover:bg-rose-500/10 transition-all text-left cursor-pointer disabled:opacity-50"
        >
          <LogOut size={18} className="shrink-0" />
          <span>{isLoggingOut ? "Logging out..." : "Logout"}</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F4F6FA] flex text-slate-900 font-sans antialiased">
      <aside className="hidden md:flex w-64 bg-[#0B132B] flex-col shrink-0 min-h-screen border-r border-slate-900 select-none">
        {renderNav()}
      </aside>

      {isMobileOpen && (
        <div
          className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs z-40 md:hidden"
          onClick={() => setIsMobileOpen(false)}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 w-64 bg-[#0B132B] z-50 flex flex-col shadow-2xl md:hidden transition-transform duration-300 ease-in-out select-none ${
          isMobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        aria-label="Mobile Navigation"
      >
        {renderNav()}
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 px-4 sm:px-8 border-b border-slate-200/80 bg-white/70 backdrop-blur-md flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIsMobileOpen(true)}
              className="md:hidden p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors"
              aria-label="Open menu"
            >
              <Menu size={20} />
            </button>

            <div className="md:hidden text-lg font-black tracking-tight select-none">
              <span className="text-[#0B132B]">Fin</span>
              <span className="text-[#635BFF]">Scrybe</span>
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-4 ml-auto">
            <button
              type="button"
              className="relative p-2 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-100/80 transition-colors"
              aria-label="Notifications"
            >
              <Bell size={18} />
              <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[#635BFF]" />
            </button>

            <button
              type="button"
              onClick={() => setActiveItemId("profile")}
              className="flex items-center gap-3 pl-2 sm:pl-3 pr-1.5 py-1 rounded-xl border-l border-slate-200 hover:bg-slate-100/70 transition-colors cursor-pointer"
              aria-label="View accountant profile"
              title="View Profile"
            >
              <div className="hidden sm:flex flex-col text-right">
                <span className="text-xs sm:text-sm font-bold text-slate-900 leading-tight">
                  {displayName || "Accountant"}
                </span>
                <span className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider">
                  {displayDepartment || "Profile"}
                </span>
              </div>

              {showPhoto ? (
                <img
                  src={photoUrl}
                  alt={displayName || "Accountant Profile"}
                  onError={() => setFailedPhotoUrl(photoUrl)}
                  className="w-9 h-9 rounded-full ring-2 ring-slate-100 object-cover shadow-xs"
                />
              ) : (
                <div className="w-9 h-9 rounded-full ring-2 ring-slate-100 bg-indigo-50 text-[#635BFF] flex items-center justify-center text-xs font-extrabold shadow-xs">
                  {getInitials(displayName) || <User size={16} />}
                </div>
              )}
            </button>
          </div>
        </header>

        {activeItemId === "profile" ? (
          <main className="flex-1 p-4 sm:p-8 lg:p-10 overflow-y-auto">
            <div className="w-full max-w-5xl mx-auto space-y-6">
              <div>
                <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                  Accountant Profile
                </h1>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  View your account information, department assignment, and security settings.
                </p>
              </div>

              <ProfileOverviewCard
                title="My Profile"
                subtitle="Authenticated profile details retrieved from the server."
                portalLabel="Accountant"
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
                variant="basic"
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
            <div className="w-full max-w-xl bg-white rounded-3xl border border-slate-200/80 shadow-[0_4px_24px_rgba(15,23,42,0.05)] p-8 sm:p-12 text-center">
              <div className="w-16 h-16 rounded-2xl bg-indigo-50 text-[#635BFF] flex items-center justify-center mx-auto mb-5 shadow-xs">
                <CurrentIcon size={28} className="stroke-[2.2]" />
              </div>

              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-2">
                Welcome to {activeItem.label}
              </h1>

              <p className="text-sm text-slate-500 max-w-md mx-auto leading-relaxed mb-6">
                {activeItem.description}
              </p>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/70 max-w-md mx-auto mb-6 text-left space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-500 flex items-center gap-1.5">
                    <User size={13} className="text-slate-400" />
                    Accountant:
                  </span>
                  <span className="font-bold text-slate-900">
                    {displayName || "Authenticated Accountant"}
                  </span>
                </div>

                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-500 flex items-center gap-1.5">
                    <ShieldCheck size={13} className="text-emerald-500" />
                    Email:
                  </span>
                  <span className="font-semibold text-slate-700">
                    {displayEmail || "—"}
                  </span>
                </div>

                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-500 flex items-center gap-1.5">
                    <Building size={13} className="text-slate-400" />
                    Department:
                  </span>
                  <span className="font-semibold text-indigo-600">
                    {displayDepartment || "—"}
                  </span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={handleLogout}
                  disabled={isLoggingOut}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl border border-slate-200 hover:border-rose-200 hover:bg-rose-50 text-slate-700 hover:text-rose-600 text-xs font-semibold transition cursor-pointer disabled:opacity-50"
                >
                  <LogOut size={14} />
                  <span>{isLoggingOut ? "Signing out..." : "Logout"}</span>
                </button>
              </div>
            </div>
          </main>
        )}
      </div>
    </div>
  );
}
