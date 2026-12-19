"use client";

import { useState, type MouseEvent } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useRouter } from "next/navigation";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Mail01Icon,
  GoogleIcon,
  ArrowRight01Icon,
  UserIcon,
  LockPasswordIcon
} from "@hugeicons/core-free-icons";
import { useSignup } from "@/hooks/useAuth";
import PasswordChecklist from "@/components/ui/PasswordChecklist";
import PasswordInput from "@/components/ui/PasswordInput";

export default function SignupForm() {
  const router = useRouter();
  const signupMutation = useSignup();
  const [googleLoading, setGoogleLoading] = useState(false);
  const [emailRedirecting, setEmailRedirecting] = useState(false);

  const formik = useFormik({
    initialValues: {
      fullname: "",
      email: "",
      password: "",
    },
    validationSchema: Yup.object({
      fullname: Yup.string().required("Full name is required"),
      email: Yup.string().email("Invalid email").required("Email is required"),
      password: Yup.string()
        .min(8, "Password must be at least 8 characters")
        .matches(/[A-Z]/, "Password must contain an uppercase letter")
        .matches(/[a-z]/, "Password must contain a lowercase letter")
        .matches(/[0-9]/, "Password must contain a number")
        .matches(/[!@#$%^&*(),.?":{}|<>]/, "Password must contain a special character")
        .required("Password is required"),
    }),
    onSubmit: async (values) => {
      try {
        await signupMutation.mutateAsync(values);
        // Signup sets session cookies — continue straight to role selection.
        setEmailRedirecting(true);
        router.replace("/auth/role-selection");
      } catch (err: unknown) {
        setEmailRedirecting(false);
        formik.setFieldError("fullname", err instanceof Error ? err.message : "Registration failed. Please try again.");
      }
    },
  });

  const googleSignupUrl = `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'}/auth/google`;

  const handleGoogleSignup = (event: MouseEvent<HTMLAnchorElement>) => {
    if (emailLoading || googleLoading) {
      event.preventDefault();
      return;
    }
    event.preventDefault();
    setGoogleLoading(true);
    // Let React paint the pending state before the full-page OAuth redirect.
    window.setTimeout(() => {
      // External navigation to the backend OAuth endpoint.
      window.location.assign(googleSignupUrl);
    }, 150);
  };

  const emailLoading = formik.isSubmitting || signupMutation.isPending || emailRedirecting;

  return (
    <div className="flex flex-col justify-center bg-white px-2 py-4 md:px-4 md:py-6 w-full max-w-md mx-auto">
      <div className="mb-4 text-center">
        <h1 className="text-3xl font-bold mb-3 text-gray-900 tracking-tight">Create Account</h1>
        <p className="text-gray-500 text-sm">
          Join Handyman to manage your service requests with ease.
        </p>
      </div>

      {signupMutation.isError && (
        <div className="mb-6 p-3 bg-red-50 text-red-600 text-sm rounded-xl text-center font-medium">
          {signupMutation.error.message || "Registration failed. Please try again."}
        </div>
      )}

      <form onSubmit={formik.handleSubmit} className="space-y-4">
        {/* Full Name */}
        <div className="space-y-2">
          <label htmlFor="fullname" className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">
            Full Name
          </label>
          <div className="relative group">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-indigo-600 transition-colors">
              <HugeiconsIcon icon={UserIcon} size={20} />
            </div>
            <input
              id="fullname"
              name="fullname"
              type="text"
              placeholder="Emeka Obi"
              className={`w-full pl-12 pr-4 py-3 bg-gray-50 border rounded-2xl text-sm focus:outline-none focus:ring-4 transition-all ${
                formik.touched.fullname && formik.errors.fullname
                  ? "border-red-200 focus:ring-red-100/50"
                  : "border-gray-100 focus:border-indigo-600 focus:ring-indigo-100/50"
              }`}
              value={formik.values.fullname}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
          </div>
          {formik.touched.fullname && formik.errors.fullname && (
            <p className="text-xs text-red-500 ml-1 font-medium">{formik.errors.fullname}</p>
          )}
        </div>

        {/* Email */}
        <div className="space-y-2">
          <label htmlFor="email" className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">
            Email Address
          </label>
          <div className="relative group">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-indigo-600 transition-colors">
              <HugeiconsIcon icon={Mail01Icon} size={20} />
            </div>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="e.g. emeka@homehero.com"
              className={`w-full pl-12 pr-4 py-3 bg-gray-50 border rounded-2xl text-sm focus:outline-none focus:ring-4 transition-all ${
                formik.touched.email && formik.errors.email
                  ? "border-red-200 focus:ring-red-100/50"
                  : "border-gray-100 focus:border-indigo-600 focus:ring-indigo-100/50"
              }`}
              value={formik.values.email}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
          </div>
          {formik.touched.email && formik.errors.email && (
            <p className="text-xs text-red-500 ml-1 font-medium">{formik.errors.email}</p>
          )}
        </div>

        {/* Password */}
        <div className="space-y-2">
          <label htmlFor="password" className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">
            Password
          </label>
          <div className="relative group">
            <div className="absolute z-10 left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-indigo-600 transition-colors pointer-events-none">
              <HugeiconsIcon icon={LockPasswordIcon} size={20} />
            </div>
            <PasswordInput
              id="password"
              name="password"
              placeholder="••••••••"
              autoComplete="new-password"
              className={`w-full pl-12 pr-4 py-3 bg-gray-50 border rounded-2xl text-sm focus:outline-none focus:ring-4 transition-all ${
                formik.touched.password && formik.errors.password
                  ? "border-red-200 focus:ring-red-100/50"
                  : "border-gray-100 focus:border-indigo-600 focus:ring-indigo-100/50"
              }`}
              value={formik.values.password}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
          </div>
          <PasswordChecklist password={formik.values.password} />
          {formik.touched.password && formik.errors.password && (
            <p className="text-xs text-red-500 ml-1 font-medium">{formik.errors.password}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={emailLoading || googleLoading}
          aria-live="polite"
          className="w-full py-3 bg-gray-900 text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-black transition-all shadow-lg shadow-gray-200 active:scale-[0.98] disabled:opacity-70"
        >
          {emailLoading ? (
            <>
              <span aria-hidden="true" className="h-4 w-4 rounded-full border-2 border-white/40 border-t-white animate-spin" />
              {emailRedirecting ? "Taking you to setup…" : "Creating your account…"}
            </>
          ) : (
            <>
              Continue
              <HugeiconsIcon icon={ArrowRight01Icon} size={18} />
            </>
          )}
        </button>
      </form>

      <div className="flex items-center gap-4 my-4">
        <div className="flex-1 h-px bg-gray-100"></div>
        <span className="text-gray-400 text-xs font-bold uppercase tracking-widest">or</span>
        <div className="flex-1 h-px bg-gray-100"></div>
      </div>

      <div className="space-y-3">
        <a
          href={googleSignupUrl}
          onClick={handleGoogleSignup}
          aria-disabled={emailLoading || googleLoading}
          aria-live="polite"
          className={`w-full py-3 bg-white border border-gray-100 text-gray-700 rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-gray-50 transition-all shadow-sm active:scale-[0.98] ${emailLoading || googleLoading ? "opacity-70 cursor-wait" : ""}`}
        >
          {googleLoading ? (
            <>
              <span aria-hidden="true" className="h-4 w-4 rounded-full border-2 border-indigo-200 border-t-indigo-600 animate-spin" />
              Connecting to Google…
            </>
          ) : (
            <>
              <HugeiconsIcon icon={GoogleIcon} size={20} />
              Sign up with Google
            </>
          )}
        </a>
      </div>

      <p className="text-sm text-center mt-4 text-gray-500">
        Already have an account?{" "}
        <a href="/auth/login" className="text-indigo-600 font-bold hover:underline">
          Sign in
        </a>
      </p>
    </div>
  );
}
