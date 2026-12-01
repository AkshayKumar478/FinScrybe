import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useNavigate, Link } from "react-router-dom";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  Loader2,
  AlertCircle,
  ArrowRight,
} from "lucide-react";
import loginPanelBg from "../assets/login_panel_bg.png";
import { accountantApi } from "../services/accountantApi";
import { useAuthStore } from "../store/authStore";
import {
  accountantLoginSchema,
  type AccountantLoginFormValues,
} from "../schemas/accountant.schema";

export function AccountantLoginPage() {
  const navigate = useNavigate();
  const setAccountant = useAuthStore((state) => state.setAccountant);
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<AccountantLoginFormValues>({
    resolver: zodResolver(accountantLoginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const loginMutation = useMutation({
    mutationFn: (values: AccountantLoginFormValues) =>
      accountantApi.login(values),
    onSuccess: (accountantUser) => {
      // Store returned safe accountant profile in Zustand; relying on HTTP-only cookies
      setAccountant({
        ...accountantUser,
        actorType: "ACCOUNTANT",
      });
      navigate("/accountant/dashboard", { replace: true });
    },
  });

  const onSubmit = (values: AccountantLoginFormValues) => {
    loginMutation.mutate(values);
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row font-sans antialiased text-slate-900 bg-[#F8FAFC]">
      {/* Left Column Showcase with Background Image */}
      <section className="hidden lg:flex lg:w-1/2 relative bg-[#0B132B] overflow-hidden flex-col justify-end p-12 xl:p-16 select-none">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-45 mix-blend-luminosity scale-105"
          style={{ backgroundImage: `url(${loginPanelBg})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B132B] via-[#0B132B]/50 to-transparent" />

        {/* Brand mark at top */}
        <div className="absolute top-12 left-12 xl:left-16 z-10">
          <div className="text-3xl font-black tracking-tight select-none">
            <span className="text-white">Fin</span>
            <span className="text-[#635BFF]">Scrybe</span>
          </div>
          <p className="text-xs text-slate-400 mt-1 uppercase tracking-wider font-semibold">
            Accountant Portal
          </p>
        </div>

        {/* Glass card at bottom */}
        <div className="relative z-10 bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/15 max-w-lg shadow-[0_12px_40px_rgba(0,0,0,0.25)]">
          <h2 className="text-xl xl:text-2xl font-extrabold text-white tracking-tight leading-snug mb-3">
            Financial Intelligence For Modern Businesses
          </h2>
          <p className="text-xs xl:text-sm text-slate-300 leading-relaxed font-normal">
            Centralize financial data, automate invoice processing, generate AI-powered insights, and forecast future business performance with FinScrybe.
          </p>
        </div>
      </section>

      {/* Right Column Sign-in Form */}
      <section className="w-full lg:w-1/2 flex flex-col justify-between items-center p-6 sm:p-10 lg:p-12 min-h-screen overflow-y-auto">
        {/* Mobile Header */}
        <div className="lg:hidden w-full max-w-[440px] pt-4 pb-6 text-center">
          <div className="text-3xl font-black tracking-tight">
            <span className="text-[#0B132B]">Fin</span>
            <span className="text-[#635BFF]">Scrybe</span>
          </div>
          <p className="mt-1 text-xs text-slate-500">
            Accountant Workspace
          </p>
        </div>

        {/* Card */}
        <div className="my-auto w-full max-w-[440px] bg-white rounded-[28px] border border-slate-200/80 shadow-[0_10px_35px_rgba(15,23,42,0.04)] p-8 sm:p-10">
          {/* Logo in Card */}
          <div className="text-center mb-6">
            <div className="text-2xl font-black tracking-tight select-none mb-4">
              <span className="text-[#0B132B]">Fin</span>
              <span className="text-[#635BFF]">Scrybe</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Welcome Back
            </h1>
            <p className="text-sm text-slate-500 mt-1.5 font-normal">
              Sign in to access your FinScrybe workspace.
            </p>
          </div>

          {/* Error Message */}
          {loginMutation.isError && (
            <div className="mb-5 p-3.5 rounded-xl bg-rose-50 border border-rose-200 flex items-start gap-2.5 text-xs text-rose-800 font-medium">
              <AlertCircle size={16} className="text-rose-600 shrink-0 mt-0.5" />
              <span>
                {loginMutation.error instanceof Error
                  ? loginMutation.error.message
                  : "Invalid email or password. Please try again."}
              </span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 sm:space-y-5" noValidate>
            <div>
              <label
                htmlFor="accountant-email"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                Email Address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Mail size={16} />
                </div>
                <input
                  id="accountant-email"
                  type="email"
                  placeholder="name@company.com"
                  autoComplete="email"
                  disabled={loginMutation.isPending}
                  className="w-full pl-10 pr-4 py-3 bg-[#F4F7FB] border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-[#635BFF] focus:bg-white focus:ring-2 focus:ring-[#635BFF]/15 disabled:opacity-50"
                  {...register("email")}
                />
              </div>
              {errors.email && (
                <p className="mt-1 text-xs text-rose-600 font-medium">
                  {errors.email.message}
                </p>
              )}
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label
                  htmlFor="accountant-password"
                  className="text-xs font-semibold text-slate-700"
                >
                  Password
                </label>
                <Link
                  to="/forgot-password?actorType=ACCOUNTANT"
                  className="text-xs font-medium text-[#635BFF] hover:underline cursor-pointer"
                >
                  Forgot Password?
                </Link>
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Lock size={16} />
                </div>
                <input
                  id="accountant-password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  autoComplete="current-password"
                  disabled={loginMutation.isPending}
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
                <p className="mt-1 text-xs text-rose-600 font-medium">
                  {errors.password.message}
                </p>
              )}
            </div>

            {/* Remember Me */}
            <div className="flex items-center gap-2 pt-0.5">
              <input
                id="remember-me"
                type="checkbox"
                className="w-4 h-4 rounded border-slate-300 text-[#635BFF] focus:ring-[#635BFF] cursor-pointer"
              />
              <label htmlFor="remember-me" className="text-xs text-slate-600 cursor-pointer">
                Remember Me
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loginMutation.isPending}
              className="w-full py-3 rounded-xl bg-[#635BFF] hover:bg-[#5248E5] text-white text-sm font-semibold shadow-sm transition-all flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer"
            >
              {loginMutation.isPending ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  <span>Signing in...</span>
                </>
              ) : (
                <>
                  <span>Sign In</span>
                  <ArrowRight size={16} />
                </>
              )}
            </button>
          </form>

          {/* Invitation Notice */}
          <div className="mt-6 text-center text-xs text-slate-500">
            Have an invitation link?{" "}
            <span className="text-slate-700 font-medium">
              Click the link in your email to accept.
            </span>
          </div>
        </div>

        {/* Footer */}
        <div className="w-full max-w-[440px] text-center pt-6 pb-2 text-[11px] text-slate-400">
          <p>© 2024 FinScrybe Intelligence. All rights reserved.</p>
          <div className="flex items-center justify-center gap-3 mt-1.5">
            <span className="hover:text-slate-600 cursor-pointer">Privacy Policy</span>
            <span>&bull;</span>
            <span className="hover:text-slate-600 cursor-pointer">Terms of Service</span>
          </div>
        </div>
      </section>
    </div>
  );
}
