import { useState } from "react";
import { Bell, HelpCircle, Menu, User } from "lucide-react";

interface CompanyAdminHeaderProps {
  adminName: string;
  adminRole?: string;
  profilePhoto?: string;
  onToggleMobile: () => void;
  onOpenProfile?: () => void;
}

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

export function CompanyAdminHeader({
  adminName,
  adminRole,
  profilePhoto,
  onToggleMobile,
  onOpenProfile,
}: CompanyAdminHeaderProps) {
  const [failedPhotoUrl, setFailedPhotoUrl] = useState<string | null>(null);
  const photoUrl = profilePhoto?.trim() || "";
  const showPhoto = Boolean(photoUrl) && failedPhotoUrl !== photoUrl;

  return (
    <header className="h-16 px-4 sm:px-8 border-b border-slate-200/80 bg-white/70 backdrop-blur-md flex items-center justify-between sticky top-0 z-30">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onToggleMobile}
          className="md:hidden p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors"
          aria-label="Open navigation menu"
        >
          <Menu size={20} />
        </button>

        <div className="md:hidden text-lg font-black tracking-tight select-none">
          <span className="text-[#0f172a]">Fin</span>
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
          className="p-2 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-100/80 transition-colors"
          aria-label="Help and support"
        >
          <HelpCircle size={18} />
        </button>

        <button
          type="button"
          onClick={onOpenProfile}
          className="flex items-center gap-3 pl-2 sm:pl-3 pr-1.5 py-1 rounded-xl border-l border-slate-200 hover:bg-slate-100/70 transition-colors cursor-pointer"
          aria-label="View profile and company details"
          title="View Profile & Company Details"
        >
          <div className="hidden sm:flex flex-col text-right">
            <span className="text-xs sm:text-sm font-bold text-slate-900 leading-tight">
              {adminName || "Company Admin"}
            </span>
            <span className="text-[11px] text-slate-400 font-medium leading-tight">
              {adminRole || "Profile"}
            </span>
          </div>

          {showPhoto ? (
            <div className="w-9 h-9 rounded-full ring-2 ring-slate-100 overflow-hidden bg-slate-100 shrink-0">
              <img
                src={photoUrl}
                alt={adminName || "Company Admin"}
                className="w-full h-full object-cover"
                onError={() => setFailedPhotoUrl(photoUrl)}
              />
            </div>
          ) : (
            <div className="w-9 h-9 rounded-full ring-2 ring-slate-100 bg-indigo-50 text-[#635BFF] flex items-center justify-center text-xs font-extrabold shrink-0">
              {getInitials(adminName) || <User size={16} />}
            </div>
          )}
        </button>
      </div>
    </header>
  );
}
