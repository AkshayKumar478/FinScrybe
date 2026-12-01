import { useState } from "react";
import {
  AlertCircle,
  Briefcase,
  Calendar,
  Camera,
  Clock,
  Loader2,
  Lock,
  Mail,
  Phone,
  RotateCw,
  ShieldCheck,
  User,
} from "lucide-react";

export interface ProfileOverviewData {
  id: string;
  fullName: string;
  email: string;
  phoneNumber?: string;
  profilePhoto?: string;
  lastLogin?: string | Date | null;
  createdAt?: string | Date;
  updatedAt?: string | Date;
  role?: string;
  department?: string;
}

interface ProfileOverviewCardProps {
  title: string;
  subtitle: string;
  portalLabel: string;
  profile?: ProfileOverviewData | null;
  isLoading: boolean;
  isFetching?: boolean;
  isError: boolean;
  errorMessage?: string;
  onRetry: () => void;
}

function formatDateTime(value: string | Date | undefined | null): string {
  if (!value) {
    return "Not available";
  }

  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) {
    return String(value);
  }

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(parsed);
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

export function ProfileOverviewCard({
  title,
  subtitle,
  portalLabel,
  profile,
  isLoading,
  isFetching = false,
  isError,
  errorMessage,
  onRetry,
}: ProfileOverviewCardProps) {
  const [failedPhotoUrl, setFailedPhotoUrl] = useState<string | null>(null);
  const photoUrl = profile?.profilePhoto?.trim() || "";
  const showPhoto = Boolean(photoUrl) && failedPhotoUrl !== photoUrl;
  const initials = getInitials(profile?.fullName);

  return (
    <section className="bg-white rounded-2xl border border-slate-200/80 shadow-[0_4px_24px_rgba(15,23,42,0.05)] overflow-hidden">
      <div className="px-6 py-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2.5 flex-wrap">
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight">
              {title}
            </h2>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-indigo-50 text-[#635BFF] text-xs font-semibold border border-indigo-100">
              <ShieldCheck size={12} />
              {portalLabel}
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">{subtitle}</p>
        </div>

        <button
          type="button"
          onClick={onRetry}
          disabled={isLoading || isFetching}
          className="self-start sm:self-auto inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-600 hover:text-[#635BFF] transition-colors disabled:opacity-50 cursor-pointer"
        >
          <RotateCw size={13} className={isFetching ? "animate-spin" : ""} />
          <span>Refresh</span>
        </button>
      </div>

      {isLoading && (
        <div className="p-12 text-center flex flex-col items-center justify-center">
          <Loader2 size={32} className="text-[#635BFF] animate-spin mb-3" />
          <p className="text-sm font-semibold text-slate-700">
            Loading profile...
          </p>
          <p className="text-xs text-slate-400 mt-1">
            Fetching your account details from the server.
          </p>
        </div>
      )}

      {!isLoading && isError && (
        <div className="p-8 sm:p-10 text-center">
          <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center mx-auto mb-3">
            <AlertCircle size={22} />
          </div>
          <h3 className="text-sm font-bold text-slate-900 mb-1">
            Unable to load profile
          </h3>
          <p className="text-xs text-slate-500 max-w-md mx-auto mb-4">
            {errorMessage || "An error occurred while loading your profile details."}
          </p>
          <button
            type="button"
            onClick={onRetry}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#635BFF] hover:bg-[#5248E5] text-white text-xs font-semibold shadow-xs transition cursor-pointer"
          >
            <RotateCw size={13} />
            <span>Retry</span>
          </button>
        </div>
      )}

      {!isLoading && !isError && !profile && (
        <div className="p-8 sm:p-10 text-center">
          <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-3">
            <User size={22} />
          </div>
          <h3 className="text-sm font-bold text-slate-900 mb-1">
            Profile unavailable
          </h3>
          <p className="text-xs text-slate-500 max-w-md mx-auto mb-4">
            No profile information was returned for this account.
          </p>
          <button
            type="button"
            onClick={onRetry}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition cursor-pointer"
          >
            <RotateCw size={13} />
            <span>Retry</span>
          </button>
        </div>
      )}

      {!isLoading && !isError && profile && (
        <div className="p-6 sm:p-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 pb-6 border-b border-slate-100">
            <div className="flex items-center gap-4 sm:gap-5">
              {showPhoto ? (
                <img
                  src={photoUrl}
                  alt={profile.fullName}
                  onError={() => setFailedPhotoUrl(photoUrl)}
                  className="w-20 h-20 rounded-2xl object-cover border border-slate-200 shadow-xs shrink-0"
                />
              ) : (
                <div
                  aria-label="Missing profile photo"
                  className="w-20 h-20 rounded-2xl bg-indigo-50 text-[#635BFF] border border-indigo-100 flex items-center justify-center text-xl font-extrabold shrink-0"
                >
                  {initials || <User size={28} />}
                </div>
              )}

              <div className="min-w-0">
                <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 truncate">
                  {profile.fullName}
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 truncate mt-0.5">
                  {profile.email}
                </p>
                <div className="flex flex-wrap items-center gap-2 mt-2.5">
                  {profile.role && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold border border-slate-200">
                      Role: {profile.role}
                    </span>
                  )}
                  {profile.department && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold border border-slate-200">
                      {profile.department}
                    </span>
                  )}
                  {!showPhoto && (
                    <span className="text-[11px] text-slate-400">
                      No profile photo set
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="flex flex-col items-start sm:items-end gap-1.5 shrink-0">
              <button
                type="button"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 text-xs font-semibold transition-colors cursor-pointer"
              >
                <Camera size={14} />
                <span>Upload Photo</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200/70">
              <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                <User size={12} />
                <span>Full Name</span>
              </div>
              <p className="text-sm font-semibold text-slate-900 break-words">
                {profile.fullName}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200/70">
              <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                <Mail size={12} />
                <span>Email Address</span>
              </div>
              <p className="text-sm font-semibold text-slate-900 break-all">
                {profile.email}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200/70">
              <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                <Phone size={12} />
                <span>Phone Number</span>
              </div>
              <p className="text-sm font-semibold text-slate-900 break-words">
                {profile.phoneNumber || "Not provided"}
              </p>
            </div>

            {profile.role && (
              <div className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200/70">
                <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                  <ShieldCheck size={12} />
                  <span>Account Role</span>
                </div>
                <p className="text-sm font-semibold text-slate-900">
                  {profile.role}
                </p>
              </div>
            )}

            {profile.department && (
              <div className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200/70">
                <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                  <Briefcase size={12} />
                  <span>Department</span>
                </div>
                <p className="text-sm font-semibold text-slate-900">
                  {profile.department}
                </p>
              </div>
            )}

            <div className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200/70">
              <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                <Clock size={12} />
                <span>Last Login</span>
              </div>
              <p className="text-sm font-semibold text-slate-900">
                {profile.lastLogin ? formatDateTime(profile.lastLogin) : "Not recorded"}
              </p>
            </div>

            {profile.createdAt && (
              <div className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200/70">
                <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                  <Calendar size={12} />
                  <span>Account Created</span>
                </div>
                <p className="text-sm font-semibold text-slate-900">
                  {formatDateTime(profile.createdAt)}
                </p>
              </div>
            )}

            {profile.updatedAt && (
              <div className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200/70">
                <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                  <Calendar size={12} />
                  <span>Last Updated</span>
                </div>
                <p className="text-sm font-semibold text-slate-900">
                  {formatDateTime(profile.updatedAt)}
                </p>
              </div>
            )}
          </div>

          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 text-slate-500 flex items-center justify-center shrink-0">
                <Lock size={18} />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="text-sm font-bold text-slate-900">
                    Change Password
                  </h4>
                </div>
              </div>
            </div>

            <button
              type="button"
              className="self-start sm:self-center inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 text-xs font-semibold transition-colors cursor-pointer shrink-0"
            >
              <Lock size={14} />
              <span>Change Password</span>
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
