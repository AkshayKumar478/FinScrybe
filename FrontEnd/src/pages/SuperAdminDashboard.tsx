import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import {
  LayoutDashboard,
  Building2,
  CreditCard,
  BarChart3,
  FileText,
  LogOut,
  Bell,
  Settings,
  UserCircle2,
  ChevronDown,
  Menu,
  X,
  User,
} from "lucide-react";

import { useAuthStore } from "../store/authStore";
import { adminApi } from "../services/adminApi";
import { ProfileOverviewCard } from "../components/organisms/profile/ProfileOverviewCard";

const tabLabels: Record<string, string> = {
  dashboard: "Dashboard",
  companies: "Companies",
  subscriptions: "Subscriptions",
  reports: "Platform Reports",
  claims: "Claims",
  profile: "Profile",
};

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

export function SuperAdminDashboard() {
  const navigate = useNavigate();
  const superAdmin = useAuthStore((state) => state.superAdmin);
  const logoutSuperAdmin = useAuthStore((state) => state.logoutSuperAdmin);
  const [activeTab, setActiveTab] = useState<string>("dashboard");
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [failedPhotoUrl, setFailedPhotoUrl] = useState<string | null>(null);

  const profileQuery = useQuery({
    queryKey: ["super-admin-profile", superAdmin?.id],
    queryFn: adminApi.getCurrentSuperAdmin,
    enabled: Boolean(superAdmin?.id),
    staleTime: 60_000,
  });

  const profile = profileQuery.data?.user;
  const displayName = profile?.fullName || superAdmin?.fullName || "";
  const photoUrl = profile?.profilePhoto?.trim() || superAdmin?.profilePhoto?.trim() || "";
  const showPhoto = Boolean(photoUrl) && failedPhotoUrl !== photoUrl;

  const handleSelectTab = (tabId: string) => {
    setProfileMenuOpen(false);
    setIsMobileOpen(false);

    if (tabId === "logout") {
      void adminApi
        .logoutSuperAdmin()
        .catch((error) => {
          console.error("Failed to clear admin session cookies:", error);
        })
        .finally(() => {
          logoutSuperAdmin();
          navigate("/admin/login");
        });
    } else {
      setActiveTab(tabId);
    }
  };

  const renderSidebarContent = () => (
    <>
      <div>
        <div className="mb-8 pl-2 flex items-center justify-between">
          <div>
            <div className="text-xl font-black tracking-tight flex items-center">
              <span>Fin</span>
              <span className="text-[#635BFF]">Scrybe</span>
            </div>
            <div className="text-[10px] font-bold text-slate-400 mt-1 uppercase tracking-wider">
              Super Admin
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsMobileOpen(false)}
            className="md:hidden p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            aria-label="Close navigation"
          >
            <X size={20} />
          </button>
        </div>

        <ul className="space-y-1">
          {[
            { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
            { id: "companies", label: "Companies", icon: Building2 },
            { id: "subscriptions", label: "Subscriptions", icon: CreditCard },
            { id: "reports", label: "Platform Reports", icon: BarChart3 },
            { id: "claims", label: "Claims", icon: FileText },
          ].map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => handleSelectTab(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                    isActive
                      ? "bg-[#635BFF] text-white shadow-sm"
                      : "text-slate-400 hover:bg-slate-800 hover:text-white"
                  }`}
                >
                  <Icon size={18} />
                  <span>{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="pt-4 border-t border-slate-700/60 space-y-1">
        <button
          type="button"
          onClick={() => handleSelectTab("profile")}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
            activeTab === "profile"
              ? "bg-[#635BFF] text-white shadow-sm"
              : "text-slate-400 hover:bg-slate-800 hover:text-white"
          }`}
        >
          <UserCircle2 size={18} />
          <span>Profile</span>
        </button>

        <button
          type="button"
          onClick={() => handleSelectTab("logout")}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-slate-400 hover:bg-slate-800 hover:text-rose-400 transition-all cursor-pointer"
        >
          <LogOut size={18} />
          <span>Logout</span>
        </button>
      </div>
    </>
  );

  return (
    <div className="min-h-screen flex bg-[#f8fafc] font-sans antialiased text-[#111827]">
      <aside className="hidden md:flex w-64 bg-[#1e293b] text-white flex-col justify-between flex-shrink-0 p-6 border-r border-slate-200 select-none">
        {renderSidebarContent()}
      </aside>

      {isMobileOpen && (
        <div
          className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs z-40 md:hidden"
          onClick={() => setIsMobileOpen(false)}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 w-64 bg-[#1e293b] text-white z-50 flex flex-col justify-between p-6 shadow-2xl md:hidden transition-transform duration-300 ease-in-out select-none ${
          isMobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        aria-label="Mobile Navigation"
      >
        {renderSidebarContent()}
      </aside>

      <main className="flex-1 flex flex-col min-w-0">
        <header className="bg-white border-b border-slate-200 px-4 sm:px-8 py-4 flex justify-between items-center sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIsMobileOpen(true)}
              className="md:hidden p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors"
              aria-label="Open navigation menu"
            >
              <Menu size={20} />
            </button>

            <div className="text-slate-500 text-xs font-semibold truncate">
              {displayName ? `Welcome Back, ${displayName}` : "Super Admin Portal"}
            </div>
          </div>

          <div className="flex items-center gap-4 sm:gap-6">
            <div className="flex items-center gap-3 text-slate-400">
              <button
                type="button"
                onClick={() => alert("System alert status is normal.")}
                className="hover:text-slate-600 transition-colors relative"
                aria-label="Notifications"
              >
                <Bell size={20} />
                <span className="absolute top-0 right-0 w-1.5 h-1.5 bg-rose-500 rounded-full"></span>
              </button>
              <button
                type="button"
                onClick={() => alert("Platform configurations dashboard.")}
                className="hover:text-slate-600 transition-colors"
                aria-label="Settings"
              >
                <Settings size={20} />
              </button>
            </div>

            <div className="h-6 w-px bg-slate-200"></div>

            <div className="relative">
              <button
                type="button"
                onClick={() => setProfileMenuOpen((prev) => !prev)}
                className="flex items-center gap-3 rounded-xl px-2 py-1 hover:bg-slate-50 transition-colors cursor-pointer"
                aria-label="Open profile menu"
              >
                {showPhoto ? (
                  <img
                    src={photoUrl}
                    onError={() => setFailedPhotoUrl(photoUrl)}
                    className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-slate-200 object-cover"
                    alt={displayName || "Super Admin"}
                  />
                ) : (
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-indigo-50 text-[#635BFF] border border-indigo-100 flex items-center justify-center text-xs font-extrabold">
                    {getInitials(displayName) || <User size={16} />}
                  </div>
                )}

                <div className="hidden sm:block text-left">
                  <h2 className="text-sm font-extrabold text-slate-900 leading-tight">
                    {displayName || "Super Admin"}
                  </h2>
                  <span className="text-[10px] font-bold text-[#635BFF] uppercase tracking-wider block mt-0.5">
                    Admin
                  </span>
                </div>
                <ChevronDown size={16} className="text-slate-400" />
              </button>

              {profileMenuOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-2xl border border-slate-200 shadow-lg py-1.5 z-40">
                  <button
                    type="button"
                    onClick={() => handleSelectTab("profile")}
                    className="w-full flex items-center gap-2.5 px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-[#635BFF] transition-colors cursor-pointer"
                  >
                    <UserCircle2 size={15} />
                    <span>Profile</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSelectTab("logout")}
                    className="w-full flex items-center gap-2.5 px-4 py-2.5 text-xs font-semibold text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                  >
                    <LogOut size={15} />
                    <span>Logout</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {activeTab === "profile" ? (
          <div className="flex-1 p-4 sm:p-8 overflow-y-auto">
            <div className="max-w-5xl mx-auto space-y-6">
              <div>
                <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                  Super Admin Profile
                </h1>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  View your platform administrator account details and security status.
                </p>
              </div>

              <ProfileOverviewCard
                title="Administrator Profile"
                subtitle="Authenticated profile information retrieved from the platform server."
                portalLabel="Super Admin"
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
            </div>
          </div>
        ) : (
          <div className="flex-1 p-6 sm:p-8 overflow-y-auto">
            <div className="flex items-center justify-center h-full">
              <div className="bg-white border border-slate-200 rounded-3xl p-8 sm:p-12 shadow-sm text-center max-w-md w-full">
                <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mb-3">
                  Welcome to {tabLabels[activeTab] || activeTab}
                </h1>
                <p className="text-slate-500 font-semibold text-sm">
                  This is a placeholder page for the Super Admin{" "}
                  {tabLabels[activeTab] || activeTab} view.
                </p>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
export default SuperAdminDashboard;
