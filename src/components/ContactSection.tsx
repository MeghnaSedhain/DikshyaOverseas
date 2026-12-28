import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MapPin,
  Phone,
  Mail,
  Globe,
  CheckCircle2,
  Send,
  ExternalLink,
  ShieldCheck,
  AlertCircle,
  Loader2,
  X,
} from 'lucide-react';
import { COMPANY_INFO } from '../data/siteData';
import { APPLE_EASE } from './MotionPrimitives';

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  message: string;
  acceptedTerms: boolean;
}

const INITIAL_FORM: FormState = {
  fullName: '',
  email: '',
  phone: '',
  message: '',
  acceptedTerms: false,
};

const RECAPTCHA_SITE_KEY = import.meta.env.VITE_RECAPTCHA_SITE_KEY?.trim() || '';

// Formspree configuration: set VITE_FORMSPREE_FORM_ID (or full VITE_FORM_ENDPOINT) in .env
const FORMSPREE_FORM_ID = import.meta.env.VITE_FORMSPREE_FORM_ID?.trim() || '';
const ENV_ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT?.trim() || '';
const FORM_ENDPOINT =
  ENV_ENDPOINT || (FORMSPREE_FORM_ID ? `https://formspree.io/f/${FORMSPREE_FORM_ID}` : '');

interface RecaptchaV3 {
  ready: (callback: () => void) => void;
  execute: (siteKey: string, options: { action: string }) => Promise<string>;
}

declare global {
  interface Window {
    grecaptcha?: RecaptchaV3;
  }
}

function getRecaptchaToken(siteKey: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const execute = () => {
      const recaptcha = window.grecaptcha;
      if (!recaptcha) {
        reject(new Error('Google reCAPTCHA did not initialize. Please try again.'));
        return;
      }

      recaptcha.ready(() => {
        recaptcha
          .execute(siteKey, { action: 'contact_submit' })
          .then(resolve)
          .catch((error: unknown) => {
            const reason =
              error instanceof Error && error.message
                ? ` Google reported: ${error.message}`
                : '';
            reject(
              new Error(
                `Google reCAPTCHA could not verify this request.${reason} Check that the site key is v3 and the current domain is allowed.`
              )
            );
          });
      });
    };

    if (window.grecaptcha) {
      execute();
      return;
    }

    const script = document.createElement('script');
    script.src = `https://www.google.com/recaptcha/api.js?render=${encodeURIComponent(siteKey)}`;
    script.async = true;
    script.defer = true;
    script.onload = execute;
    script.onerror = () =>
      reject(new Error('Google reCAPTCHA could not load. Check your connection and try again.'));
    document.head.appendChild(script);
  });
}

function withTimeout<T>(promise: Promise<T>, milliseconds: number, message: string): Promise<T> {
  return new Promise((resolve, reject) => {
    const timeoutId = window.setTimeout(() => reject(new Error(message)), milliseconds);
    promise.then(
      (value) => {
        window.clearTimeout(timeoutId);
        resolve(value);
      },
      (error: unknown) => {
        window.clearTimeout(timeoutId);
        reject(error);
      }
    );
  });
}

export default function ContactSection() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [showCaptchaModal, setShowCaptchaModal] = useState(false);
  const [policyModal, setPolicyModal] = useState<'privacy' | 'terms' | null>(null);
  const [captchaError, setCaptchaError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStage, setSubmitStage] = useState<'captcha' | 'formspree' | 'error' | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submissionSuccess, setSubmissionSuccess] = useState(false);

  const validateFields = () => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (!form.fullName.trim()) nextErrors.fullName = 'Please enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (form.message.trim().length < 10) {
      nextErrors.message = 'Please include a brief message (at least 10 characters).';
    }
    if (!form.acceptedTerms) {
      nextErrors.acceptedTerms = 'Please accept the terms and privacy policy.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    setCaptchaError(null);
    setSubmissionSuccess(false);
    if (!validateFields()) return;
    if (!FORM_ENDPOINT) {
      setSubmitError('Formspree is not configured. Please add its form ID to the app environment.');
      return;
    }
    if (!RECAPTCHA_SITE_KEY) {
      setSubmitError('Google reCAPTCHA is not configured. Please add its v3 site key.');
      return;
    }
    setShowCaptchaModal(true);
    void submitWithToken();
  };

  const submitWithToken = async () => {
    setCaptchaError(null);
    setIsSubmitting(true);
    setSubmitStage('captcha');

    try {
      const token = await withTimeout(
        getRecaptchaToken(RECAPTCHA_SITE_KEY),
        15000,
        'Google reCAPTCHA timed out. Check the v3 site key, allowed domain, and network or browser extensions.'
      );

      setSubmitStage('formspree');
      const controller = new AbortController();
      const timeoutId = window.setTimeout(() => controller.abort(), 20000);
      let res: Response;
      try {
        res = await fetch(FORM_ENDPOINT, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            _subject: `[Dikshya Overseas Contact] ${form.fullName}`,
            _replyto: form.email,
            fullName: form.fullName,
            email: form.email,
            phone: form.phone,
            message: form.message,
            acceptedTerms: form.acceptedTerms,
            'g-recaptcha-response': token,
          }),
          signal: controller.signal,
        });
      } catch (error) {
        if (controller.signal.aborted) {
          throw new Error('Formspree timed out. Please check your connection and try again.');
        }
        throw error;
      } finally {
        window.clearTimeout(timeoutId);
      }

      const data = (await res.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
        errors?: { message?: string }[];
        error_codes?: string[];
        trace_id?: string;
      } | null;

      if (!res.ok) {
        const formspreeMessage =
          data?.errors?.map((item) => item.message).filter(Boolean).join(' ') || data?.error;
        const invalidRecaptchaKeys =
          data?.error_codes?.includes('invalid-keys') ||
          /error_codes=\[invalid-keys\]/i.test(formspreeMessage || '');
        if (invalidRecaptchaKeys) {
          const traceId =
            data?.trace_id || formspreeMessage?.match(/trace_id=([\w-]+)/i)?.[1];
          const traceReference = traceId ? ` Reference: ${traceId}.` : '';
          throw new Error(
            `Formspree rejected the reCAPTCHA keys. Enter the matching Google v3 secret key in Formspree's Custom Key setting, not the public site key.${traceReference}`
          );
        }
        throw new Error(
          formspreeMessage ||
            `Submission failed (${res.status}). Please try again or email us directly.`
        );
      }

      setForm(INITIAL_FORM);
      setErrors({});
      setSubmitError(null);
      setSubmissionSuccess(true);
      setShowCaptchaModal(false);
      setSubmitStage(null);
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : 'Could not submit right now. Please try again or email us directly.';
      setSubmitError(msg);
      setCaptchaError(msg);
      setSubmitStage('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCloseCaptchaModal = () => {
    if (isSubmitting) return;
    setShowCaptchaModal(false);
    setCaptchaError(null);
  };

  return (
    <section
      id="contact"
      data-nav-theme="light"
      className="relative bg-white text-[#0D0C0C] py-20 sm:py-28 overflow-hidden"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16 items-start">
          {/* Left: Verified Contact Info & Google Maps */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <div className="mb-5 flex items-center gap-3">
                <span className="h-[1px] w-8 bg-[#E31E24]" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#E31E24]">
                  Direct Channels
                </span>
              </div>
              <h2 className="font-display text-[clamp(2rem,3.6vw,3rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[#0D0C0C]">
                Start a Meaningful Conversation.
              </h2>
              <p className="mt-4 text-[15.5px] leading-[1.7] text-[#54514F]">
                Reach our Kathmandu head office for international staffing partnerships, demand
                consultations, or candidate inquiries.
              </p>
            </div>

            <div className="space-y-3.5">
              <div className="flex items-start gap-4 rounded-xl border border-[#E7E7E5] bg-[#F8F8F7] p-4">
                <MapPin className="h-5 w-5 text-[#E31E24] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#736F6C]">
                    Office Location
                  </p>
                  <p className="text-sm font-medium text-[#0D0C0C] mt-0.5">{COMPANY_INFO.address}</p>
                </div>
              </div>

              <a
                href={COMPANY_INFO.phoneHref}
                className="flex items-start gap-4 rounded-xl border border-[#E7E7E5] bg-[#F8F8F7] p-4 transition-colors hover:border-[#E31E24]"
              >
                <Phone className="h-5 w-5 text-[#E31E24] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#736F6C]">
                    Direct Phone
                  </p>
                  <p className="text-sm font-medium text-[#0D0C0C] mt-0.5">{COMPANY_INFO.phone}</p>
                </div>
              </a>

              <a
                href={COMPANY_INFO.emailHref}
                className="flex items-start gap-4 rounded-xl border border-[#E7E7E5] bg-[#F8F8F7] p-4 transition-colors hover:border-[#E31E24]"
              >
                <Mail className="h-5 w-5 text-[#E31E24] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#736F6C]">
                    Email
                  </p>
                  <p className="text-sm font-medium text-[#0D0C0C] mt-0.5">{COMPANY_INFO.email}</p>
                </div>
              </a>

              <a
                href={COMPANY_INFO.website}
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-4 rounded-xl border border-[#E7E7E5] bg-[#F8F8F7] p-4 transition-colors hover:border-[#E31E24]"
              >
                <Globe className="h-5 w-5 text-[#E31E24] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#736F6C]">
                    Official Website
                  </p>
                  <p className="text-sm font-medium text-[#0D0C0C] mt-0.5">
                    www.dikshyaoverseas.com
                  </p>
                </div>
              </a>
            </div>

            {/* Google Maps Embed */}
            <div>
              <div className="overflow-hidden rounded-2xl border border-[#DFDFDC] bg-[#ECECEB]">
                <iframe
                  title="Dikshya Overseas Location — Tilganga Marg, Kathmandu"
                  src={COMPANY_INFO.mapsEmbedUrl}
                  className="h-56 w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <a
                href={COMPANY_INFO.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#E31E24] hover:underline"
              >
                Open in Google Maps
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>

          {/* One contact form; reCAPTCHA appears only after submission. */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: APPLE_EASE }}
              className="rounded-2xl bg-[#F0EFED] p-6 sm:p-10"
            >
              <AnimatePresence>
                {submissionSuccess && (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    role="status"
                    aria-live="polite"
                    className="mb-6 flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800"
                  >
                    <CheckCircle2 className="h-5 w-5 shrink-0" />
                    <span>Your inquiry was submitted successfully. You can send another message below.</span>
                  </motion.div>
                )}
              </AnimatePresence>

              <motion.form
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                onSubmit={handleFormSubmit}
                noValidate
                className="space-y-5"
              >
                    <div className="mb-8">
                      <h2 className="font-display text-3xl font-bold tracking-[-0.03em] text-[#222] sm:text-4xl">
                        Ready To Get Started?
                      </h2>
                      <p className="mt-2 text-sm text-[#686563]">
                        Your email address will not be published. Required fields are marked.
                      </p>
                    </div>

                    <div>
                      <label htmlFor="fullName" className="sr-only">
                        Your name *
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        value={form.fullName}
                        onChange={(e) => {
                          setForm({ ...form, fullName: e.target.value });
                          if (errors.fullName) setErrors({ ...errors, fullName: undefined });
                        }}
                        placeholder="Your name"
                        autoComplete="name"
                        className="w-full rounded-xl border border-[#D7D6D2] bg-[#FCFBF8] px-5 py-5 text-base text-[#0D0C0C] outline-none transition-colors placeholder:text-[#8CA0BD] focus:border-[#E31E24] focus:ring-2 focus:ring-[#E31E24]/15"
                      />
                      {errors.fullName && (
                        <p className="mt-1 text-xs text-[#C2181E]">{errors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="email" className="sr-only">
                        Email *
                      </label>
                      <input
                        id="email"
                        type="email"
                        value={form.email}
                        onChange={(e) => {
                          setForm({ ...form, email: e.target.value });
                          if (errors.email) setErrors({ ...errors, email: undefined });
                        }}
                        placeholder="Email"
                        autoComplete="email"
                        className="w-full rounded-xl border border-[#D7D6D2] bg-[#FCFBF8] px-5 py-5 text-base text-[#0D0C0C] outline-none transition-colors placeholder:text-[#8CA0BD] focus:border-[#E31E24] focus:ring-2 focus:ring-[#E31E24]/15"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-[#C2181E]">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="phone" className="sr-only">
                        Phone number
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="Enter number"
                        autoComplete="tel"
                        className="w-full rounded-xl border border-[#D7D6D2] bg-[#FCFBF8] px-5 py-5 text-base text-[#0D0C0C] outline-none transition-colors placeholder:text-[#8CA0BD] focus:border-[#E31E24] focus:ring-2 focus:ring-[#E31E24]/15"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="sr-only"
                      >
                        Write a message *
                      </label>
                      <textarea
                        id="message"
                        rows={4}
                        value={form.message}
                        onChange={(e) => {
                          setForm({ ...form, message: e.target.value });
                          if (errors.message) setErrors({ ...errors, message: undefined });
                        }}
                        placeholder="Write a message..."
                        className="w-full resize-none rounded-xl border border-[#D7D6D2] bg-[#FCFBF8] px-5 py-5 text-base text-[#0D0C0C] outline-none transition-colors placeholder:text-[#8CA0BD] focus:border-[#E31E24] focus:ring-2 focus:ring-[#E31E24]/15"
                      />
                      {errors.message && (
                        <p className="mt-1 text-xs text-[#C2181E]">{errors.message}</p>
                      )}
                    </div>

                    <div>
                      <div className="flex items-start gap-3 text-sm text-[#686563]">
                        <input
                          id="acceptedTerms"
                          type="checkbox"
                          checked={form.acceptedTerms}
                          aria-label="Accept the terms and privacy policy"
                          onChange={(e) => {
                            setForm({ ...form, acceptedTerms: e.target.checked });
                            if (errors.acceptedTerms) {
                              setErrors({ ...errors, acceptedTerms: undefined });
                            }
                          }}
                          className="mt-0.5 h-5 w-5 shrink-0 accent-[#2B2A29]"
                        />
                        <div>
                          Accept{' '}
                          <button
                            type="button"
                            onClick={() => setPolicyModal('terms')}
                            className="text-[#2B2A29] underline underline-offset-2"
                          >
                            terms
                          </button>{' '}
                          and{' '}
                          <button
                            type="button"
                            onClick={() => setPolicyModal('privacy')}
                            className="text-[#2B2A29] underline underline-offset-2"
                          >
                            privacy policy
                          </button>
                          .
                        </div>
                      </div>
                      {errors.acceptedTerms && (
                        <p className="mt-1 text-xs text-[#C2181E]">{errors.acceptedTerms}</p>
                      )}
                    </div>

                    {submitError && (
                      <div className="flex items-start gap-2.5 rounded-xl border border-[#E31E24]/30 bg-[#E31E24]/5 p-3.5 text-xs text-[#C2181E]">
                        <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                        <span>{submitError}</span>
                      </div>
                    )}

                    <div className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                      <button
                        type="submit"
                        className="group inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-full bg-[#2B2A29] px-8 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#171616] cursor-pointer"
                      >
                        Send Message
                        <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                      </button>

                      <span className="inline-flex items-center gap-1.5 text-[11px] text-[#736F6C]">
                        <ShieldCheck className="h-3.5 w-3.5 text-[#E31E24]" />
                        Protected by Google reCAPTCHA
                      </span>
                    </div>

              </motion.form>
            </motion.div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {policyModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-policy-title"
            onClick={() => setPolicyModal(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg rounded-2xl bg-[#181717] p-7 text-white shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setPolicyModal(null)}
                aria-label="Close policy"
                className="absolute right-4 top-4 rounded-full p-2 text-white/70 hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
              <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D4D2CF]">
                {COMPANY_INFO.legalName}
              </p>
              <h3 id="contact-policy-title" className="mb-4 font-display text-2xl font-bold">
                {policyModal === 'privacy' ? 'Privacy Policy' : 'Terms & Conditions'}
              </h3>
              <p className="text-sm leading-relaxed text-[#D2CFCC]">
                {policyModal === 'privacy'
                  ? 'Information submitted through our inquiry forms is used strictly by Dikshya Overseas Pvt. Ltd. to respond to employer staffing requests, candidate inquiries, and official recruitment correspondence. We do not sell or distribute personal contact data to unauthorized third parties. For data inquiries, email info@dikshyaoverseas.com.'
                  : 'Content on this website provides general corporate information regarding Dikshya Overseas Pvt. Ltd. services, sectors, and destination corridors. Specific employment roles, terms, and deployment conditions are governed solely by verified demand documents, official contracts, and applicable foreign employment regulations.'}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Google reCAPTCHA v3 verification progress */}
      <AnimatePresence>
        {showCaptchaModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="recaptcha-modal-title"
            onClick={handleCloseCaptchaModal}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.28, ease: APPLE_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md rounded-2xl border border-[#DFDFDC] bg-white p-7 text-center shadow-2xl"
            >
              <button
                type="button"
                onClick={handleCloseCaptchaModal}
                disabled={isSubmitting}
                aria-label="Cancel verification"
                className="absolute right-4 top-4 rounded-full p-2 text-[#736F6C] transition-colors hover:bg-[#ECECEB] hover:text-[#0D0C0C] disabled:opacity-40 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#E31E24]/10 text-[#E31E24]">
                <ShieldCheck className="h-6 w-6" />
              </span>

              <h3
                id="recaptcha-modal-title"
                className="font-display text-xl font-bold text-[#0D0C0C]"
              >
                {submitStage === 'error' ? 'Submission Needs Attention' : 'Securing Your Inquiry'}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#54514F]">
                {submitStage === 'error'
                  ? 'Your inquiry could not be submitted. See the details below.'
                  : submitStage === 'formspree'
                  ? 'Verification complete. Sending your inquiry securely.'
                  : 'Google reCAPTCHA is verifying your submission.'}
              </p>

              <div className="mt-6 flex justify-center">
                {isSubmitting ? (
                  <div
                    role="status"
                    aria-live="polite"
                    className="flex items-center gap-2.5 py-6 text-sm font-medium text-[#2B2A29]"
                  >
                    <Loader2 className="h-5 w-5 animate-spin text-[#E31E24]" />
                    <span>
                      {submitStage === 'formspree'
                        ? 'Sending inquiry...'
                        : 'Verifying with Google...'}
                    </span>
                  </div>
                ) : null}
              </div>

              {captchaError && (
                <p className="mt-4 flex items-center justify-center gap-1.5 text-xs text-[#C2181E]">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                  <span>{captchaError}</span>
                </p>
              )}

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
