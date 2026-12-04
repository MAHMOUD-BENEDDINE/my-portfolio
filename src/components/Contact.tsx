"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { IconMail, IconPhone, IconGitHub, IconLinkedIn, IconCheck, IconShield } from "@/components/ui/Icons";

const CONTACT_EMAIL = "mahmoudbeneddine5@gmail.com";
const GITHUB_URL = "https://github.com/MAHMOUD-BENEDDINE";
const LINKEDIN_URL = "https://www.linkedin.com/in/mahmoud-beneddine-64b078323/";
const phoneNumber = "+213 562 068 798";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "sent" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");
  const [copied, setCopied] = useState(false);

  const validate = () => {
    const errs: typeof errors = {};
    if (!formData.name.trim()) errs.name = "Please enter your name.";
    if (!formData.email.trim()) {
      errs.email = "Please enter your email.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      errs.email = "Please enter a valid email address.";
    }
    if (!formData.message.trim()) errs.message = "Please enter a message.";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus("submitting");
    setStatusMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
      const result = (await response.json()) as { error?: string };

      if (!response.ok) {
        throw new Error(result.error || "Your message could not be sent. Please email Mahmoud directly.");
      }

      setStatus("sent");
      setStatusMessage("Message sent. It has been delivered to Mahmoud’s Gmail.");
    } catch (error) {
      setStatus("error");
      setStatusMessage(
        error instanceof Error ? error.message : "Your message could not be sent. Please email Mahmoud directly."
      );
    }
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(CONTACT_EMAIL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="contact" className="scroll-mt-32 py-24 relative z-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Initiate Dialogue"
          title="Get In Touch."
          subtitle="Available for software engineering opportunities, backend discussions, systems collaborations, and technical networking."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_1.3fr] items-start">
          {/* Direct Contact & Socials Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl border border-white/10 bg-surface p-6 sm:p-8 md:p-10 shadow-glass"
          >
            <h3 className="text-2xl font-bold tracking-tight text-white mb-2">
              Let&apos;s build reliable software.
            </h3>
            <p className="text-sm text-slate-400 leading-relaxed mb-8">
              Whether you are an engineering recruiter, senior developer, or team lead looking for a disciplined computer science student dedicated to backend and systems excellence, feel free to reach out directly.
            </p>

            {/* Email Card with Copy button */}
            <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 mb-6">
              <span className="text-[11px] font-mono uppercase tracking-widest text-slate-500 block mb-1">
                Direct Email
              </span>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="text-base sm:text-lg font-mono font-semibold text-terracotta-300 hover:text-terracotta-200 transition-colors break-all block"
              >
                {CONTACT_EMAIL}
              </a>
              <button
                onClick={handleCopyEmail}
                className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-mono text-slate-300 hover:bg-white/10 transition-colors"
              >
                {copied ? (
                  <>
                    <IconCheck className="w-3.5 h-3.5 text-sage-400" />
                    <span>Copied to clipboard</span>
                  </>
                ) : (
                  <span>Copy email address</span>
                )}
              </button>
            </div>

            <a
              href={`tel:${phoneNumber.replace(/\s/g, "")}`}
              className="mb-6 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.02] p-5 text-slate-300 transition-colors hover:border-terracotta-500/40 hover:text-white"
            >
              <IconPhone className="h-5 w-5 shrink-0 text-terracotta-400" />
              <span>
                <span className="mb-1 block text-[11px] font-mono uppercase tracking-widest text-slate-500">
                  Direct Phone
                </span>
                <span className="block text-base font-mono font-semibold text-terracotta-300">
                  {phoneNumber}
                </span>
              </span>
            </a>

            {/* Social channels */}
            <div className="space-y-3">
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-2xl border border-white/5 bg-white/[0.02] p-4 text-slate-300 hover:border-terracotta-500/40 hover:text-white transition-all group"
              >
                <div className="flex items-center gap-3">
                  <IconGitHub className="w-5 h-5 text-slate-400 group-hover:text-terracotta-300 transition-colors" />
                  <div>
                    <div className="text-sm font-semibold text-white">GitHub</div>
                    <div className="text-xs font-mono text-slate-500">MAHMOUD-BENEDDINE</div>
                  </div>
                </div>
                <span className="text-xs font-mono text-terracotta-400 group-hover:translate-x-1 transition-transform">›</span>
              </a>

              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-2xl border border-white/5 bg-white/[0.02] p-4 text-slate-300 hover:border-forest-500/40 hover:text-white transition-all group"
              >
                <div className="flex items-center gap-3">
                  <IconLinkedIn className="w-5 h-5 text-slate-400 group-hover:text-forest-300 transition-colors" />
                  <div>
                    <div className="text-sm font-semibold text-white">LinkedIn</div>
                    <div className="text-xs font-mono text-slate-500">Mahmoud Beneddine</div>
                  </div>
                </div>
                <span className="text-xs font-mono text-forest-400 group-hover:translate-x-1 transition-transform">›</span>
              </a>
            </div>

            <div className="mt-8 rounded-2xl border border-terracotta-500/20 bg-terracotta-950/20 p-4">
              <div className="flex items-center gap-2 text-xs font-mono text-terracotta-400 mb-1">
                <IconShield className="w-4 h-4" />
                <span className="uppercase tracking-wider font-semibold">Location & Availability</span>
              </div>
              <p className="text-xs text-slate-300">
                Based in Saïda, Algeria. Available for remote engineering opportunities and software internships.
              </p>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl border border-white/10 bg-surface p-6 sm:p-8 md:p-10 shadow-glass"
          >
            <h3 className="text-2xl font-bold tracking-tight text-white mb-6">
              Send a Direct Message
            </h3>

            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              <div className="grid gap-6 sm:grid-cols-2">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-xs font-mono uppercase tracking-wider text-slate-400">
                    Your Name *
                  </label>
                  <input
                    id="name"
                    type="text"
                    autoComplete="name"
                    maxLength={120}
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Sarah Connor"
                    className={`w-full rounded-xl border bg-surface-raised px-4 py-3 text-sm text-white placeholder:text-slate-600 outline-none transition-colors focus:border-terracotta-400 ${errors.name ? "border-terracotta-500/70" : "border-white/10"
                      }`}
                  />
                  {errors.name && <p className="text-xs text-terracotta-400 font-mono">{errors.name}</p>}
                </div>

                <div className="space-y-2">
                  <label htmlFor="email" className="text-xs font-mono uppercase tracking-wider text-slate-400">
                    Email Address *
                  </label>
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    maxLength={254}
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="e.g. sarah@domain.com"
                    className={`w-full rounded-xl border bg-surface-raised px-4 py-3 text-sm text-white placeholder:text-slate-600 outline-none transition-colors focus:border-terracotta-400 ${errors.email ? "border-terracotta-500/70" : "border-white/10"
                      }`}
                  />
                  {errors.email && <p className="text-xs text-terracotta-400 font-mono">{errors.email}</p>}
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="subject" className="text-xs font-mono uppercase tracking-wider text-slate-400">
                  Subject (Optional)
                </label>
                <input
                  id="subject"
                  type="text"
                  maxLength={160}
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="e.g. Software Engineering Opportunity / Systems Project"
                  className="w-full rounded-xl border border-white/10 bg-surface-raised px-4 py-3 text-sm text-white placeholder:text-slate-600 outline-none transition-colors focus:border-terracotta-400"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-xs font-mono uppercase tracking-wider text-slate-400">
                  Your Message *
                </label>
                <textarea
                  id="message"
                  rows={5}
                  maxLength={5000}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Describe your inquiry, project scope, or technical challenge..."
                  className={`w-full rounded-xl border bg-surface-raised px-4 py-3 text-sm text-white placeholder:text-slate-600 outline-none transition-colors focus:border-terracotta-400 resize-none ${errors.message ? "border-terracotta-500/70" : "border-white/10"
                    }`}
                />
                {errors.message && <p className="text-xs text-terracotta-400 font-mono">{errors.message}</p>}
              </div>

              {(status === "sent" || status === "error") && (
                <div
                  role={status === "error" ? "alert" : "status"}
                  className={`rounded-xl border p-4 text-xs sm:text-sm font-mono ${
                    status === "sent"
                      ? "border-sage-500/30 bg-sage-950/20 text-sage-300"
                      : "border-terracotta-500/30 bg-terracotta-950/30 text-terracotta-300"
                  }`}
                >
                  {status === "sent" && "✓ "}
                  {statusMessage}
                </div>
              )}

              <button
                type="submit"
                disabled={status === "submitting"}
                className="w-full rounded-xl bg-white px-6 py-4 text-sm font-bold text-slate-950 transition-all hover:bg-slate-200 active:scale-95 disabled:opacity-50"
              >
                {status === "submitting" ? "Sending Message..." : "Send Direct Message →"}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
