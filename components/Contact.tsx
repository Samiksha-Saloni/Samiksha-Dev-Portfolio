'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Linkedin, Github, Send } from 'lucide-react';
import { fadeUp, staggerContainer, blurIn } from '@/lib/motion';

type FormState = 'idle' | 'submitting' | 'submitted' | 'error';

export function Contact() {
  const [formState, setFormState] = useState<FormState>('idle');

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormState('submitting');
    setTimeout(() => setFormState('submitted'), 700);
  };

  return (
    <section
      id="contact"
      className="relative mx-auto max-w-6xl px-4 pb-24 pt-6 md:px-6 lg:px-8 lg:pt-10"
    >
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.35 }}
        className="grid gap-8 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]"
      >
        {/* Left — info */}
        <motion.div variants={fadeUp} className="space-y-4">
          <motion.p
            variants={blurIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="section-heading"
          >
            Contact
          </motion.p>
          <motion.h2
            variants={blurIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="section-title"
          >
            Let&apos;s talk systems, products, or internships.
          </motion.h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-400 md:text-base">
            Actively looking for roles where I can learn from real-world systems and contribute from day one.
          </p>
          <dl className="mt-4 space-y-3 text-sm text-slate-200">
            {[
              {
                icon: Mail,
                label: 'Email',
                display: 'samikshasaloni95@gmail.com',
                href: 'mailto:samikshasaloni95@gmail.com',
              },
              {
                icon: Linkedin,
                label: 'LinkedIn',
                display: 'linkedin.com/in/samiksha',
                href: 'https://www.linkedin.com/in/samiksha-singh-64a8a82a1/',
              },
              {
                icon: Github,
                label: 'GitHub',
                display: 'github.com/Samiksha-Saloni',
                href: 'https://github.com/Samiksha-Saloni',
              },
            ].map(({ icon: Icon, label, display, href }) => (
              <div key={label} className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-slate-300">
                  <Icon className="h-4 w-4" />
                </span>
                <div>
                  <dt className="text-xs uppercase tracking-[0.2em] text-slate-500">{label}</dt>
                  <dd>
                    <a
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      className="underline-offset-4 hover:text-accent-blue hover:underline"
                    >
                      {display}
                    </a>
                  </dd>
                </div>
              </div>
            ))}
          </dl>
        </motion.div>

        {/* Right — form */}
        <motion.div
          variants={fadeUp}
          className="glass-card border-white/10 bg-black/60 p-5 md:p-6"
        >
          <form className="space-y-4" onSubmit={handleSubmit} noValidate>
            <div className="grid gap-3 md:grid-cols-2">
              <Field id="name" label="Name" placeholder="Your name" required autoComplete="name" />
              <Field id="email" type="email" label="Email" placeholder="you@example.com" required autoComplete="email" />
            </div>
            <Field
              id="message"
              label="Message"
              placeholder="Tell me about the role, project, or idea..."
              textarea
              required
              rows={4}
            />
            <button
              type="submit"
              disabled={formState === 'submitting' || formState === 'submitted'}
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-tr from-accent-purple to-accent-blue px-4 py-2.5 text-sm font-medium text-white shadow-soft-glow transition-transform duration-200 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {formState === 'submitted'
                ? 'Sent — thank you!'
                : formState === 'submitting'
                  ? 'Sending...'
                  : 'Send message'}
              <Send className="h-4 w-4 translate-x-0 transition-transform group-hover:translate-x-0.5" />
            </button>
          </form>
        </motion.div>
      </motion.div>
    </section>
  );
}

type FieldProps = {
  id: string;
  label: string;
  placeholder?: string;
  required?: boolean;
  type?: string;
  textarea?: boolean;
  rows?: number;
  autoComplete?: string;
};

function Field({ id, label, placeholder, required, type = 'text', textarea, rows = 3, autoComplete }: FieldProps) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="text-xs font-medium text-slate-200">
        {label}
        {required && <span className="ml-0.5 text-rose-400">*</span>}
      </label>
      {textarea ? (
        <textarea
          id={id}
          name={id}
          rows={rows}
          required={required}
          placeholder={placeholder}
          className="w-full rounded-2xl border border-white/10 bg-black/40 px-3 py-2 text-sm text-slate-100 outline-none transition focus:border-accent-blue/70 focus:bg-black/60 focus:ring-2 focus:ring-accent-blue/30"
        />
      ) : (
        <input
          id={id}
          name={id}
          type={type}
          required={required}
          placeholder={placeholder}
          autoComplete={autoComplete}
          className="w-full rounded-2xl border border-white/10 bg-black/40 px-3 py-2 text-sm text-slate-100 outline-none transition focus:border-accent-blue/70 focus:bg-black/60 focus:ring-2 focus:ring-accent-blue/30"
        />
      )}
    </div>
  );
}
