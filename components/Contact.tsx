"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Linkedin, Github, Send } from "lucide-react";
import { fadeUp, staggerContainer, blurIn } from "@/lib/motion";

type FormState = "idle" | "submitting" | "submitted" | "error";

export function Contact() {
  const [formState, setFormState] = useState<FormState>("idle");

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormState("submitting");

    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("https://formspree.io/f/xreokrvr", {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      if (response.ok) {
        setFormState("submitted");
        form.reset();
      } else {
        setFormState("error");
      }
    } catch (error) {
      setFormState("error");
    }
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
        {/* LEFT SIDE */}
        <motion.div variants={fadeUp} className="space-y-4">
          <motion.p variants={blurIn} className="section-heading">
            Contact
          </motion.p>

          <motion.h2 variants={blurIn} className="section-title">
            Let&apos;s talk about systems, products, or internships.
          </motion.h2>

          <p className="mt-2 text-sm leading-relaxed text-slate-300 md:text-base">
            I&apos;m actively looking for roles where I can work with strong
            engineers, learn from real-world systems, and contribute
            meaningfully from day one.
          </p>

          <dl className="mt-4 space-y-3 text-sm text-slate-200">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10">
                <Mail className="h-4 w-4" />
              </span>
              <div>
                <dt className="text-xs uppercase text-slate-500">Email</dt>
                <dd>
                  <a
                    href="mailto:samikshasaloni95@gmail.com"
                    className="hover:text-accent-blue hover:underline"
                  >
                    samikshasaroj0201@gmail.com
                  </a>
                </dd>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10">
                <Linkedin className="h-4 w-4" />
              </span>
              <div>
                <dt className="text-xs uppercase text-slate-500">LinkedIn</dt>
                <dd>
                  <a
                    href="https://www.linkedin.com/in/samiksha-singh-64a8a82a1/"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-accent-blue hover:underline"
                  >
                    linkedin.com/in/samiksha
                  </a>
                </dd>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10">
                <Github className="h-4 w-4" />
              </span>
              <div>
                <dt className="text-xs uppercase text-slate-500">GitHub</dt>
                <dd>
                  <a
                    href="https://github.com/Samiksha-Saloni"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-accent-blue hover:underline"
                  >
                    github.com/samiksha
                  </a>
                </dd>
              </div>
            </div>
          </dl>
        </motion.div>

        {/* RIGHT SIDE FORM */}
        <motion.div
          variants={fadeUp}
          className="glass-card border-white/10 bg-black/60 p-5 md:p-6"
        >
          <form
            className="space-y-4"
            onSubmit={handleSubmit}
            method="POST"
            noValidate
          >
            <div className="grid gap-3 md:grid-cols-2">
              <Field
                id="name"
                label="Name"
                placeholder="Your name"
                required
                autoComplete="name"
              />
              <Field
                id="email"
                type="email"
                label="Email"
                placeholder="you@example.com"
                required
                autoComplete="email"
              />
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
              disabled={formState === "submitting" || formState === "submitted"}
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-tr from-accent-purple to-accent-blue px-4 py-2.5 text-sm font-medium text-white shadow-soft-glow transition-transform duration-200 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {formState === "submitted"
                ? "Message sent — thank you!"
                : formState === "submitting"
                  ? "Sending..."
                  : formState === "error"
                    ? "Something went wrong"
                    : "Send message"}
              <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>

            <p className="text-[11px] text-slate-500">
              Messages are sent securely via Formspree.
            </p>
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

function Field({
  id,
  label,
  placeholder,
  required,
  type = "text",
  textarea,
  rows = 3,
  autoComplete,
}: FieldProps) {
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
          autoComplete={autoComplete}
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