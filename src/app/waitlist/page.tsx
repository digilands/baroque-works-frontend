"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowLeft01Icon,
  Mail01Icon,
  UserIcon,
} from "@hugeicons/core-free-icons";
import Call02Icon from "@hugeicons/core-free-icons/Call02Icon";
import { joinWaitlist } from "@/lib/api";
import { ApiError } from "@/lib/api-errors";
import {
  EMPTY_WAITLIST_FORM,
  WAITLIST_CITIES,
  WAITLIST_INTENT_OPTIONS,
  WAITLIST_MAX_SERVICES,
  WAITLIST_SERVICES,
  buildWaitlistPayload,
  countWaitlistServices,
  customServiceCopy,
  hasWaitlistErrors,
  mapServerErrors,
  validatePhone,
  validateWaitlist,
  type WaitlistFieldErrors,
  type WaitlistFormValues,
} from "@/lib/waitlist";
import type { WaitlistIntent } from "@/lib/api";

type WaitlistStep = "role" | "details" | "done";

function fieldClass(hasError: boolean, extra = "") {
  return `w-full rounded-lg border px-4 py-3 transition-colors focus:outline-none focus:ring-2 focus:ring-[#D4A556]/30 ${
    hasError
      ? "border-red-500 bg-red-50/50 focus:border-red-500"
      : "border-[#D8D2C6] bg-white focus:border-[#D4A556]"
  } ${extra}`;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p role="alert" className="mt-1 text-xs font-medium text-red-600">
      {message}
    </p>
  );
}

export default function WaitlistPage() {
  const [step, setStep] = useState<WaitlistStep>("role");
  const [values, setValues] = useState<WaitlistFormValues>(EMPTY_WAITLIST_FORM);
  const [errors, setErrors] = useState<WaitlistFieldErrors>({});
  const [generalErrors, setGeneralErrors] = useState<string[]>([]);
  const [serverError, setServerError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const selectedCount = countWaitlistServices(values);
  const otherCopy = customServiceCopy(values.intent);

  const clearError = (field: keyof WaitlistFieldErrors) => {
    setErrors((previous) =>
      previous[field] ? { ...previous, [field]: undefined } : previous,
    );
  };

  const handleIntentChange = (intent: WaitlistIntent) => {
    setValues((previous) => ({ ...previous, intent }));
    clearError("intent");
  };

  const toggleService = (value: string) => {
    setValues((previous) => ({
      ...previous,
      services: previous.services.includes(value)
        ? previous.services.filter((service) => service !== value)
        : [...previous.services, value],
    }));
    clearError("services");
  };

  const toggleOther = (checked: boolean) => {
    setValues((previous) => ({ ...previous, otherChecked: checked }));
    clearError("services");
    if (!checked) clearError("otherService");
  };

  const handleContinue = () => {
    if (!values.intent) {
      setErrors((previous) => ({
        ...previous,
        intent: "Please choose Handyman or Client",
      }));
      return;
    }

    setErrors((previous) => ({ ...previous, intent: undefined }));
    setStep("details");
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const clientErrors = validateWaitlist(values);
    setErrors(clientErrors);
    setGeneralErrors([]);
    setServerError("");
    if (hasWaitlistErrors(clientErrors)) return;

    setIsSubmitting(true);
    try {
      await joinWaitlist(buildWaitlistPayload(values));
      setStep("done");
    } catch (error) {
      setIsSubmitting(false);
      const apiError = error instanceof ApiError ? error : null;
      const statusCode = apiError?.status ?? 0;

      if (statusCode === 409) {
        setServerError("This email is already on the waitlist.");
        return;
      }

      if (statusCode === 400) {
        const details = apiError?.details as { errors?: unknown[] } | undefined;
        const messages = Array.isArray(details?.errors)
          ? details.errors.map((item) => String(item))
          : [];
        if (messages.length > 0) {
          const mapped = mapServerErrors(messages, {
            otherChecked: values.otherChecked,
          });
          setErrors(mapped.fieldErrors);
          setGeneralErrors(mapped.generalErrors);
          return;
        }
        setServerError(
          apiError?.message || "Please check the form and try again.",
        );
        return;
      }

      setServerError("Something went wrong. Please try again.");
    }
  };

  return (
    <main className="-mx-6 min-h-screen bg-white text-[#1F1B14] lg:grid lg:grid-cols-[minmax(340px,0.82fr)_minmax(0,1.18fr)]">
      <aside className="bg-dark px-6 py-7 text-white dark:bg-black sm:px-8 sm:py-10 lg:flex lg:min-h-screen lg:flex-col lg:gap-10 lg:px-12 lg:py-12">
        <Link href="/" className="inline-flex w-fit items-center text-xl font-bold">
          HandyMan
        </Link>

        <div className="mt-8 max-w-xl lg:mt-0">
          <h1 className="text-3xl font-semibold leading-tight sm:text-4xl lg:text-[40px]">
            Skilled work, booked with confidence.
          </h1>
          <p className="mt-4 max-w-md text-sm leading-7 text-[#D9D2C5] sm:text-base">
            Find trusted help for your home or connect with people who need your
            skills.
          </p>
        </div>

        <div className="mt-8 hidden max-w-lg flex-col gap-6 lg:mt-0 lg:flex">
          <div className="border-t border-white/20 pt-5">
            <h2 className="font-semibold">Vetted service providers</h2>
            <p className="mt-1 text-sm leading-6 text-[#D9D2C5]">
              Providers are checked before they take on work.
            </p>
          </div>
          <div className="border-t border-white/20 pt-5">
            <h2 className="font-semibold">Protected payments</h2>
            <p className="mt-1 text-sm leading-6 text-[#D9D2C5]">
              Payments are protected until the work is confirmed.
            </p>
          </div>
          <div className="border-t border-white/20 pt-5">
            <h2 className="font-semibold">A record that counts</h2>
            <p className="mt-1 text-sm leading-6 text-[#D9D2C5]">
              Every finished job helps build your reputation.
            </p>
          </div>
        </div>
      </aside>

      <section className="px-5 py-7 sm:px-8 sm:py-10 lg:px-14 lg:py-14">
        <div className="mx-auto flex w-full max-w-2xl flex-col gap-8">
          <Link
            href="/"
            className="inline-flex min-h-11 w-fit items-center gap-2 text-sm text-[#6B4A0F] underline-offset-4 hover:underline"
          >
            <HugeiconsIcon icon={ArrowLeft01Icon} size={16} />
            Back to home
          </Link>

          {step === "role" && (
            <section aria-labelledby="waitlist-role-heading" className="space-y-7">
              <div>
                <p className="text-sm text-[#5F584C]">Step 1 of 2</p>
                <h2
                  id="waitlist-role-heading"
                  className="mt-1 text-2xl font-semibold sm:text-3xl"
                >
                  How will you use HandyMan?
                </h2>
              </div>

              <fieldset>
                <legend className="sr-only">Choose how you will use HandyMan</legend>
                <div className="space-y-3">
                  {WAITLIST_INTENT_OPTIONS.map((option) => {
                    const selected = values.intent === option.value;
                    return (
                      <label
                        key={option.value}
                        className={`flex cursor-pointer items-center gap-4 rounded-xl border-2 p-5 transition-colors sm:p-6 ${
                          selected
                            ? "border-[#8A6116] bg-[#FBF0D9]"
                            : "border-[#D8D2C6] bg-white hover:border-[#A89F8F]"
                        }`}
                      >
                        <input
                          type="radio"
                          name="intent"
                          value={option.value}
                          checked={selected}
                          onChange={() => handleIntentChange(option.value)}
                          className="h-5 w-5 shrink-0 accent-[#8A6116]"
                        />
                        <span className="flex flex-col gap-1">
                          <span className="text-base font-semibold sm:text-lg">
                            {option.label === "Handyman"
                              ? "I offer a service"
                              : "I need work done"}
                          </span>
                          <span className="text-sm text-[#5F584C]">
                            {option.hint}
                          </span>
                        </span>
                      </label>
                    );
                  })}
                </div>
                <FieldError message={errors.intent} />
              </fieldset>

              <button
                type="button"
                onClick={handleContinue}
                className="min-h-13 w-full rounded-lg bg-[#E0AC4F] px-5 py-3 font-semibold text-[#1F1B14] transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8A6116]"
              >
                Continue
              </button>
            </section>
          )}

          {step === "details" && (
            <section aria-labelledby="waitlist-details-heading" className="space-y-6">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="text-sm text-[#5F584C]">Step 2 of 2</p>
                  <h2
                    id="waitlist-details-heading"
                    className="mt-1 text-2xl font-semibold sm:text-3xl"
                  >
                    Your details
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setStep("role")}
                  className="min-h-11 text-sm text-[#6B4A0F] underline underline-offset-4"
                >
                  {values.intent === "offer" ? "Handyman" : "Client"} · Change
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div>
                  <label
                    htmlFor="waitlist-name"
                    className="mb-1.5 block text-sm font-medium"
                  >
                    Full name
                  </label>
                  <div className="relative">
                    <HugeiconsIcon
                      icon={UserIcon}
                      size={18}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-[#777064]"
                    />
                    <input
                      id="waitlist-name"
                      type="text"
                      autoComplete="name"
                      value={values.name}
                      onChange={(event) => {
                        setValues((previous) => ({
                          ...previous,
                          name: event.target.value,
                        }));
                        clearError("name");
                      }}
                      className={fieldClass(Boolean(errors.name), "pl-10")}
                      placeholder="Your full name"
                      aria-invalid={Boolean(errors.name)}
                    />
                  </div>
                  <FieldError message={errors.name} />
                </div>

                <div>
                  <label
                    htmlFor="waitlist-email"
                    className="mb-1.5 block text-sm font-medium"
                  >
                    Email address
                  </label>
                  <div className="relative">
                    <HugeiconsIcon
                      icon={Mail01Icon}
                      size={18}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-[#777064]"
                    />
                    <input
                      id="waitlist-email"
                      type="email"
                      autoComplete="email"
                      value={values.email}
                      onChange={(event) => {
                        setValues((previous) => ({
                          ...previous,
                          email: event.target.value,
                        }));
                        clearError("email");
                      }}
                      className={fieldClass(Boolean(errors.email), "pl-10")}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                    />
                  </div>
                  <FieldError message={errors.email} />
                </div>

                <div>
                  <label
                    htmlFor="waitlist-phone"
                    className="mb-1.5 block text-sm font-medium"
                  >
                    WhatsApp number
                  </label>
                  <div className="relative">
                    <HugeiconsIcon
                      icon={Call02Icon}
                      size={18}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-[#777064]"
                    />
                    <input
                      id="waitlist-phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      value={values.phone}
                      onChange={(event) => {
                        setValues((previous) => ({
                          ...previous,
                          phone: event.target.value,
                        }));
                        clearError("phone");
                      }}
                      onBlur={() => {
                        setErrors((previous) => ({
                          ...previous,
                          phone: validatePhone(values.phone),
                        }));
                      }}
                      className={fieldClass(Boolean(errors.phone), "pl-10")}
                      placeholder="0803 123 4567"
                      aria-invalid={Boolean(errors.phone)}
                    />
                  </div>
                  <FieldError message={errors.phone} />
                </div>

                <div>
                  <label
                    htmlFor="waitlist-city"
                    className="mb-1.5 block text-sm font-medium"
                  >
                    City
                  </label>
                  <select
                    id="waitlist-city"
                    value={values.city}
                    onChange={(event) => {
                      setValues((previous) => ({
                        ...previous,
                        city: event.target.value,
                      }));
                      clearError("city");
                    }}
                    className={fieldClass(Boolean(errors.city))}
                    aria-invalid={Boolean(errors.city)}
                  >
                    <option value="">Select your state</option>
                    {WAITLIST_CITIES.map((city) => (
                      <option key={city} value={city}>
                        {city}
                      </option>
                    ))}
                  </select>
                  <FieldError message={errors.city} />
                </div>

                <fieldset>
                  <legend className="mb-2 text-sm font-medium">
                    {values.intent === "offer"
                      ? "What work do you do?"
                      : "What do you need done?"}{" "}
                    <span className="font-normal text-[#5F584C]">
                      Pick all that apply
                    </span>
                  </legend>
                  <div className="flex flex-wrap gap-2">
                    {WAITLIST_SERVICES.map((service) => {
                      const selected = values.services.includes(service.value);
                      return (
                        <label
                          key={service.value}
                          className={`inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border px-4 text-sm transition-colors ${
                            selected
                              ? "border-[#1F1B14] bg-[#1F1B14] text-white"
                              : "border-[#8C8477] bg-white text-[#1F1B14] hover:bg-[#F7F5F0]"
                          }`}
                        >
                          <input
                            type="checkbox"
                            value={service.value}
                            checked={selected}
                            onChange={() => toggleService(service.value)}
                            className="sr-only"
                          />
                          {selected && <span aria-hidden="true">✓</span>}
                          {service.label}
                        </label>
                      );
                    })}
                    <label
                      className={`inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border px-4 text-sm transition-colors ${
                        values.otherChecked
                          ? "border-[#1F1B14] bg-[#1F1B14] text-white"
                          : "border-[#8C8477] bg-white text-[#1F1B14] hover:bg-[#F7F5F0]"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={values.otherChecked}
                        onChange={(event) => toggleOther(event.target.checked)}
                        className="sr-only"
                      />
                      {values.otherChecked && (
                        <span aria-hidden="true">✓</span>
                      )}
                      Other
                    </label>
                  </div>

                  <AnimatePresence initial={false}>
                    {values.otherChecked && (
                      <motion.div
                        key="other-service"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <div className="pt-4">
                          <label
                            htmlFor="waitlist-other-service"
                            className="mb-1.5 block text-sm font-medium"
                          >
                            {otherCopy.label}
                          </label>
                          <input
                            id="waitlist-other-service"
                            type="text"
                            value={values.otherService}
                            onChange={(event) => {
                              setValues((previous) => ({
                                ...previous,
                                otherService: event.target.value,
                              }));
                              clearError("otherService");
                            }}
                            placeholder={otherCopy.placeholder}
                            maxLength={100}
                            className={fieldClass(
                              Boolean(errors.otherService),
                            )}
                            aria-invalid={Boolean(errors.otherService)}
                          />
                          <FieldError message={errors.otherService} />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <p className="mt-2 text-xs text-[#5F584C]">
                    {selectedCount} / {WAITLIST_MAX_SERVICES} selected
                  </p>
                  <FieldError message={errors.services} />
                </fieldset>

                <p className="text-xs leading-5 text-[#5F584C]">
                  We&apos;ll only contact you about HandyMan. You can ask us to
                  remove your details at any time.
                </p>

                {serverError && (
                  <div
                    role="alert"
                    className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm font-medium text-red-700"
                  >
                    {serverError}
                  </div>
                )}

                {generalErrors.length > 0 && (
                  <ul
                    role="alert"
                    className="list-inside list-disc space-y-1 rounded-lg border border-red-200 bg-red-50 p-3 text-sm font-medium text-red-700"
                  >
                    {generalErrors.map((message, index) => (
                      <li key={`${message}-${index}`}>{message}</li>
                    ))}
                  </ul>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="min-h-13 w-full rounded-lg bg-[#E0AC4F] px-5 py-3 font-semibold text-[#1F1B14] transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8A6116] disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {isSubmitting ? "Joining..." : "Join the waitlist"}
                </button>
              </form>
            </section>
          )}

          {step === "done" && (
            <motion.section
              aria-labelledby="waitlist-success-heading"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#FBF0D9] text-2xl text-[#8A6116]">
                <span aria-hidden="true">✓</span>
              </div>
              <div>
                <h2
                  id="waitlist-success-heading"
                  className="text-3xl font-semibold"
                >
                  You&apos;re on the list.
                </h2>
                <p className="mt-2 text-[#5F584C]">
                  Thanks for joining HandyMan. Here&apos;s what happens next.
                </p>
              </div>

              <ol className="space-y-3 text-sm leading-6 sm:text-base">
                <li>We send a confirmation to your email.</li>
                <li>We review the services you selected.</li>
                <li>We keep you updated about HandyMan.</li>
              </ol>

              <div className="space-y-4 rounded-xl border border-[#D8D2C6] p-5 sm:p-6">
                <div>
                  <h3 className="font-semibold">
                    Know someone who should join?
                  </h3>
                  <p className="mt-1 text-sm text-[#5F584C]">
                    Send them the waitlist link.
                  </p>
                </div>
                <a
                  href="https://wa.me/?text=Join%20the%20HandyMan%20waitlist"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-12 items-center justify-center rounded-lg bg-dark px-4 text-sm font-semibold text-white dark:bg-black"
                >
                  Share on WhatsApp
                </a>
              </div>
            </motion.section>
          )}
        </div>
      </section>
    </main>
  );
}
