import { useState } from "react";
import {
  AlertCircle,
  Briefcase,
  Building2,
  Calendar,
  FileBadge,
  Loader2,
  Mail,
  Phone,
  RotateCw,
  ShieldCheck,
  User,
} from "lucide-react";
import type { CompanyProfile } from "../../../types/company.types";

interface CompanyDetailsCardProps {
  company?: CompanyProfile | null;
  variant?: "full" | "basic";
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

export function CompanyDetailsCard({
  company,
  variant = "full",
  isLoading,
  isFetching = false,
  isError,
  errorMessage,
  onRetry,
}: CompanyDetailsCardProps) {
  const isBasicView = variant === "basic";
  const [failedAdminPhotoUrl, setFailedAdminPhotoUrl] = useState<string | null>(
    null
  );

  const adminPhotoUrl = company?.companyAdmin?.profilePhoto?.trim() || "";
  const showAdminPhoto =
    Boolean(adminPhotoUrl) && failedAdminPhotoUrl !== adminPhotoUrl;

  return (
    <section className="bg-white rounded-2xl border border-slate-200/80 shadow-[0_4px_24px_rgba(15,23,42,0.05)] overflow-hidden">
      <div className="px-6 py-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2.5 flex-wrap">
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight">
              Company Details
            </h2>
            {company?.industry && (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-indigo-50 text-[#635BFF] text-xs font-semibold border border-indigo-100">
                <Briefcase size={12} />
                {company.industry}
              </span>
            )}
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            {isBasicView
              ? "Read-only information about your assigned company."
              : "Registered organization profile and primary administrator summary."}
          </p>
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
            Loading company details...
          </p>
          <p className="text-xs text-slate-400 mt-1">
            Fetching registered organization details from the server.
          </p>
        </div>
      )}

      {!isLoading && isError && (
        <div className="p-8 sm:p-10 text-center">
          <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center mx-auto mb-3">
            <AlertCircle size={22} />
          </div>
          <h3 className="text-sm font-bold text-slate-900 mb-1">
            Unable to load company details
          </h3>
          <p className="text-xs text-slate-500 max-w-md mx-auto mb-4">
            {errorMessage || "An error occurred while loading company information."}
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

      {!isLoading && !isError && !company && (
        <div className="p-8 sm:p-10 text-center">
          <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-3">
            <Building2 size={22} />
          </div>
          <h3 className="text-sm font-bold text-slate-900 mb-1">
            Company details unavailable
          </h3>
          <p className="text-xs text-slate-500 max-w-md mx-auto mb-4">
            No company record was returned for your account.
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

      {!isLoading && !isError && company && (
        <div className="p-6 sm:p-8 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200/70">
              <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                <Building2 size={12} />
                <span>Company Name</span>
              </div>
              <p className="text-sm font-semibold text-slate-900 break-words">
                {company.companyName}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200/70">
              <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                <Briefcase size={12} />
                <span>Industry</span>
              </div>
              <p className="text-sm font-semibold text-slate-900 break-words">
                {company.industry}
              </p>
            </div>

            {!isBasicView && (
              <div className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200/70">
                <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                  <FileBadge size={12} />
                  <span>GSTIN</span>
                </div>
                <p className="text-sm font-semibold text-slate-900 break-all">
                  {company.gstin}
                </p>
              </div>
            )}

            <div className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200/70">
              <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                <Mail size={12} />
                <span>Company Email</span>
              </div>
              <p className="text-sm font-semibold text-slate-900 break-all">
                {company.companyEmail}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200/70">
              <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                <Phone size={12} />
                <span>Company Phone</span>
              </div>
              <p className="text-sm font-semibold text-slate-900 break-words">
                {company.companyPhone}
              </p>
            </div>

            {!isBasicView && (
              <div className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200/70">
                <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                  <Calendar size={12} />
                  <span>Registered On</span>
                </div>
                <p className="text-sm font-semibold text-slate-900">
                  {formatDateTime(company.createdAt)}
                </p>
              </div>
            )}

            {!isBasicView && (
              <div className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200/70">
                <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                  <Calendar size={12} />
                  <span>Last Updated</span>
                </div>
                <p className="text-sm font-semibold text-slate-900">
                  {formatDateTime(company.updatedAt)}
                </p>
              </div>
            )}
          </div>

          {!isBasicView && <div className="pt-2">
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">
              Primary Administrator
            </h3>

            {company.companyAdmin ? (
              <div className="p-5 rounded-2xl bg-[#F8FAFC] border border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  {showAdminPhoto ? (
                    <img
                      src={adminPhotoUrl}
                      alt={company.companyAdmin.fullName}
                      onError={() => setFailedAdminPhotoUrl(adminPhotoUrl)}
                      className="w-14 h-14 rounded-2xl object-cover border border-slate-200 shrink-0"
                    />
                  ) : (
                    <div className="w-14 h-14 rounded-2xl bg-indigo-50 text-[#635BFF] border border-indigo-100 flex items-center justify-center text-base font-extrabold shrink-0">
                      {getInitials(company.companyAdmin.fullName) || (
                        <User size={22} />
                      )}
                    </div>
                  )}

                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="text-sm font-bold text-slate-900 truncate">
                        {company.companyAdmin.fullName}
                      </p>
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-indigo-50 text-[#635BFF] text-[11px] font-semibold border border-indigo-100">
                        <ShieldCheck size={11} />
                        {company.companyAdmin.role}
                      </span>
                    </div>
                    <div className="mt-1.5 flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-4 text-xs text-slate-600">
                      <span className="inline-flex items-center gap-1.5 break-all">
                        <Mail size={12} className="text-slate-400 shrink-0" />
                        {company.companyAdmin.email}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Phone size={12} className="text-slate-400 shrink-0" />
                        {company.companyAdmin.phoneNumber}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/70 text-xs text-slate-500">
                Primary administrator details are unavailable.
              </div>
            )}
          </div>}
        </div>
      )}
    </section>
  );
}
