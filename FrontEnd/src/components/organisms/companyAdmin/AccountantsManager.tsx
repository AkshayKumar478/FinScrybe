import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  UserPlus,
  Mail,
  Building,
  Calendar,
  Clock,
  RotateCw,
  XCircle,
  AlertCircle,
  CheckCircle2,
  Loader2,
  Users,
  UserCheck,
  UserX,
} from "lucide-react";
import { accountantApi } from "../../../services/accountantApi";
import { InviteAccountantModal } from "./InviteAccountantModal";
import type {
  AccountantInvitation,
  AccountantProfile,
  InvitationStatusType,
} from "../../../types/accountant.types";

type ActiveTab = "Invitations" | "Accountants";

function formatDate(dateValue: string | Date | undefined | null): string {
  if (!dateValue) return "—";
  try {
    const d = new Date(dateValue);
    if (isNaN(d.getTime())) return String(dateValue);
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    }).format(d);
  } catch {
    return String(dateValue);
  }
}

function StatusBadge({ status }: { status: InvitationStatusType }) {
  switch (status) {
    case "PENDING":
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
          Pending
        </span>
      );
    case "ACCEPTED":
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
          Accepted
        </span>
      );
    case "CANCELLED":
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-600 border border-slate-200">
          <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
          Cancelled
        </span>
      );
    case "EXPIRED":
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-rose-50 text-rose-700 border border-rose-200">
          <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
          Expired
        </span>
      );
    default:
      return (
        <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-700 border border-slate-200">
          {status}
        </span>
      );
  }
}

export function AccountantsManager() {
  const [activeTab, setActiveTab] = useState<ActiveTab>("Invitations");
  const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);
  const [invitationToCancel, setInvitationToCancel] =
    useState<AccountantInvitation | null>(null);
  const [actionSuccessMessage, setActionSuccessMessage] = useState<string | null>(null);
  const [actionErrorMessage, setActionErrorMessage] = useState<string | null>(null);

  const queryClient = useQueryClient();

  // Queries
  const invitationsQuery = useQuery<AccountantInvitation[], Error>({
    queryKey: ["accountant-invitations"],
    queryFn: accountantApi.getInvitations,
    enabled: activeTab === "Invitations",
  });

  const accountantsQuery = useQuery<AccountantProfile[], Error>({
    queryKey: ["company-accountants"],
    queryFn: accountantApi.getCompanyAccountants,
    enabled: activeTab === "Accountants",
  });

  // Mutations
  const resendMutation = useMutation({
    mutationFn: (invitationId: string) => accountantApi.resendInvitation(invitationId),
    onSuccess: (updated) => {
      setActionSuccessMessage(`Invitation to ${updated.email} was successfully resent.`);
      setActionErrorMessage(null);
      queryClient.invalidateQueries({ queryKey: ["accountant-invitations"] });
      setTimeout(() => setActionSuccessMessage(null), 4000);
    },
    onError: (err: Error) => {
      setActionErrorMessage(err.message || "Failed to resend invitation.");
      setTimeout(() => setActionErrorMessage(null), 5000);
    },
  });

  const cancelMutation = useMutation({
    mutationFn: (invitationId: string) => accountantApi.cancelInvitation(invitationId),
    onSuccess: () => {
      setActionSuccessMessage("Invitation cancelled successfully.");
      setActionErrorMessage(null);
      setInvitationToCancel(null);
      queryClient.invalidateQueries({ queryKey: ["accountant-invitations"] });
      setTimeout(() => setActionSuccessMessage(null), 4000);
    },
    onError: (err: Error) => {
      setActionErrorMessage(err.message || "Failed to cancel invitation.");
      setTimeout(() => setActionErrorMessage(null), 5000);
    },
  });

  return (
    <div className="w-full max-w-7xl mx-auto space-y-6">
      {/* Top Tabs Bar */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-[0_2px_12px_rgba(15,23,42,0.04)] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
              Accounting Team
            </h1>
            <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 text-[#635BFF] text-xs font-semibold">
              Management
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Invite accountants, monitor invitation statuses, and view active finance team accounts.
          </p>
        </div>

        {/* Tab Controls: exactly 'Invitations' and 'Accountants' */}
        <div className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-xl self-start sm:self-center border border-slate-200/60">
          <button
            type="button"
            onClick={() => setActiveTab("Invitations")}
            className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
              activeTab === "Invitations"
                ? "bg-white text-[#635BFF] shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Invitations
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("Accountants")}
            className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
              activeTab === "Accountants"
                ? "bg-white text-[#635BFF] shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Accountants
          </button>
        </div>
      </div>

      {/* Global Feedback Notifications */}
      {actionSuccessMessage && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-between text-xs sm:text-sm text-emerald-800 font-medium">
          <div className="flex items-center gap-2">
            <CheckCircle2 size={18} className="text-emerald-600 shrink-0" />
            <span>{actionSuccessMessage}</span>
          </div>
          <button
            type="button"
            onClick={() => setActionSuccessMessage(null)}
            className="text-emerald-700 hover:text-emerald-900 text-xs font-semibold"
          >
            Dismiss
          </button>
        </div>
      )}

      {actionErrorMessage && (
        <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 flex items-center justify-between text-xs sm:text-sm text-rose-800 font-medium">
          <div className="flex items-center gap-2">
            <AlertCircle size={18} className="text-rose-600 shrink-0" />
            <span>{actionErrorMessage}</span>
          </div>
          <button
            type="button"
            onClick={() => setActionErrorMessage(null)}
            className="text-rose-700 hover:text-rose-900 text-xs font-semibold"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Tab 1: Invitations */}
      {activeTab === "Invitations" && (
        <div className="space-y-6">
          {/* Action Card: On desktop can sit beside or above list, stacked on mobile */}
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-[0_2px_12px_rgba(15,23,42,0.04)] p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-indigo-50 text-[#635BFF] flex items-center justify-center shrink-0">
                <UserPlus size={24} />
              </div>
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  Accountant Invitations
                </h2>
                <p className="text-xs text-slate-500 mt-1 max-w-xl leading-relaxed">
                  Send secure invitations to external accountants or internal finance specialists.
                  Invitations expire after 24 hours.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsInviteModalOpen(true)}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#635BFF] hover:bg-[#5248E5] text-white text-xs sm:text-sm font-semibold shadow-sm transition-all cursor-pointer shrink-0"
            >
              <UserPlus size={16} />
              <span>Invite Accountant</span>
            </button>
          </div>

          {/* Invitations Listing Card */}
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-[0_2px_12px_rgba(15,23,42,0.04)] overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Mail size={16} className="text-slate-400" />
                <h3 className="text-sm font-bold text-slate-800">
                  Sent Invitations
                </h3>
              </div>
              <button
                type="button"
                onClick={() => invitationsQuery.refetch()}
                disabled={invitationsQuery.isFetching}
                className="text-xs font-medium text-slate-500 hover:text-[#635BFF] flex items-center gap-1.5 transition-colors disabled:opacity-50"
              >
                <RotateCw
                  size={13}
                  className={invitationsQuery.isFetching ? "animate-spin" : ""}
                />
                <span>Refresh</span>
              </button>
            </div>

            {/* Loading State */}
            {invitationsQuery.isLoading && (
              <div className="p-12 text-center flex flex-col items-center justify-center">
                <Loader2 size={32} className="text-[#635BFF] animate-spin mb-3" />
                <p className="text-sm font-medium text-slate-600">
                  Loading invitations...
                </p>
                <p className="text-xs text-slate-400 mt-1">
                  Fetching current invitation records from the server.
                </p>
              </div>
            )}

            {/* Error State */}
            {invitationsQuery.isError && (
              <div className="p-8 text-center">
                <div className="w-12 h-12 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center mx-auto mb-3">
                  <AlertCircle size={22} />
                </div>
                <h4 className="text-sm font-bold text-slate-900 mb-1">
                  Unable to load invitations
                </h4>
                <p className="text-xs text-slate-500 max-w-md mx-auto mb-4">
                  {invitationsQuery.error?.message ||
                    "This list requires the GET /accountant/invitations backend endpoint before it can load real data."}
                </p>
                <button
                  type="button"
                  onClick={() => invitationsQuery.refetch()}
                  className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition"
                >
                  Retry Request
                </button>
              </div>
            )}

            {/* Empty State */}
            {!invitationsQuery.isLoading &&
              !invitationsQuery.isError &&
              (!invitationsQuery.data || invitationsQuery.data.length === 0) && (
                <div className="p-12 text-center">
                  <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-3">
                    <Mail size={22} />
                  </div>
                  <h4 className="text-sm font-bold text-slate-900 mb-1">
                    No invitations found
                  </h4>
                  <p className="text-xs text-slate-500 max-w-sm mx-auto mb-4">
                    You have not invited any accountants yet. Click below to send an invitation.
                  </p>
                  <button
                    type="button"
                    onClick={() => setIsInviteModalOpen(true)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#635BFF] hover:bg-[#5248E5] text-white text-xs font-semibold shadow-xs transition"
                  >
                    <UserPlus size={14} />
                    <span>Invite Accountant</span>
                  </button>
                </div>
              )}

            {/* Table / List View */}
            {!invitationsQuery.isLoading &&
              !invitationsQuery.isError &&
              invitationsQuery.data &&
              invitationsQuery.data.length > 0 && (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs sm:text-sm">
                    <thead className="bg-[#F8FAFC] text-slate-500 font-semibold border-b border-slate-100 text-[11px] uppercase tracking-wider">
                      <tr>
                        <th className="px-6 py-3.5">Email</th>
                        <th className="px-6 py-3.5">Department</th>
                        <th className="px-6 py-3.5">Status</th>
                        <th className="px-6 py-3.5">Created Date</th>
                        <th className="px-6 py-3.5">Expiry Date</th>
                        <th className="px-6 py-3.5 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-slate-700">
                      {invitationsQuery.data.map((invitation) => {
                        const isPending = invitation.status === "PENDING";
                        const isResending =
                          resendMutation.isPending &&
                          resendMutation.variables === invitation.id;
                        const isCancelling =
                          cancelMutation.isPending &&
                          cancelMutation.variables === invitation.id;

                        return (
                          <tr
                            key={invitation.id}
                            className="hover:bg-slate-50/60 transition-colors"
                          >
                            <td className="px-6 py-4 font-semibold text-slate-900">
                              <div className="flex items-center gap-2">
                                <Mail size={14} className="text-slate-400 shrink-0" />
                                <span className="truncate max-w-[220px]">
                                  {invitation.email}
                                </span>
                              </div>
                            </td>
                            <td className="px-6 py-4">
                              <span className="inline-flex items-center gap-1.5 text-slate-600">
                                <Building size={14} className="text-slate-400" />
                                {invitation.department}
                              </span>
                            </td>
                            <td className="px-6 py-4">
                              <StatusBadge status={invitation.status} />
                            </td>
                            <td className="px-6 py-4 text-slate-500 whitespace-nowrap">
                              <div className="flex items-center gap-1.5 text-xs">
                                <Calendar size={13} className="text-slate-400" />
                                <span>{formatDate(invitation.createdAt)}</span>
                              </div>
                            </td>
                            <td className="px-6 py-4 text-slate-500 whitespace-nowrap">
                              <div className="flex items-center gap-1.5 text-xs">
                                <Clock size={13} className="text-slate-400" />
                                <span>{formatDate(invitation.expiresAt)}</span>
                              </div>
                            </td>
                            <td className="px-6 py-4 text-right whitespace-nowrap">
                              {isPending ? (
                                <div className="inline-flex items-center gap-2">
                                  <button
                                    type="button"
                                    onClick={() => resendMutation.mutate(invitation.id)}
                                    disabled={isResending || isCancelling}
                                    title="Resend invitation email"
                                    className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:text-[#635BFF] hover:border-[#635BFF]/30 hover:bg-indigo-50/40 transition disabled:opacity-50 cursor-pointer"
                                  >
                                    <RotateCw
                                      size={14}
                                      className={isResending ? "animate-spin" : ""}
                                    />
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      cancelMutation.reset();
                                      setInvitationToCancel(invitation);
                                    }}
                                    disabled={isResending || isCancelling}
                                    title="Cancel invitation"
                                    className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:text-rose-600 hover:border-rose-300 hover:bg-rose-50/40 transition disabled:opacity-50 cursor-pointer"
                                  >
                                    {isCancelling ? (
                                      <Loader2 size={14} className="animate-spin" />
                                    ) : (
                                      <XCircle size={14} />
                                    )}
                                  </button>
                                </div>
                              ) : (
                                <span className="text-xs text-slate-400 italic">
                                  No actions
                                </span>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
          </div>
        </div>
      )}

      {/* Tab 2: Accountants */}
      {activeTab === "Accountants" && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-[0_2px_12px_rgba(15,23,42,0.04)] p-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-indigo-50 text-[#635BFF] flex items-center justify-center shrink-0">
                <Users size={20} />
              </div>
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  Company Accountants Directory
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  All active and assigned accountants managing financial activities for your company.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-[0_2px_12px_rgba(15,23,42,0.04)] overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-800">
                Accountants List
              </h3>
              <button
                type="button"
                onClick={() => accountantsQuery.refetch()}
                disabled={accountantsQuery.isFetching}
                className="text-xs font-medium text-slate-500 hover:text-[#635BFF] flex items-center gap-1.5 transition-colors disabled:opacity-50"
              >
                <RotateCw
                  size={13}
                  className={accountantsQuery.isFetching ? "animate-spin" : ""}
                />
                <span>Refresh</span>
              </button>
            </div>

            {/* Loading State */}
            {accountantsQuery.isLoading && (
              <div className="p-12 text-center flex flex-col items-center justify-center">
                <Loader2 size={32} className="text-[#635BFF] animate-spin mb-3" />
                <p className="text-sm font-medium text-slate-600">
                  Loading accountants...
                </p>
                <p className="text-xs text-slate-400 mt-1">
                  Fetching team members from the server.
                </p>
              </div>
            )}

            {/* Error State */}
            {accountantsQuery.isError && (
              <div className="p-8 text-center">
                <div className="w-12 h-12 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center mx-auto mb-3">
                  <AlertCircle size={22} />
                </div>
                <h4 className="text-sm font-bold text-slate-900 mb-1">
                  Unable to load accountants
                </h4>
                <p className="text-xs text-slate-500 max-w-md mx-auto mb-4">
                  {accountantsQuery.error?.message ||
                    "This list requires the GET /accountant/my-company backend endpoint before it can load real data."}
                </p>
                <button
                  type="button"
                  onClick={() => accountantsQuery.refetch()}
                  className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition"
                >
                  Retry Request
                </button>
              </div>
            )}

            {/* Empty State */}
            {!accountantsQuery.isLoading &&
              !accountantsQuery.isError &&
              (!accountantsQuery.data || accountantsQuery.data.length === 0) && (
                <div className="p-12 text-center">
                  <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-3">
                    <Users size={22} />
                  </div>
                  <h4 className="text-sm font-bold text-slate-900 mb-1">
                    No accountants yet
                  </h4>
                  <p className="text-xs text-slate-500 max-w-sm mx-auto mb-4">
                    No active accountants have joined your company workspace yet.
                    Switch to Invitations to invite a team member.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab("Invitations");
                      setIsInviteModalOpen(true);
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#635BFF] hover:bg-[#5248E5] text-white text-xs font-semibold shadow-xs transition"
                  >
                    <UserPlus size={14} />
                    <span>Invite Accountant</span>
                  </button>
                </div>
              )}

            {/* Table / List View */}
            {!accountantsQuery.isLoading &&
              !accountantsQuery.isError &&
              accountantsQuery.data &&
              accountantsQuery.data.length > 0 && (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs sm:text-sm">
                    <thead className="bg-[#F8FAFC] text-slate-500 font-semibold border-b border-slate-100 text-[11px] uppercase tracking-wider">
                      <tr>
                        <th className="px-6 py-3.5">Name</th>
                        <th className="px-6 py-3.5">Email</th>
                        <th className="px-6 py-3.5">Department</th>
                        <th className="px-6 py-3.5">Status</th>
                        <th className="px-6 py-3.5">Last Login</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-slate-700">
                      {accountantsQuery.data.map((accountant) => (
                        <tr
                          key={accountant.id}
                          className="hover:bg-slate-50/60 transition-colors"
                        >
                          <td className="px-6 py-4 font-semibold text-slate-900">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-full bg-indigo-100 text-[#635BFF] font-bold flex items-center justify-center text-xs">
                                {accountant.fullName
                                  ? accountant.fullName.charAt(0).toUpperCase()
                                  : "A"}
                              </div>
                              <div>
                                <span className="block">{accountant.fullName}</span>
                                {accountant.phoneNumber && (
                                  <span className="text-[11px] text-slate-400 font-normal">
                                    {accountant.phoneNumber}
                                  </span>
                                )}
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-slate-600">
                            <div className="flex items-center gap-1.5">
                              <Mail size={14} className="text-slate-400" />
                              <span>{accountant.email}</span>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <span className="inline-flex items-center gap-1.5 text-slate-600">
                              <Building size={14} className="text-slate-400" />
                              {accountant.department}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            {accountant.isActive ? (
                              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                                <UserCheck size={13} className="text-emerald-600" />
                                Active
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-600 border border-slate-200">
                                <UserX size={13} className="text-slate-400" />
                                Inactive
                              </span>
                            )}
                          </td>
                          <td className="px-6 py-4 text-slate-500 whitespace-nowrap">
                            <div className="flex items-center gap-1.5 text-xs">
                              <Clock size={13} className="text-slate-400" />
                              <span>{formatDate(accountant.lastLogin)}</span>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
          </div>
        </div>
      )}

      {/* Invite Modal */}
      <InviteAccountantModal
        isOpen={isInviteModalOpen}
        onClose={() => setIsInviteModalOpen(false)}
      />

      {invitationToCancel && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <button
            type="button"
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-xs"
            onClick={() => {
              if (!cancelMutation.isPending) setInvitationToCancel(null);
            }}
            aria-label="Close confirmation dialog"
          />
          <div
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="cancel-invitation-title"
            aria-describedby="cancel-invitation-description"
            className="relative w-full max-w-md rounded-2xl border border-slate-200/90 bg-white shadow-[0_20px_50px_rgba(15,23,42,0.15)]"
          >
            <div className="p-6">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-rose-50 text-rose-600">
                <AlertCircle size={21} />
              </div>
              <h2
                id="cancel-invitation-title"
                className="text-lg font-bold text-slate-900"
              >
                Cancel accountant invitation?
              </h2>
              <p
                id="cancel-invitation-description"
                className="mt-2 text-sm leading-relaxed text-slate-600"
              >
                The invitation sent to{" "}
                <span className="font-semibold text-slate-800">
                  {invitationToCancel.email}
                </span>{" "}
                will no longer be usable.
              </p>

              {cancelMutation.isError && (
                <p className="mt-4 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-700">
                  {cancelMutation.error instanceof Error
                    ? cancelMutation.error.message
                    : "Failed to cancel invitation. Please try again."}
                </p>
              )}
            </div>
            <div className="flex justify-end gap-3 border-t border-slate-100 px-6 py-4">
              <button
                type="button"
                onClick={() => setInvitationToCancel(null)}
                disabled={cancelMutation.isPending}
                className="rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-50 disabled:opacity-50"
              >
                Keep invitation
              </button>
              <button
                type="button"
                onClick={() => cancelMutation.mutate(invitationToCancel.id)}
                disabled={cancelMutation.isPending}
                className="inline-flex items-center gap-2 rounded-xl bg-rose-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-rose-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {cancelMutation.isPending ? (
                  <>
                    <Loader2 size={14} className="animate-spin" />
                    Cancelling...
                  </>
                ) : (
                  "Cancel invitation"
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
