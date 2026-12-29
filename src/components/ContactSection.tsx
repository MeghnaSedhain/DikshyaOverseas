import React, { useEffect, useRef, useState } from 'react';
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

declare global {
  interface Window {
    grecaptcha?: {
      reset?: () => void;
    };
    onRecaptchaSubmit?: (token: string) => void;
  }
}

export default function ContactSection() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [policyModal, setPolicyModal] = useState<'privacy' | 'terms' | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submissionSuccess, setSubmissionSuccess] = useState(false);

  const onSubmitRef = useRef<(token: string) => void>(() => {});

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

  const resetRecaptcha = () => {
    try {
      window.grecaptcha?.reset?.();
    } catch {
      // ignore if script has not finished initializing
    }
  };

  const submitFormWithToken = async (token: string) => {
    if (isSubmitting) return;
    setSubmitError(null);
    setSubmissionSuccess(false);

    if (!validateFields()) {
      resetRecaptcha();
      return;
    }
    if (!FORM_ENDPOINT) {
      setSubmitError('Formspree is not configured. Please add its form ID to the app environment.');
      resetRecaptcha();
      return;
    }

    setIsSubmitting(true);
    try {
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
            `Formspree rejected the reCAPTCHA keys. Enter the matching Google secret key in Formspree's Custom Key setting, not the public site key.${traceReference}`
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
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : 'Could not submit right now. Please try again or email us directly.';
      setSubmitError(msg);
    } finally {
      resetRecaptcha();
      setIsSubmitting(false);
    }
  };

  onSubmitRef.current = (token: string) => {
    void submitFormWithToken(token);
  };

  useEffect(() => {
    if (!RECAPTCHA_SITE_KEY) return;

    window.onRecaptchaSubmit = (token: string) => {
      onSubmitRef.current(token);
    };

    const existing = document.querySelector<HTMLScriptElement>(
      'script[src="https://www.google.com/recaptcha/api.js"]'
    );
    if (!existing) {
      const script = document.createElement('script');
      script.src = 'https://www.google.com/recaptcha/api.js';
      script.async = true;
      script.defer = true;
      document.head.appendChild(script);
    }

    return () => {
      delete window.onRecaptchaSubmit;
    };
  }, []);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    setSubmitError(null);
    setSubmissionSuccess(false);
    if (!validateFields()) return;
    if (!FORM_ENDPOINT) {
      setSubmitError('Formspree is not configured. Please add its form ID to the app environment.');
      return;
    }
    if (!RECAPTCHA_SITE_KEY) {
      setSubmitError(
        'Google Invisible reCAPTCHA is not configured. Please add your site key to VITE_RECAPTCHA_SITE_KEY in .env.'
      );
    }
  };

  return (
    <section
      id="contact"
      data-nav-theme="light"
      className="relative bg-white text-[#0D0C0C] pt-20 sm:pt-28 pb-0 overflow-hidden"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16 items-start">
          {/* Left: Verified Contact Info & Google Maps */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <div className="mb-5">
                <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#E31E24]">
                  Direct Channels
                </span>
              </div>
              <h2 className="font-display text-[clamp(2rem,3.6vw,3rem)] font-medium leading-[1.08] tracking-[-0.03em] text-[#0D0C0C]">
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
                      <h2 className="font-display text-3xl font-medium tracking-[-0.03em] text-[#222] sm:text-4xl">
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
                        disabled={isSubmitting}
                        className={`group inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-full bg-[#2B2A29] px-8 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#171616] disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer ${
                          RECAPTCHA_SITE_KEY ? 'g-recaptcha' : ''
                        }`}
                        data-sitekey={RECAPTCHA_SITE_KEY || undefined}
                        data-callback="onRecaptchaSubmit"
                        data-action="submit"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" />
                            <span>Sending...</span>
                          </>
                        ) : (
                          <>
                            <span>Send Message</span>
                            <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                          </>
                        )}
                      </button>

                      <span className="inline-flex items-center gap-1.5 text-[11px] text-[#736F6C]">
                        <ShieldCheck className="h-3.5 w-3.5 text-[#E31E24] shrink-0" />
                        <span>
                          Protected by Invisible reCAPTCHA (
                          <a
                            href="https://policies.google.com/privacy"
                            target="_blank"
                            rel="noreferrer"
                            className="underline hover:text-[#2B2A29]"
                          >
                            Privacy
                          </a>
                          {' · '}
                          <a
                            href="https://policies.google.com/terms"
                            target="_blank"
                            rel="noreferrer"
                            className="underline hover:text-[#2B2A29]"
                          >
                            Terms
                          </a>
                          )
                        </span>
                      </span>
                    </div>

              </motion.form>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Full-Width Google Maps Band */}
      <div className="mt-16 sm:mt-20 w-full">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10 mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="text-sm text-[#54514F]">
            <span className="font-semibold text-[#0D0C0C]">Find Us:</span> {COMPANY_INFO.address}
          </div>
          <a
            href={COMPANY_INFO.mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E31E24] hover:underline"
          >
            Open in Google Maps
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>
        <div className="relative h-[320px] sm:h-[440px] w-full overflow-hidden border-y border-[#DFDFDC] bg-[#ECECEB]">
          <iframe
            title="Dikshya Overseas Location — Tilganga Marg, Kathmandu"
            src={COMPANY_INFO.mapsEmbedUrl}
            width="100%"
            height="100%"
            allowFullScreen
            style={{ border: 0 }}
            className="absolute inset-0 block h-full w-full border-0"
            referrerPolicy="no-referrer-when-downgrade"
          />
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
              <h3 id="contact-policy-title" className="mb-4 font-display text-2xl font-medium">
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
    </section>
  );
}
