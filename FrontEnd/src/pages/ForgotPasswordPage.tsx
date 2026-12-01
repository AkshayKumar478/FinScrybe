import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import {
  Mail,
  ArrowLeft,
  Loader2,
  CheckCircle2,
  AlertCircle,
  KeyRound,
  ShieldCheck,
  Building,
  Briefcase,
} from "lucide-react";
import { passwordRecoveryApi } from "../services/passwordRecoveryApi";
import {
  forgotPasswordSchema,
  type ForgotPasswordFormValues,
} from "../schemas/passwordRecovery.schema";
import { ActorType } from "../constants/actorEnums";

function getValidActorType(param: string | null): ActorType | null {
  if (param === ActorType.ADMIN) return ActorType.ADMIN;
  if (param === ActorType.ACCOUNTANT) return ActorType.ACCOUNTANT;
  if (param === ActorType.COMPANY_ADMIN) return ActorType.COMPANY_ADMIN;
  return null;
}

function getActorBadge(actorType: ActorType) {
  switch (actorType) {
    case ActorType.ADMIN:
      return {
        label: "Super Admin Portal",
        icon: ShieldCheck,
        loginPath: "/admin/login",
      };
    case ActorType.ACCOUNTANT:
      return {
        label: "Accountant Portal",
        icon: Briefcase,
        loginPath: "/accountant/login",
      };
    case ActorType.COMPANY_ADMIN:
      return {
        label: "Company Admin Portal",
        icon: Building,
        loginPath: "/login",
      };
  }
}

export function ForgotPasswordPage() {
  const [searchParams] = useSearchParams();
  const actorTypeParam = searchParams.get("actorType");
  const actorType = getValidActorType(actorTypeParam);
  const portalInfo = actorType ? getActorBadge(actorType) : null;

  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordFormValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: "",
    },
  });

  const mutation = useMutation({
    mutationFn: (values: ForgotPasswordFormValues) => {
      if (!actorType) {
        throw new Error("Choose a sign-in portal before requesting a reset link.");
      }

      return passwordRecoveryApi.requestPasswordReset({
        email: values.email,
        actorType,
      });
    },
    onSuccess: () => {
      setSubmitted(true);
    },
  });

  const onSubmit = (values: ForgotPasswordFormValues) => {
    mutation.mutate(values);
  };

  if (!portalInfo) {
    return (
      <div className="min-h-screen bg-[#F4F6FA] flex flex-col justify-center items-center p-4 sm:p-6 font-sans text-slate-900 antialiased">
        <div className="w-full max-w-md bg-white rounded-3xl border border-slate-200/80 shadow-[0_10px_35px_rgba(15,23,42,0.05)] p-8 sm:p-10">
          <div className="text-center mb-6">
            <div className="text-2xl font-black tracking-tight select-none mb-3">
              <span className="text-[#0B132B]">Fin</span>
              <span className="text-[#635BFF]">Scrybe</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
              Choose Your Sign-in Portal
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-2 leading-relaxed">
              Select the account type you use to sign in before requesting a password reset.
            </p>
          </div>

          <div className="space-y-3">
            {[
              { actorType: ActorType.ADMIN, label: "Super Admin", icon: ShieldCheck },
              { actorType: ActorType.COMPANY_ADMIN, label: "Company Admin", icon: Building },
              { actorType: ActorType.ACCOUNTANT, label: "Accountant", icon: Briefcase },
            ].map(({ actorType: portalActorType, label, icon: Icon }) => (
              <Link
                key={portalActorType}
                to={`/forgot-password?actorType=${portalActorType}`}
                className="w-full inline-flex items-center justify-between gap-3 p-4 rounded-xl border border-slate-200 bg-white hover:border-[#635BFF] hover:bg-indigo-50/40 transition-colors"
              >
                <span className="inline-flex items-center gap-3 text-sm font-semibold text-slate-800">
                  <Icon size={18} className="text-[#635BFF]" />
                  {label}
                </span>
                <span className="text-xs font-medium text-slate-500">Select</span>
              </Link>
            ))}
          </div>

          <div className="mt-6 text-center">
            <Link to="/" className="text-xs font-semibold text-slate-500 hover:text-slate-800">
              <ArrowLeft size={14} className="inline mr-1" />
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const PortalIcon = portalInfo.icon;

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
            <span>{portalInfo.label}</span>
          </div>
        </div>

        {submitted ? (
          /* Success state with neutral confirmation */
          <div className="text-center space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto shadow-xs">
              <CheckCircle2 size={30} />
            </div>

            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                Check Your Email
              </h1>
              <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                If an account matches those details, a reset link will be sent.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 text-xs text-slate-500 leading-relaxed text-left">
              The reset link will expire in 30 minutes. If you do not see the email, please check your spam folder or verify you entered the correct address.
            </div>

            <div className="pt-2">
              <Link
                to={portalInfo.loginPath}
                className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-[#635BFF] hover:bg-[#5248E5] text-white text-sm font-semibold shadow-sm transition-all"
              >
                <ArrowLeft size={16} />
                <span>Return to Login</span>
              </Link>
            </div>
          </div>
        ) : (
          /* Request form */
          <div>
            <div className="text-center mb-6">
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-[#635BFF] flex items-center justify-center mx-auto mb-3 shadow-xs">
                <KeyRound size={22} />
              </div>
              <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
                Forgot Password
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 mt-1.5 font-normal">
                Enter your registered work email and we will send you a secure link to reset your password.
              </p>
            </div>

            {/* API error alert */}
            {mutation.isError && (
              <div className="mb-5 p-3.5 rounded-xl bg-rose-50 border border-rose-200 flex items-start gap-2.5 text-xs text-rose-800 font-medium">
                <AlertCircle size={16} className="text-rose-600 shrink-0 mt-0.5" />
                <span>
                  {mutation.error instanceof Error
                    ? mutation.error.message
                    : "Unable to process request. Please try again."}
                </span>
              </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
              <div>
                <label
                  htmlFor="forgot-email"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Work Email Address
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <Mail size={16} />
                  </div>
                  <input
                    id="forgot-email"
                    type="email"
                    placeholder="name@company.com"
                    autoComplete="email"
                    disabled={mutation.isPending}
                    className="w-full pl-10 pr-4 py-3 bg-[#F4F7FB] border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-[#635BFF] focus:bg-white focus:ring-2 focus:ring-[#635BFF]/15 disabled:opacity-50"
                    {...register("email")}
                  />
                </div>
                {errors.email && (
                  <p className="mt-1.5 text-xs text-rose-600 font-medium">
                    {errors.email.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={mutation.isPending}
                className="w-full py-3 rounded-xl bg-[#635BFF] hover:bg-[#5248E5] text-white text-sm font-semibold shadow-sm transition-all flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer"
              >
                {mutation.isPending ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    <span>Sending Reset Link...</span>
                  </>
                ) : (
                  <span>Send Reset Link</span>
                )}
              </button>
            </form>

            <div className="mt-6 text-center">
              <Link
                to={portalInfo.loginPath}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-800 transition-colors"
              >
                <ArrowLeft size={14} />
                <span>Back to Login</span>
              </Link>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="mt-6 text-center text-xs text-slate-400">
        © 2026 FinScrybe Financial Intelligence. All rights reserved.
      </footer>
    </div>
  );
}
export default ForgotPasswordPage;
