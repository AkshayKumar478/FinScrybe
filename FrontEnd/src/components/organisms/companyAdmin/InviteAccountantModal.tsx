import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { X, Mail, Building, Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import { accountantApi } from "../../../services/accountantApi";
import {
  createInvitationSchema,
  type CreateInvitationFormValues,
} from "../../../schemas/accountant.schema";

interface InviteAccountantModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function InviteAccountantModal({ isOpen, onClose }: InviteAccountantModalProps) {
  const queryClient = useQueryClient();
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CreateInvitationFormValues>({
    resolver: zodResolver(createInvitationSchema),
    defaultValues: {
      email: "",
      department: "",
    },
  });

  const mutation = useMutation({
    mutationFn: (values: CreateInvitationFormValues) =>
      accountantApi.createInvitation(values),
    onSuccess: (data) => {
      setSuccessMessage(`Invitation successfully sent to ${data.email}!`);
      queryClient.invalidateQueries({ queryKey: ["accountant-invitations"] });
      reset();
      setTimeout(() => {
        setSuccessMessage(null);
        onClose();
      }, 1500);
    },
  });

  if (!isOpen) return null;

  const handleClose = () => {
    if (!mutation.isPending) {
      reset();
      setSuccessMessage(null);
      mutation.reset();
      onClose();
    }
  };

  const onSubmit = (values: CreateInvitationFormValues) => {
    mutation.mutate(values);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity"
        onClick={handleClose}
        aria-hidden="true"
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-md bg-white rounded-2xl border border-slate-200/90 shadow-[0_20px_50px_rgba(15,23,42,0.15)] overflow-hidden z-10 transition-all">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100">
          <div>
            <h3 className="text-lg font-bold text-slate-900">Invite Accountant</h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Send an invitation link to onboard a new finance team member.
            </p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            disabled={mutation.isPending}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors disabled:opacity-50"
            aria-label="Close modal"
          >
            <X size={18} />
          </button>
        </div>

        {/* Feedback Alerts */}
        {successMessage && (
          <div className="mx-6 mt-4 p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center gap-2.5 text-xs text-emerald-800 font-medium">
            <CheckCircle2 size={16} className="text-emerald-600 shrink-0" />
            <span>{successMessage}</span>
          </div>
        )}

        {mutation.isError && (
          <div className="mx-6 mt-4 p-3.5 rounded-xl bg-rose-50 border border-rose-200 flex items-start gap-2.5 text-xs text-rose-800 font-medium">
            <AlertCircle size={16} className="text-rose-600 shrink-0 mt-0.5" />
            <span>
              {mutation.error instanceof Error
                ? mutation.error.message
                : "Failed to send invitation. Please try again."}
            </span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-4" noValidate>
          <div>
            <label
              htmlFor="invite-email"
              className="block text-xs font-semibold text-slate-700 mb-1.5"
            >
              Accountant Email <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Mail size={16} />
              </div>
              <input
                id="invite-email"
                type="email"
                placeholder="accountant@company.com"
                disabled={mutation.isPending}
                className="w-full pl-10 pr-4 py-2.5 bg-[#F8FAFC] border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-[#635BFF] focus:bg-white focus:ring-2 focus:ring-[#635BFF]/15 disabled:opacity-50"
                {...register("email")}
              />
            </div>
            {errors.email && (
              <p className="mt-1.5 text-xs text-rose-600 font-medium">
                {errors.email.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="invite-department"
              className="block text-xs font-semibold text-slate-700 mb-1.5"
            >
              Department / Area <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Building size={16} />
              </div>
              <input
                id="invite-department"
                type="text"
                placeholder="e.g. Finance, Tax & Audit, Payroll"
                disabled={mutation.isPending}
                className="w-full pl-10 pr-4 py-2.5 bg-[#F8FAFC] border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-[#635BFF] focus:bg-white focus:ring-2 focus:ring-[#635BFF]/15 disabled:opacity-50"
                {...register("department")}
              />
            </div>
            {errors.department && (
              <p className="mt-1.5 text-xs text-rose-600 font-medium">
                {errors.department.message}
              </p>
            )}
          </div>

          {/* Footer actions */}
          <div className="pt-2 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={handleClose}
              disabled={mutation.isPending}
              className="px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 transition-colors disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={mutation.isPending}
              className="px-5 py-2.5 rounded-xl bg-[#635BFF] hover:bg-[#5248E5] text-white text-xs font-semibold shadow-sm transition-all flex items-center gap-2 disabled:opacity-60 cursor-pointer"
            >
              {mutation.isPending ? (
                <>
                  <Loader2 size={14} className="animate-spin" />
                  <span>Sending Invitation...</span>
                </>
              ) : (
                <span>Send Invitation</span>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
