import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import {
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ArrowLeft,
  Loader2,
  CheckCircle2,
  AlertCircle,
  AlertOctagon,
  ShieldCheck,
  Building,
  Briefcase,
  KeyRound,
} from "lucide-react";
import { passwordRecoveryApi } from "../services/passwordRecoveryApi";
import { ApiError } from "../services/apiClient";
import {
  resetPasswordSchema,
  type ResetPasswordFormValues,
} from "../schemas/passwordRecovery.schema";
import { ActorType } from "../constants/actorEnums";

function parseActorType(param: string | null): ActorType | null {
  if (param === ActorType.ADMIN) return ActorType.ADMIN;
  if (param === ActorType.COMPANY_ADMIN) return ActorType.COMPANY_ADMIN;
  if (param === ActorType.ACCOUNTANT) return ActorType.ACCOUNTANT;
  return null;
}

function getActorPortalDetails(actorType: ActorType | null) {
  switch (actorType) {
    case ActorType.ADMIN:
      return {
        label: "Super Admin Portal",
        icon: ShieldCheck,
        loginPath: "/admin/login",
        forgotPath: "/forgot-password?actorType=ADMIN",
      };
    case ActorType.ACCOUNTANT:
      return {
        label: "Accountant Portal",
        icon: Briefcase,
        loginPath: "/accountant/login",
        forgotPath: "/forgot-password?actorType=ACCOUNTANT",
      };
    case ActorType.COMPANY_ADMIN:
      return {
        label: "Company Admin Portal",
        icon: Building,
        loginPath: "/login",
        forgotPath: "/forgot-password?actorType=COMPANY_ADMIN",
      };
    default:
      return null;
  }
}

export function ResetPasswordPage() {
  const [searchParams] = useSearchParams();
  const rawToken = searchParams.get("token");
  const rawActorType = searchParams.get("actorType");

  const actorType = parseActorType(rawActorType);
  const portalDetails = getActorPortalDetails(actorType) ?? {
    label: "Password Recovery",
    icon: KeyRound,
    loginPath: "/forgot-password",
    forgotPath: "/forgot-password",
  };

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ResetPasswordFormValues>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
  });

  const mutation = useMutation({
    mutationFn: (values: ResetPasswordFormValues) => {
      if (!rawToken || !actorType) {
        throw new Error("Missing required reset credentials.");
      }
      return passwordRecoveryApi.resetPassword({
        token: rawToken,
        actorType,
        newPassword: values.password,
      });
    },
    onSuccess: () => {
      setIsSuccess(true);
    },
  });

  const onSubmit = (values: ResetPasswordFormValues) => {
    mutation.mutate(values);
  };

  const isTokenMissingOrInvalid =
    !rawToken || !/^[a-f\d]{64}$/i.test(rawToken) || !actorType;

  // Render invalid link state if token or actorType is missing / unsupported
  if (isTokenMissingOrInvalid) {
    return (
      <div className="min-h-screen bg-[#F4F6FA] flex flex-col justify-center items-center p-4 sm:p-6 font-sans text-slate-900 antialiased">
        <div className="w-full max-w-md bg-white rounded-3xl border border-slate-200/80 shadow-[0_10px_35px_rgba(15,23,42,0.05)] p-8 sm:p-10 text-center">
          <div className="w-14 h-14 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center mx-auto mb-4">
            <AlertOctagon size={30} />
          </div>

          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight mb-2">
            Invalid Password Reset Link
          </h1>

          <p className="text-xs sm:text-sm text-slate-500 mb-6 leading-relaxed">
            This password reset link is invalid or incomplete. Please ensure you clicked the full link provided in your email or request a new one.
          </p>

          <div className="space-y-3">
            <Link
              to={portalDetails.forgotPath}
              className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-[#635BFF] hover:bg-[#5248E5] text-white text-sm font-semibold shadow-sm transition-all"
            >
              <span>Request New Reset Link</span>
            </Link>

            <Link
              to={portalDetails.loginPath}
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 transition"
            >
              <ArrowLeft size={14} />
              <span>Back to Login</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Success view
  if (isSuccess) {
    return (
      <div className="min-h-screen bg-[#F4F6FA] flex flex-col justify-center items-center p-4 sm:p-6 font-sans text-slate-900 antialiased">
        <div className="w-full max-w-md bg-white rounded-3xl border border-slate-200/80 shadow-[0_10px_35px_rgba(15,23,42,0.05)] p-8 sm:p-10 text-center space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto shadow-xs">
            <CheckCircle2 size={30} />
          </div>

          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
              Password Reset Complete
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
              Your password has been reset successfully. You can now log in to your account with your new password.
            </p>
          </div>

          <div className="pt-3">
            <Link
              to={portalDetails.loginPath}
              className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-[#635BFF] hover:bg-[#5248E5] text-white text-sm font-semibold shadow-sm transition-all"
            >
              <span>Proceed to Login</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const PortalIcon = portalDetails.icon;
  const isUnauthorizedError =
    mutation.error instanceof ApiError && mutation.error.status === 401;

  return (
    <div className="min-h-screen bg-[#F4F6FA] flex flex-col justify-center items-center p-4 sm:p-6 font-sans text-slate-900 antialiased">
      <div className="w-full max-w-md bg-white rounded-3xl border border-slate-200/80 shadow-[0_10px_35px_rgba(15,23,42,0.05)] p-8 sm:p-10">
        {/* Brand header */}
        <div className="text-center mb-6">
          <div className="text-2xl font-black tracking-tight select-none mb-3">
            <span className="text-[#0B132B]">Fin</span>
            <span className="text-[#635BFF]">Scrybe</span>
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100/80 text-[#635BFF] text-xs font-semibold">
            <PortalIcon size={13} />
            <span>{portalDetails.label}</span>
          </div>
        </div>

        <div className="text-center mb-6">
          <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-[#635BFF] flex items-center justify-center mx-auto mb-3 shadow-xs">
            <KeyRound size={22} />
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            Reset Your Password
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1.5 font-normal">
            Choose a strong new password between 8 and 128 characters.
          </p>
        </div>

        {/* API Error Alert / Expired Link State */}
        {mutation.isError && (
          <div className="mb-5 p-4 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-800 font-medium">
            <div className="flex items-start gap-2.5">
              <AlertCircle size={16} className="text-rose-600 shrink-0 mt-0.5" />
              <div>
                <p>
                  {mutation.error instanceof Error
                    ? mutation.error.message
                    : "Unable to reset password. Please try again."}
                </p>
                {isUnauthorizedError && (
                  <p className="mt-2 text-rose-700">
                    <Link
                      to={portalDetails.forgotPath}
                      className="underline font-bold hover:text-rose-900"
                    >
                      Click here to request a new reset link.
                    </Link>
                  </p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
          <div>
            <label
              htmlFor="new-password"
              className="block text-xs font-semibold text-slate-700 mb-1.5"
            >
              New Password <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Lock size={16} />
              </div>
              <input
                id="new-password"
                type={showPassword ? "text" : "password"}
                placeholder="8–128 characters"
                autoComplete="new-password"
                disabled={mutation.isPending}
                className="w-full pl-10 pr-11 py-3 bg-[#F4F7FB] border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-[#635BFF] focus:bg-white focus:ring-2 focus:ring-[#635BFF]/15 disabled:opacity-50"
                {...register("password")}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600 cursor-pointer"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            {errors.password && (
              <p className="mt-1.5 text-xs text-rose-600 font-medium">
                {errors.password.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="confirm-password"
              className="block text-xs font-semibold text-slate-700 mb-1.5"
            >
              Confirm New Password <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Lock size={16} />
              </div>
              <input
                id="confirm-password"
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Confirm your password"
                autoComplete="new-password"
                disabled={mutation.isPending}
                className="w-full pl-10 pr-11 py-3 bg-[#F4F7FB] border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-[#635BFF] focus:bg-white focus:ring-2 focus:ring-[#635BFF]/15 disabled:opacity-50"
                {...register("confirmPassword")}
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600 cursor-pointer"
                aria-label={showConfirmPassword ? "Hide password" : "Show password"}
              >
                {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            {errors.confirmPassword && (
              <p className="mt-1.5 text-xs text-rose-600 font-medium">
                {errors.confirmPassword.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={mutation.isPending}
            className="w-full py-3 rounded-xl bg-[#635BFF] hover:bg-[#5248E5] text-white text-sm font-semibold shadow-sm transition-all flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer mt-2"
          >
            {mutation.isPending ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                <span>Resetting Password...</span>
              </>
            ) : (
              <span>Reset Password</span>
            )}
          </button>
        </form>

        <div className="mt-6 text-center">
          <Link
            to={portalDetails.loginPath}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-800 transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Cancel and return to Login</span>
          </Link>
        </div>
      </div>

      <footer className="mt-6 text-center text-xs text-slate-400">
        © 2026 FinScrybe Financial Intelligence. All rights reserved.
      </footer>
    </div>
  );
}
export default ResetPasswordPage;
