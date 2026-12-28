import React, { useRef, useState } from 'react';
import ReCAPTCHA from 'react-google-recaptcha';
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
import { COMPANY_INFO, DESTINATIONS, SERVICES } from '../data/siteData';
import { APPLE_EASE } from './MotionPrimitives';

type InquiryType = 'employer' | 'candidate';

interface FormState {
  fullName: string;
  organization: string;
  email: string;
  phone: string;
  interest: string;
  destination: string;
  message: string;
}

const INITIAL_FORM: FormState = {
  fullName: '',
  organization: '',
  email: '',
  phone: '',
  interest: SERVICES[0].title,
  destination: DESTINATIONS[0].name,
  message: '',
};

// Official Google reCAPTCHA v2 public test site key (always passes in development).
// Set VITE_RECAPTCHA_SITE_KEY in .env for your production domain key.
const GOOGLE_TEST_SITE_KEY = '6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI';
const ENV_SITE_KEY = import.meta.env.VITE_RECAPTCHA_SITE_KEY?.trim();
const RECAPTCHA_SITE_KEY = ENV_SITE_KEY || GOOGLE_TEST_SITE_KEY;
const USING_TEST_KEY = !ENV_SITE_KEY;

// Formspree configuration: set VITE_FORMSPREE_FORM_ID (or full VITE_FORM_ENDPOINT) in .env
const FORMSPREE_FORM_ID = import.meta.env.VITE_FORMSPREE_FORM_ID?.trim() || '';
const ENV_ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT?.trim() || '';
const FORM_ENDPOINT =
  ENV_ENDPOINT || (FORMSPREE_FORM_ID ? `https://formspree.io/f/${FORMSPREE_FORM_ID}` : '');

export default function ContactSection() {
  const recaptchaRef = useRef<ReCAPTCHA>(null);
  const [inquiryType, setInquiryType] = useState<InquiryType>('employer');
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [showCaptchaModal, setShowCaptchaModal] = useState(false);
  const [captchaError, setCaptchaError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedMode, setSubmittedMode] = useState<'endpoint' | 'local' | null>(null);

  const validateFields = () => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (!form.fullName.trim()) nextErrors.fullName = 'Please enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (form.message.trim().length < 10) {
      nextErrors.message = 'Please include a brief message (at least 10 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const resetForm = () => {
    setForm(INITIAL_FORM);
    setErrors({});
    setCaptchaError(null);
    setSubmitError(null);
    setSubmittedMode(null);
    setShowCaptchaModal(false);
    recaptchaRef.current?.reset();
  };

  // Step 1: Validate fields first, then reveal Google reCAPTCHA v2 verification modal
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    setCaptchaError(null);
    if (!validateFields()) return;
    setShowCaptchaModal(true);
  };

  // Step 2: Once user completes reCAPTCHA v2, submit automatically to Formspree
  const submitWithToken = async (token: string | null) => {
    if (!token) return;
    setCaptchaError(null);
    setIsSubmitting(true);

    try {
      if (FORM_ENDPOINT) {
        const res = await fetch(FORM_ENDPOINT, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            _subject: `[Dikshya Overseas - ${
              inquiryType === 'employer' ? 'Employer Partnership' : 'Candidate Inquiry'
            }] ${form.fullName}`,
            _replyto: form.email,
            inquiryType,
            fullName: form.fullName,
            organization: form.organization,
            email: form.email,
            phone: form.phone,
            service: form.interest,
            destination: form.destination,
            message: form.message,
            'g-recaptcha-response': token,
          }),
        });

        const data = (await res.json().catch(() => null)) as {
          ok?: boolean;
          error?: string;
          errors?: { message?: string }[];
        } | null;

        if (!res.ok) {
          const formspreeMessage =
            data?.errors?.map((item) => item.message).filter(Boolean).join(' ') || data?.error;
          throw new Error(
            formspreeMessage ||
              `Submission failed (${res.status}). Please try again or email us directly.`
          );
        }
        setSubmittedMode('endpoint');
      } else {
        await new Promise((resolve) => setTimeout(resolve, 600));
        setSubmittedMode('local');
      }

      setShowCaptchaModal(false);
      recaptchaRef.current?.reset();
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : 'Could not submit right now. Please try again or email us directly.';
      setSubmitError(msg);
      setCaptchaError(msg);
      recaptchaRef.current?.reset();
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCloseCaptchaModal = () => {
    if (isSubmitting) return;
    setShowCaptchaModal(false);
    setCaptchaError(null);
    recaptchaRef.current?.reset();
  };

  const handleMailtoFallback = () => {
    const subject = encodeURIComponent(
      `[${inquiryType === 'employer' ? 'Employer Partnership' : 'Candidate Inquiry'}] ${form.fullName}`
    );
    const body = encodeURIComponent(
      `Name: ${form.fullName}\nOrganization/Role: ${form.organization || 'N/A'}\nEmail: ${form.email}\nPhone: ${form.phone || 'N/A'}\nService: ${form.interest}\nDestination: ${form.destination}\n\nMessage:\n${form.message}`
    );
    window.location.href = `mailto:${COMPANY_INFO.email}?subject=${subject}&body=${body}`;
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

          {/* Right: Clean Uncluttered Form (reCAPTCHA v2 appears upon submit) */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: APPLE_EASE }}
              className="rounded-2xl border border-[#DFDFDC] bg-[#F8F8F7] p-6 sm:p-10 shadow-[0_24px_70px_-36px_rgba(13,12,12,0.16)]"
            >
              {/* Inquiry Type Segmented Control with Framer Motion layoutId */}
              <div className="mb-8 inline-flex rounded-full border border-[#DFDFDC] bg-white p-1">
                {(['employer', 'candidate'] as InquiryType[]).map((type) => {
                  const active = inquiryType === type;
                  return (
                    <button
                      key={type}
                      type="button"
                      onClick={() => {
                        setInquiryType(type);
                        setSubmittedMode(null);
                      }}
                      className={`relative rounded-full px-5 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                        active ? 'text-white' : 'text-[#54514F] hover:text-[#0D0C0C]'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="inquiry-type-pill"
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                          className="absolute inset-0 rounded-full bg-[#2B2A29]"
                        />
                      )}
                      <span className="relative z-10">
                        {type === 'employer' ? 'Employer / Partner' : 'Candidate Inquiry'}
                      </span>
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                {submittedMode ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4, ease: APPLE_EASE }}
                    className="py-10 text-center space-y-4"
                  >
                    <span className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#E31E24]/10 text-[#E31E24]">
                      <CheckCircle2 className="h-7 w-7" />
                    </span>
                    <h3 className="font-display text-2xl font-bold text-[#0D0C0C]">
                      {submittedMode === 'endpoint'
                        ? 'Inquiry Submitted Successfully'
                        : 'Verified & Ready to Send'}
                    </h3>
                    <p className="mx-auto max-w-md text-sm leading-relaxed text-[#54514F]">
                      {submittedMode === 'endpoint' ? (
                        <>
                          Thank you, <strong className="text-[#0D0C0C]">{form.fullName}</strong>.
                          Your reCAPTCHA-verified message has been sent to our team at{' '}
                          <strong>{COMPANY_INFO.email}</strong>.
                        </>
                      ) : (
                        <>
                          Thank you, <strong className="text-[#0D0C0C]">{form.fullName}</strong>.
                          reCAPTCHA verification passed. Click below to send this directly to{' '}
                          <strong>{COMPANY_INFO.email}</strong> via your email client, or call us at{' '}
                          <strong>{COMPANY_INFO.phone}</strong>.
                        </>
                      )}
                    </p>
                    <div className="flex flex-wrap justify-center gap-3 pt-3">
                      {submittedMode === 'local' && (
                        <button
                          type="button"
                          onClick={handleMailtoFallback}
                          className="inline-flex items-center gap-2 rounded-full bg-[#E31E24] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#C2181E] cursor-pointer"
                        >
                          Send via Email Client
                          <Send className="h-4 w-4" />
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={resetForm}
                        className="inline-flex items-center gap-2 rounded-full border border-[#CECECA] bg-white px-6 py-3 text-sm font-semibold text-[#0D0C0C] hover:bg-[#ECECEB] cursor-pointer"
                      >
                        Send Another Inquiry
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleFormSubmit}
                    noValidate
                    className="space-y-5"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="fullName"
                          className="block text-xs font-semibold text-[#2B2A29] mb-1.5"
                        >
                          Full Name *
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
                          className="w-full rounded-xl border border-[#D7D7D4] bg-white px-4 py-3 text-sm text-[#0D0C0C] outline-none transition-colors focus:border-[#E31E24] focus:ring-2 focus:ring-[#E31E24]/15"
                        />
                        {errors.fullName && (
                          <p className="mt-1 text-xs text-[#C2181E]">{errors.fullName}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="organization"
                          className="block text-xs font-semibold text-[#2B2A29] mb-1.5"
                        >
                          {inquiryType === 'employer'
                            ? 'Company / Organization'
                            : 'Current Role / Trade'}
                        </label>
                        <input
                          id="organization"
                          type="text"
                          value={form.organization}
                          onChange={(e) => setForm({ ...form, organization: e.target.value })}
                          placeholder={
                            inquiryType === 'employer'
                              ? 'Company name'
                              : 'e.g., Electrical Technician'
                          }
                          className="w-full rounded-xl border border-[#D7D7D4] bg-white px-4 py-3 text-sm text-[#0D0C0C] outline-none transition-colors focus:border-[#E31E24] focus:ring-2 focus:ring-[#E31E24]/15"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="email"
                          className="block text-xs font-semibold text-[#2B2A29] mb-1.5"
                        >
                          Email Address *
                        </label>
                        <input
                          id="email"
                          type="email"
                          value={form.email}
                          onChange={(e) => {
                            setForm({ ...form, email: e.target.value });
                            if (errors.email) setErrors({ ...errors, email: undefined });
                          }}
                          placeholder="name@company.com"
                          className="w-full rounded-xl border border-[#D7D7D4] bg-white px-4 py-3 text-sm text-[#0D0C0C] outline-none transition-colors focus:border-[#E31E24] focus:ring-2 focus:ring-[#E31E24]/15"
                        />
                        {errors.email && (
                          <p className="mt-1 text-xs text-[#C2181E]">{errors.email}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="phone"
                          className="block text-xs font-semibold text-[#2B2A29] mb-1.5"
                        >
                          Phone Number
                        </label>
                        <input
                          id="phone"
                          type="tel"
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          placeholder="+977 ..."
                          className="w-full rounded-xl border border-[#D7D7D4] bg-white px-4 py-3 text-sm text-[#0D0C0C] outline-none transition-colors focus:border-[#E31E24] focus:ring-2 focus:ring-[#E31E24]/15"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="interest"
                          className="block text-xs font-semibold text-[#2B2A29] mb-1.5"
                        >
                          Service of Interest
                        </label>
                        <select
                          id="interest"
                          value={form.interest}
                          onChange={(e) => setForm({ ...form, interest: e.target.value })}
                          className="w-full rounded-xl border border-[#D7D7D4] bg-white px-4 py-3 text-sm text-[#0D0C0C] outline-none transition-colors focus:border-[#E31E24]"
                        >
                          {SERVICES.map((s) => (
                            <option key={s.id} value={s.title}>
                              {s.title}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="destination"
                          className="block text-xs font-semibold text-[#2B2A29] mb-1.5"
                        >
                          Target Destination
                        </label>
                        <select
                          id="destination"
                          value={form.destination}
                          onChange={(e) => setForm({ ...form, destination: e.target.value })}
                          className="w-full rounded-xl border border-[#D7D7D4] bg-white px-4 py-3 text-sm text-[#0D0C0C] outline-none transition-colors focus:border-[#E31E24]"
                        >
                          {DESTINATIONS.map((d) => (
                            <option key={d.id} value={d.name}>
                              {d.name}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="block text-xs font-semibold text-[#2B2A29] mb-1.5"
                      >
                        Message *
                      </label>
                      <textarea
                        id="message"
                        rows={4}
                        value={form.message}
                        onChange={(e) => {
                          setForm({ ...form, message: e.target.value });
                          if (errors.message) setErrors({ ...errors, message: undefined });
                        }}
                        placeholder={
                          inquiryType === 'employer'
                            ? 'Share your staffing requirements, roles, and target timeline...'
                            : 'Share your qualifications, target role, and preferred destination...'
                        }
                        className="w-full rounded-xl border border-[#D7D7D4] bg-white px-4 py-3 text-sm text-[#0D0C0C] outline-none transition-colors focus:border-[#E31E24] focus:ring-2 focus:ring-[#E31E24]/15 resize-none"
                      />
                      {errors.message && (
                        <p className="mt-1 text-xs text-[#C2181E]">{errors.message}</p>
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
                        className="group inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-full bg-[#E31E24] px-8 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#C2181E] cursor-pointer"
                      >
                        Submit Inquiry
                        <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                      </button>

                      <span className="inline-flex items-center gap-1.5 text-[11px] text-[#736F6C]">
                        <ShieldCheck className="h-3.5 w-3.5 text-[#E31E24]" />
                        Protected by Google reCAPTCHA
                      </span>
                    </div>

                    {!FORM_ENDPOINT && (
                      <p className="text-[11px] text-[#736F6C]">
                        Formspree ready — add{' '}
                        <code className="rounded bg-[#ECECEB] px-1 py-0.5 text-[10.5px]">
                          VITE_FORMSPREE_FORM_ID
                        </code>{' '}
                        in{' '}
                        <code className="rounded bg-[#ECECEB] px-1 py-0.5 text-[10.5px]">.env</code>{' '}
                        to send submissions directly to your inbox.
                      </p>
                    )}
                  </motion.form>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Google reCAPTCHA v2 Verification Modal — appears only AFTER clicking Submit */}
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
                Verify You&apos;re Human
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#54514F]">
                Complete the Google reCAPTCHA check below to finish submitting your inquiry.
              </p>

              <div className="mt-6 flex justify-center">
                {isSubmitting ? (
                  <div className="flex items-center gap-2.5 py-6 text-sm font-medium text-[#2B2A29]">
                    <Loader2 className="h-5 w-5 animate-spin text-[#E31E24]" />
                    <span>Sending verified inquiry...</span>
                  </div>
                ) : (
                  <ReCAPTCHA
                    ref={recaptchaRef}
                    sitekey={RECAPTCHA_SITE_KEY}
                    onChange={(token) => submitWithToken(token)}
                    onExpired={() =>
                      setCaptchaError('Verification expired. Please check the box again.')
                    }
                    onErrored={() =>
                      setCaptchaError(
                        'reCAPTCHA failed to load. Please check your connection and try again.'
                      )
                    }
                  />
                )}
              </div>

              {captchaError && (
                <p className="mt-4 flex items-center justify-center gap-1.5 text-xs text-[#C2181E]">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                  <span>{captchaError}</span>
                </p>
              )}

              {USING_TEST_KEY && (
                <p className="mt-4 text-[11px] text-[#736F6C]">
                  Test mode — set{' '}
                  <code className="rounded bg-[#ECECEB] px-1 py-0.5 text-[10.5px]">
                    VITE_RECAPTCHA_SITE_KEY
                  </code>{' '}
                  in{' '}
                  <code className="rounded bg-[#ECECEB] px-1 py-0.5 text-[10.5px]">.env</code> for
                  live verification.
                </p>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
