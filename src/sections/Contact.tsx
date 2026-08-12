import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { motion } from 'framer-motion';
import {
  Mail,
  Github,
  Linkedin,
  Send,
  CheckCircle2,
} from 'lucide-react';

import { SectionWrapper } from '@/components/SectionWrapper';
import { SectionHeading } from '@/components/SectionHeading';
import { profile } from '@/data/profile';

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    message?: string;
  }>({});

  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  // =========================
  // FORM VALIDATION
  // =========================
  const validate = () => {
    const e: typeof errors = {};

    if (!form.name.trim()) {
      e.name = 'Name is required';
    }

    if (!form.email.trim()) {
      e.email = 'Email is required';
    } else if (!emailRegex.test(form.email)) {
      e.email = 'Enter a valid email';
    }

    if (!form.message.trim()) {
      e.message = 'Message is required';
    } else if (form.message.trim().length < 10) {
      e.message = 'Message must be at least 10 characters';
    }

    setErrors(e);

    return Object.keys(e).length === 0;
  };

  // =========================
  // SEND EMAIL USING EMAILJS
  // =========================
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Stop if validation fails
    if (!validate()) {
      return;
    }

    setSending(true);

    try {
      await emailjs.send(
        'service_43hynln',
        'template_uylisli',
        {
          name: form.name,
          email: form.email,
          message: form.message,
        },
        {
          publicKey: 'sKjZUQ_QzIsN3syVb',
        }
      );

      // Email successfully sent
      setSent(true);

      // Clear form
      setForm({
        name: '',
        email: '',
        message: '',
      });

      // Clear validation errors
      setErrors({});

      // Hide success message after 4 seconds
      window.setTimeout(() => {
        setSent(false);
      }, 4000);
    } catch (error) {
      console.error('EmailJS Error:', error);

      alert(
        'Failed to send message. Please try again.'
      );
    } finally {
      setSending(false);
    }
  };

  // =========================
  // CONTACT CHANNELS
  // =========================
  const channels = [
    {
      label: 'EMAIL',
      value: profile.email,
      href: `mailto:${profile.email}`,
      icon: <Mail className="h-4 w-4" />,
      accent: '#22d3ee',
    },
    {
      label: 'GITHUB',
      value: 'GitHub',
      href: profile.githubUrl,
      icon: <Github className="h-4 w-4" />,
      accent: '#a855f7',
    },
    {
      label: 'LINKEDIN',
      value: 'LinkedIn',
      href: profile.linkedinUrl,
      icon: <Linkedin className="h-4 w-4" />,
      accent: '#4ade80',
    },
  ];

  return (
    <SectionWrapper id="contact">
      {/* =========================
          SECTION HEADING
      ========================== */}
      <SectionHeading
        eyebrow="MISSION CONTROL"
        title={
          <>
            LET&apos;S BUILD{' '}
            <span className="neon-cyan-text">
              SOMETHING.
            </span>
          </>
        }
        accent="cyan"
      />

      <div className="mt-12 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">

        {/* =========================
            CONTACT CHANNELS
        ========================== */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{
            once: true,
            margin: '-60px',
          }}
          transition={{ duration: 0.6 }}
          className="flex flex-col gap-4"
        >
          {channels.map((c) => (
            <a
              key={c.label}
              href={c.href}
              target={
                c.href.startsWith('http')
                  ? '_blank'
                  : undefined
              }
              rel="noopener noreferrer"
              className="hud-corners glass group flex items-center gap-4 p-4 transition-all hover:bg-white/[0.05]"
            >
              <span
                className="grid h-12 w-12 place-items-center rounded border transition-all"
                style={{
                  borderColor: `${c.accent}55`,
                  color: c.accent,
                  background: `${c.accent}11`,
                }}
              >
                {c.icon}
              </span>

              <div>
                <p className="font-mono text-[10px] tracking-[0.3em] uppercase text-slate-500">
                  {c.label}
                </p>

                <p className="font-display text-sm font-semibold text-white">
                  {c.value}
                </p>
              </div>
            </a>
          ))}
        </motion.div>

        {/* =========================
            CONTACT FORM
        ========================== */}
        <motion.form
          onSubmit={handleSubmit}
          noValidate
          id="contact-form"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{
            once: true,
            margin: '-60px',
          }}
          transition={{ duration: 0.6 }}
          className="hud-corners glass-strong p-6"
        >
          {/* FORM HEADER */}
          <div className="mb-4 flex items-center justify-between">
            <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-neon-cyan">
              // TRANSMISSION FORM
            </span>

            <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-slate-500">
              ENCRYPTED
            </span>
          </div>

          <div className="space-y-4">

            {/* NAME */}
            <Field
              label="Name"
              id="name"
              value={form.name}
              onChange={(v) =>
                setForm({
                  ...form,
                  name: v,
                })
              }
              error={errors.name}
              placeholder="Your name"
            />

            {/* EMAIL */}
            <Field
              label="Email"
              id="email"
              type="email"
              value={form.email}
              onChange={(v) =>
                setForm({
                  ...form,
                  email: v,
                })
              }
              error={errors.email}
              placeholder="you@example.com"
            />

            {/* MESSAGE */}
            <div>
              <label
                htmlFor="message"
                className="mb-1.5 block font-mono text-[10px] tracking-[0.25em] uppercase text-slate-400"
              >
                Message
              </label>

              <textarea
                id="message"
                rows={4}
                value={form.message}
                onChange={(e) =>
                  setForm({
                    ...form,
                    message: e.target.value,
                  })
                }
                placeholder="Your message..."
                className={`w-full resize-none rounded border bg-base-900/60 px-3 py-2 font-mono text-sm text-slate-100 outline-none transition-colors placeholder:text-slate-600 focus:border-neon-cyan/60 focus:shadow-neon-cyan ${
                  errors.message
                    ? 'border-red-500/60'
                    : 'border-white/10'
                }`}
              />

              {errors.message && (
                <p className="mt-1 font-mono text-[10px] tracking-wider text-red-400">
                  {errors.message}
                </p>
              )}
            </div>

            {/* SEND BUTTON */}
            <button
              type="submit"
              disabled={sending}
              className={`group relative inline-flex w-full items-center justify-center gap-2 px-6 py-3 font-display text-sm font-semibold tracking-widest uppercase text-base-900 transition-all hud-corners ${
                sending
                  ? 'cursor-not-allowed opacity-70'
                  : 'hover:scale-[1.02] active:scale-[0.98]'
              }`}
            >
              {/* BUTTON BACKGROUND */}
              <span
                className="absolute inset-0 -z-10 opacity-90 transition-opacity group-hover:opacity-100"
                style={{
                  background:
                    'linear-gradient(135deg, #22d3ee, #22d3eeaa)',
                  boxShadow:
                    '0 0 20px rgba(34,211,238,0.5)',
                }}
              />

              {/* BUTTON CONTENT */}
              {sending ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-base-900 border-t-transparent" />
                  SENDING...
                </>
              ) : sent ? (
                <>
                  <CheckCircle2 className="h-4 w-4" />
                  TRANSMISSION SENT
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  SEND TRANSMISSION
                </>
              )}
            </button>

            {/* SUCCESS MESSAGE */}
            {sent && (
              <motion.p
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center font-mono text-[11px] tracking-wider text-neon-green"
              >
                ✓ Message sent successfully. Tejas will respond soon.
              </motion.p>
            )}
          </div>
        </motion.form>
      </div>
    </SectionWrapper>
  );
}

// =====================================================
// REUSABLE INPUT FIELD
// =====================================================

function Field({
  label,
  id,
  value,
  onChange,
  error,
  placeholder,
  type = 'text',
}: {
  label: string;
  id: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  placeholder?: string;
  type?: string;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1.5 block font-mono text-[10px] tracking-[0.25em] uppercase text-slate-400"
      >
        {label}
      </label>

      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) =>
          onChange(e.target.value)
        }
        placeholder={placeholder}
        className={`w-full rounded border bg-base-900/60 px-3 py-2 font-mono text-sm text-slate-100 outline-none transition-colors placeholder:text-slate-600 focus:border-neon-cyan/60 focus:shadow-neon-cyan ${
          error
            ? 'border-red-500/60'
            : 'border-white/10'
        }`}
      />

      {error && (
        <p className="mt-1 font-mono text-[10px] tracking-wider text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}