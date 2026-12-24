import React, { useEffect, useState } from 'react';
import { Loader2, Mail, MessageSquare, ShieldAlert, Sparkles, X } from 'lucide-react';
import SupportPageLayout from './SupportPageLayout';
import { PrivacyPolicySections } from './PrivacyPolicyPage';
import { WEB3FORMS_ACCESS_KEY } from '../config/web3forms';

const CATEGORIES = [
  'General Enquiry',
  'Feedback & Suggestions',
  'Cultural Information / Correction',
  'Incorrect Hasta Recognition',
  'Pronunciation / Audio Issue',
  'Technical Issue',
  'Collaboration',
  'Other',
];

const REASONS = [
  {
    title: 'General Enquiries',
    desc: 'Questions about MUDRA AI.',
    icon: Mail,
  },
  {
    title: 'Feedback & Suggestions',
    desc: 'Ideas to improve the website and learning experience.',
    icon: MessageSquare,
  },
  {
    title: 'Cultural Corrections',
    desc: 'Suggestions or corrections regarding Hasta information, pronunciation or classical dance content.',
    icon: Sparkles,
  },
  {
    title: 'Technical Support',
    desc: 'Report camera, recognition, audio or website issues.',
    icon: ShieldAlert,
  },
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactFeedbackPage({ onNavigate }) {
  const [form, setForm] = useState({
    user_name: '',
    user_email: '',
    category: 'General Enquiry',
    subject: '',
    message: '',
    consent: false,
    is_anonymous: false,
    website_honeypot: '',
  });
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState(null); // { type: 'success' | 'error', text: string }
  const [privacyOpen, setPrivacyOpen] = useState(false);

  useEffect(() => {
    if (!privacyOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setPrivacyOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [privacyOpen]);

  const validate = () => {
    const next = {};
    if (!form.is_anonymous && !form.user_name.trim()) {
      next.user_name = 'Please enter your name.';
    }
    if (!form.is_anonymous && !form.user_email.trim()) {
      next.user_email = 'Please enter your email address.';
    } else if (form.user_email.trim() && !EMAIL_RE.test(form.user_email.trim())) {
      next.user_email = 'Please enter a valid email address.';
    }
    if (!form.category) next.category = 'Please select a category.';
    if (!form.subject.trim()) next.subject = 'Please enter a subject.';
    if (!form.message.trim()) next.message = 'Please enter your message.';
    if (!form.consent) {
      next.consent = 'Please agree to the privacy consent before sending.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (sending) return;
    setStatus(null);

    // Honeypot anti-spam check
    if (form.website_honeypot) {
      return;
    }

    if (!validate()) return;

    if (!WEB3FORMS_ACCESS_KEY || WEB3FORMS_ACCESS_KEY === 'PASTE_YOUR_WEB3FORMS_ACCESS_KEY_HERE') {
      setStatus({
        type: 'error',
        text: "We couldn't send your message right now. Web3Forms Access Key is not configured yet.",
      });
      return;
    }

    setSending(true);
    try {
      const payload = {
        access_key: WEB3FORMS_ACCESS_KEY.trim(),
        name: form.is_anonymous ? 'Anonymous' : form.user_name.trim(),
        category: form.category,
        subject: `MUDRA AI — ${form.category}: ${form.subject.trim()}`,
        message: form.message.trim(),
        is_anonymous: form.is_anonymous ? 'Yes' : 'No',
        submission_time: new Date().toISOString(),
      };

      if (form.user_email.trim()) {
        payload.email = form.user_email.trim();
        payload.replyto = form.user_email.trim();
      }

      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Web3Forms submission failed');
      }

      setStatus({
        type: 'success',
        text: 'Thank you for reaching out! Your message has been sent successfully. We appreciate you taking the time to contact MUDRA AI.',
      });
      setForm({
        user_name: '',
        user_email: '',
        category: 'General Enquiry',
        subject: '',
        message: '',
        consent: false,
        is_anonymous: form.is_anonymous,
        website_honeypot: '',
      });
      setErrors({});
    } catch (err) {
      if (import.meta.env.DEV) {
        console.error('[MUDRA AI Web3Forms] Submission failed:', err?.message || err);
      }
      setStatus({
        type: 'error',
        text: "We couldn't send your message right now. Please try again in a little while.",
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <SupportPageLayout
      title="We'd Love to Hear From You"
      subtitle="Have a question, suggestion or feedback about MUDRA AI? Whether you're a dancer, student, educator or visitor, your thoughts can help us make this learning experience better. Feel free to reach out."
      onNavigate={onNavigate}
    >
      <div id="contact-section" className="grid items-start gap-8 border-t border-[#D4A846]/35 pt-8 lg:grid-cols-[44fr_56fr]">
        {/* LEFT COLUMN — Let's Connect */}
        <div>
          <h2 className="font-['Cormorant_Garamond',serif] text-2xl font-semibold text-[#5A0D17] sm:text-3xl">
            Your Voice Matters
          </h2>
          <p className="mt-2 font-['Lato',sans-serif] text-[15px] leading-[1.7] text-[#39251F]">
            Every note helps us refine MUDRA AI&apos;s cultural accuracy, pronunciation, and
            interactive learning experience.
          </p>

          <div className="mt-6 space-y-4">
            {REASONS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex items-start gap-3.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#D4A846]/60 bg-[#EFE2C8] text-[#5A0D17]">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div>
                    <h3 className="font-['Cormorant_Garamond',serif] text-lg font-semibold text-[#5A0D17]">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 font-['Lato',sans-serif] text-xs leading-relaxed text-[#39251F]/85">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* RIGHT COLUMN — Contact Form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="space-y-4 rounded-2xl border border-[#D4A846]/60 bg-[#EFE2C8]/85 p-6 shadow-md"
        >
          {/* Honeypot field for anti-spam */}
          <input
            type="text"
            name="website_honeypot"
            value={form.website_honeypot}
            onChange={(e) => setForm({ ...form, website_honeypot: e.target.value })}
            tabIndex={-1}
            autoComplete="off"
            className="hidden"
            aria-hidden="true"
          />
          <input type="hidden" name="submission_time" value={new Date().toISOString()} />
          <input type="hidden" name="is_anonymous" value={form.is_anonymous ? 'Yes' : 'No'} />
          {form.is_anonymous && <input type="hidden" name="user_name" value="Anonymous" />}

          {/* Anonymous submission toggle */}
          <div className="rounded-xl border border-[#D4A846]/45 bg-[#F8F1E3]/80 p-3.5">
            <label className="flex cursor-pointer items-start gap-2.5">
              <input
                type="checkbox"
                checked={form.is_anonymous}
                onChange={(e) => {
                  const checked = e.target.checked;
                  setForm({ ...form, is_anonymous: checked });
                  setErrors((prev) => ({ ...prev, user_name: undefined, user_email: undefined }));
                }}
                className="mt-0.5 h-4 w-4 rounded border-[#D4A846] text-[#5A0D17] focus:ring-[#D4A846]"
              />
              <div>
                <span className="block font-['Lato',sans-serif] text-xs font-bold uppercase tracking-wider text-[#5A0D17]">
                  Submit anonymously
                </span>
                <span className="mt-0.5 block font-['Lato',sans-serif] text-xs text-[#39251F]/80">
                  You can share your feedback without providing your name.
                </span>
              </div>
            </label>
            {form.is_anonymous && (
              <p className="mt-2 font-['Lato',sans-serif] text-[11px] font-medium text-[#1F5A43]">
                Your message will be received as anonymous feedback.
              </p>
            )}
          </div>

          <div className={`grid gap-4 ${form.is_anonymous ? 'sm:grid-cols-1' : 'sm:grid-cols-2'}`}>
            {!form.is_anonymous && (
              <div>
                <label
                  htmlFor="user_name"
                  className="block font-['Lato',sans-serif] text-xs font-bold uppercase tracking-wider text-[#5A0D17]"
                >
                  Name *
                </label>
                <input
                  id="user_name"
                  name="user_name"
                  type="text"
                  required
                  value={form.user_name}
                  onChange={(e) => setForm({ ...form, user_name: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-[#D4A846]/55 bg-[#F8F1E3] px-3 py-2 text-sm text-[#39251F] focus:border-[#5A0D17] focus:outline-none"
                />
                {errors.user_name && (
                  <p className="mt-1 text-xs text-rose-800">{errors.user_name}</p>
                )}
              </div>
            )}

            <div>
              <label
                htmlFor="user_email"
                className="block font-['Lato',sans-serif] text-xs font-bold uppercase tracking-wider text-[#5A0D17]"
              >
                Email Address {form.is_anonymous ? '(Optional)' : '*'}
              </label>
              <input
                id="user_email"
                name="user_email"
                type="email"
                required={!form.is_anonymous}
                value={form.user_email}
                onChange={(e) => setForm({ ...form, user_email: e.target.value })}
                className="mt-1 w-full rounded-lg border border-[#D4A846]/55 bg-[#F8F1E3] px-3 py-2 text-sm text-[#39251F] focus:border-[#5A0D17] focus:outline-none"
              />
              {form.is_anonymous && form.user_email.trim() && (
                <p className="mt-1 text-[11px] text-[#92621F]">
                  Providing your email allows us to respond, but your submission will not be
                  anonymous to the project administrator.
                </p>
              )}
              {errors.user_email && (
                <p className="mt-1 text-xs text-rose-800">{errors.user_email}</p>
              )}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="category"
                className="block font-['Lato',sans-serif] text-xs font-bold uppercase tracking-wider text-[#5A0D17]"
              >
                I am contacting about *
              </label>
              <select
                id="category"
                name="category"
                required
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="mt-1 w-full rounded-lg border border-[#D4A846]/55 bg-[#F8F1E3] px-3 py-2 text-sm text-[#39251F] focus:border-[#5A0D17] focus:outline-none"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="subject"
                className="block font-['Lato',sans-serif] text-xs font-bold uppercase tracking-wider text-[#5A0D17]"
              >
                Subject *
              </label>
              <input
                id="subject"
                name="subject"
                type="text"
                required
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                className="mt-1 w-full rounded-lg border border-[#D4A846]/55 bg-[#F8F1E3] px-3 py-2 text-sm text-[#39251F] focus:border-[#5A0D17] focus:outline-none"
              />
              {errors.subject && (
                <p className="mt-1 text-xs text-rose-800">{errors.subject}</p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="message"
              className="block font-['Lato',sans-serif] text-xs font-bold uppercase tracking-wider text-[#5A0D17]"
            >
              Message *
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              required
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="mt-1 w-full rounded-lg border border-[#D4A846]/55 bg-[#F8F1E3] px-3 py-2 text-sm text-[#39251F] focus:border-[#5A0D17] focus:outline-none"
            />
            {errors.message && (
              <p className="mt-1 text-xs text-rose-800">{errors.message}</p>
            )}
          </div>

          <div>
            <label className="flex items-start gap-2.5 text-xs leading-relaxed text-[#39251F]">
              <input
                type="checkbox"
                checked={form.consent}
                onChange={(e) => setForm({ ...form, consent: e.target.checked })}
                className="mt-0.5 h-4 w-4 rounded border-[#D4A846] text-[#5A0D17] focus:ring-[#D4A846]"
              />
              <span>
                I have read and agree to the{' '}
                <button
                  type="button"
                  onClick={() => setPrivacyOpen(true)}
                  className="font-semibold text-[#5A0D17] underline decoration-[#D4A846] underline-offset-2 hover:text-[#76263A]"
                >
                  Privacy Policy
                </button>
                .
              </span>
            </label>
            {errors.consent && (
              <p className="mt-1 text-xs text-rose-800">{errors.consent}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={sending}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#5A0D17] px-6 py-2.5 font-['Lato',sans-serif] text-sm font-semibold text-[#F8F1E3] shadow-sm transition-colors hover:bg-[#76263A] disabled:opacity-60 sm:w-auto"
          >
            {sending && <Loader2 className="h-4 w-4 animate-spin" />}
            <span>{sending ? 'Sending...' : 'Send Message'}</span>
          </button>

          {status && (
            <p
              role="status"
              className={`rounded-xl border px-4 py-3 font-['Lato',sans-serif] text-xs leading-relaxed ${
                status.type === 'success'
                  ? 'border-[#1F5A43]/40 bg-[#1F5A43]/10 text-[#1F5A43]'
                  : 'border-rose-400/50 bg-rose-50 text-rose-900'
              }`}
            >
              {status.text}
            </p>
          )}
        </form>
      </div>

      {privacyOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Privacy Policy"
          onClick={() => setPrivacyOpen(false)}
          className="fixed inset-0 z-[9998] flex items-center justify-center bg-[#1A0408]/75 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[82vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-[#D4A846]/75 bg-[#F8F1E3] text-[#39251F] shadow-2xl"
          >
            <div className="flex items-center justify-between gap-3 border-b border-[#D4A846]/45 bg-[#EFE2C8]/75 px-6 py-4">
              <h2 className="font-['Cormorant_Garamond',serif] text-2xl font-semibold text-[#5A0D17]">
                Privacy Policy
              </h2>
              <button
                type="button"
                onClick={() => setPrivacyOpen(false)}
                aria-label="Close Privacy Policy"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#D4A846]/60 bg-[#F8F1E3] text-[#5A0D17] transition-colors hover:bg-[#5A0D17] hover:text-[#F8F1E3] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A846]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-6 overflow-y-auto px-6 py-5">
              <PrivacyPolicySections />
            </div>

            <div className="border-t border-[#D4A846]/40 bg-[#EFE2C8]/65 px-6 py-3.5 text-right">
              <button
                type="button"
                onClick={() => setPrivacyOpen(false)}
                className="rounded-full bg-[#5A0D17] px-5 py-2 font-['Lato',sans-serif] text-xs font-semibold text-[#F8F1E3] transition-colors hover:bg-[#76263A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A846]"
              >
                Close and Return to Form
              </button>
            </div>
          </div>
        </div>
      )}
    </SupportPageLayout>
  );
}
