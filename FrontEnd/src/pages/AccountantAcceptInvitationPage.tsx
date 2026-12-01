import { useState } from "react";
import { useSearchParams, useNavigate, Link } from "react-router-dom";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Building2,
  Briefcase,
  CheckCircle2,
  AlertOctagon,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Phone,
  User,
  Mail,
  ShieldCheck,
  FileSpreadsheet,
  ArrowRight,
} from "lucide-react";
import { accountantApi } from "../services/accountantApi";
import {
  acceptInvitationFormSchema,
  type AcceptInvitationFormValues,
} from "../schemas/accountant.schema";

export function AccountantAcceptInvitationPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const invitationId = searchParams.get("invitationId") || "";
  const token = searchParams.get("token") || "";

  // Validate the invitation using the backend validation endpoint
  const {
    data: invitationData,
    isLoading: isValidating,
    isError: isValidationError,
    error: validationError,
  } = useQuery({
    queryKey: ["validate-invitation", invitationId, token],
    queryFn: () => accountantApi.validateInvitation(invitationId, token),
    enabled: Boolean(invitationId && token),
    retry: false,
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<AcceptInvitationFormValues>({
    resolver: zodResolver(acceptInvitationFormSchema),
    defaultValues: {
      fullName: "",
      password: "",
      phoneNumber: "",
    },
  });

  const acceptMutation = useMutation({
    mutationFn: (values: AcceptInvitationFormValues) =>
      accountantApi.acceptInvitation({
        invitationId,
        token,
        fullName: values.fullName,
        password: values.password,
        phoneNumber: values.phoneNumber,
      }),
    onSuccess: () => {
      setIsSuccess(true);
      setTimeout(() => {
        navigate("/accountant/login", { replace: true });
      }, 2500);
    },
  });

  const onSubmit = (values: AcceptInvitationFormValues) => {
    acceptMutation.mutate(values);
  };

  // Missing query parameters
  if (!invitationId || !token) {
    return (
      <div className="min-h-screen bg-[#F4F6FA] flex flex-col items-center justify-center p-4">
        <div className="w-full max-w-md bg-white rounded-3xl border border-slate-200/80 shadow-[0_10px_35px_rgba(15,23,42,0.05)] p-8 text-center">
          <div className="w-14 h-14 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center mx-auto mb-4">
            <AlertOctagon size={28} />
          </div>
          <h2 className="text-xl font-bold text-slate-900 mb-2">
            Invalid Invitation Link
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mb-6 leading-relaxed">
            The link you followed is missing the required invitation credentials.
            Please verify the URL in your invitation email or contact your administrator.
          </p>
          <Link
            to="/accountant/login"
            className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition"
          >
            Go to Accountant Login
          </Link>
        </div>
      </div>
    );
  }

  // Loading / Validating State
  if (isValidating) {
    return (
      <div className="min-h-screen bg-[#F4F6FA] flex flex-col items-center justify-center p-4">
        <div className="w-full max-w-md bg-white rounded-3xl border border-slate-200/80 shadow-[0_10px_35px_rgba(15,23,42,0.05)] p-8 text-center">
          <Loader2 size={36} className="text-[#635BFF] animate-spin mx-auto mb-4" />
          <h2 className="text-lg font-bold text-slate-900 mb-1">
            Validating Your Invitation
          </h2>
          <p className="text-xs sm:text-sm text-slate-500">
            Please wait while we verify your invitation token with the server...
          </p>
        </div>
      </div>
    );
  }

  // Validation Failed (Invalid, expired, cancelled, etc.)
  if (isValidationError) {
    const errorMsg =
      validationError instanceof Error
        ? validationError.message
        : "This invitation is invalid, expired, or has already been cancelled.";

    return (
      <div className="min-h-screen bg-[#F4F6FA] flex flex-col items-center justify-center p-4">
        <div className="w-full max-w-md bg-white rounded-3xl border border-slate-200/80 shadow-[0_10px_35px_rgba(15,23,42,0.05)] p-8 text-center">
          <div className="w-14 h-14 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center mx-auto mb-4">
            <AlertOctagon size={28} />
          </div>
          <h2 className="text-xl font-bold text-slate-900 mb-2">
            Invitation Expired or Invalid
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mb-6 leading-relaxed">
            {errorMsg}
          </p>
          <div className="space-y-3">
            <Link
              to="/accountant/login"
              className="w-full inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-[#635BFF] hover:bg-[#5248E5] text-white text-xs font-semibold shadow-xs transition"
            >
              Return to Accountant Login
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Registration Success View
  if (isSuccess) {
    return (
      <div className="min-h-screen bg-[#F4F6FA] flex flex-col items-center justify-center p-4">
        <div className="w-full max-w-md bg-white rounded-3xl border border-slate-200/80 shadow-[0_10px_35px_rgba(15,23,42,0.05)] p-8 text-center">
          <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 size={32} />
          </div>
          <h2 className="text-xl font-bold text-slate-900 mb-2">
            Invitation Accepted!
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mb-6 leading-relaxed">
            Your accountant account has been created successfully. Redirecting you to the accountant sign-in page...
          </p>
          <div className="flex items-center justify-center gap-2 text-xs font-semibold text-[#635BFF]">
            <Loader2 size={16} className="animate-spin" />
            <span>Redirecting...</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F4F6FA] py-10 px-4 sm:px-6 flex items-center justify-center">
      <div className="w-full max-w-lg bg-white rounded-3xl border border-slate-200/80 shadow-[0_10px_40px_rgba(15,23,42,0.06)] overflow-hidden">
        {/* Card Header matching design */}
        <div className="p-8 text-center border-b border-slate-100">
          <div className="w-14 h-14 rounded-2xl bg-indigo-50 text-[#635BFF] flex items-center justify-center mx-auto mb-4 shadow-xs">
            <Building2 size={26} />
          </div>

          <div className="text-2xl font-black tracking-tight select-none mb-2">
            <span className="text-[#0B132B]">Fin</span>
            <span className="text-[#635BFF]">Scrybe</span>
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 text-[#635BFF] text-xs font-semibold mb-3">
            <span>✨ You've been invited</span>
          </div>

          <p className="text-xs sm:text-sm text-slate-600 max-w-sm mx-auto leading-relaxed">
            You have been invited to join the enterprise workspace as an Accountant.
          </p>

          {/* Invitation Info Badges */}
          <div className="grid grid-cols-2 gap-3 mt-6 text-left">
            <div className="p-3.5 rounded-2xl bg-[#F8FAFC] border border-slate-200/70">
              <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                <Mail size={12} className="text-slate-400" />
                <span>Invited Email</span>
              </div>
              <div className="text-xs font-bold text-slate-800 truncate" title={invitationData?.email}>
                {invitationData?.email}
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-[#F8FAFC] border border-slate-200/70">
              <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                <Briefcase size={12} className="text-[#635BFF]" />
                <span>Assigned Role</span>
              </div>
              <div className="text-xs font-bold text-slate-800 truncate" title={invitationData?.department}>
                {invitationData?.department || "Accountant"}
              </div>
            </div>
          </div>

          {/* Workspace Access list */}
          <div className="mt-5 p-4 rounded-2xl bg-slate-50 border border-slate-100 text-left">
            <div className="text-xs font-bold text-slate-800 mb-2.5">
              Workspace Access
            </div>
            <ul className="space-y-2 text-xs text-slate-600">
              <li className="flex items-start gap-2">
                <ShieldCheck size={14} className="text-[#635BFF] shrink-0 mt-0.5" />
                <span>Full access to general ledger and journal entries.</span>
              </li>
              <li className="flex items-start gap-2">
                <FileSpreadsheet size={14} className="text-[#635BFF] shrink-0 mt-0.5" />
                <span>Ability to generate financial reports and export data.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 size={14} className="text-[#635BFF] shrink-0 mt-0.5" />
                <span>Approval workflows for vendor payments.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Signup Form */}
        <div className="p-8">
          <h3 className="text-sm font-bold text-slate-900 mb-1">
            Complete Your Registration
          </h3>
          <p className="text-xs text-slate-500 mb-5">
            Fill in your account details below to accept the invitation and activate your accountant login.
          </p>

          {acceptMutation.isError && (
            <div className="mb-5 p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700 font-medium flex items-start gap-2">
              <AlertOctagon size={16} className="text-rose-600 shrink-0 mt-0.5" />
              <span>
                {acceptMutation.error instanceof Error
                  ? acceptMutation.error.message
                  : "Failed to accept invitation. Please verify your details."}
              </span>
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
            <div>
              <label
                htmlFor="fullName"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                Full Name <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <User size={16} />
                </div>
                <input
                  id="fullName"
                  type="text"
                  placeholder="e.g. Sarah Jenkins"
                  disabled={acceptMutation.isPending}
                  className="w-full pl-10 pr-4 py-2.5 bg-[#F8FAFC] border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-[#635BFF] focus:bg-white focus:ring-2 focus:ring-[#635BFF]/15 disabled:opacity-50"
                  {...register("fullName")}
                />
              </div>
              {errors.fullName && (
                <p className="mt-1 text-xs text-rose-600">
                  {errors.fullName.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="phoneNumber"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                Phone Number <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Phone size={16} />
                </div>
                <input
                  id="phoneNumber"
                  type="tel"
                  placeholder="e.g. +1 555 123 4567"
                  disabled={acceptMutation.isPending}
                  className="w-full pl-10 pr-4 py-2.5 bg-[#F8FAFC] border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-[#635BFF] focus:bg-white focus:ring-2 focus:ring-[#635BFF]/15 disabled:opacity-50"
                  {...register("phoneNumber")}
                />
              </div>
              {errors.phoneNumber && (
                <p className="mt-1 text-xs text-rose-600">
                  {errors.phoneNumber.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                Password <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Lock size={16} />
                </div>
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Min. 8 characters"
                  disabled={acceptMutation.isPending}
                  className="w-full pl-10 pr-10 py-2.5 bg-[#F8FAFC] border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-[#635BFF] focus:bg-white focus:ring-2 focus:ring-[#635BFF]/15 disabled:opacity-50"
                  {...register("password")}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {errors.password && (
                <p className="mt-1 text-xs text-rose-600">
                  {errors.password.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={acceptMutation.isPending}
              className="w-full mt-2 py-3 rounded-xl bg-[#635BFF] hover:bg-[#5248E5] text-white text-sm font-semibold shadow-sm transition-all flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer"
            >
              {acceptMutation.isPending ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  <span>Creating Account...</span>
                </>
              ) : (
                <>
                  <span>Accept Invitation</span>
                  <ArrowRight size={16} />
                </>
              )}
            </button>
          </form>

          <p className="text-[11px] text-slate-400 text-center mt-5">
            By accepting, you agree to FinScrybe's Terms of Service and Privacy Policy.
          </p>
        </div>
      </div>
    </div>
  );
}
