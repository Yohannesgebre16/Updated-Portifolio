"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  Send,
  Mail,
  Github,
  Linkedin,
  CheckCircle,
  AlertCircle,
} from "lucide-react";
import SectionWrapper, { staggerContainer, staggerItem } from "./SectionWrapper";

type FormStatus = "idle" | "sending" | "success" | "error";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState<FormStatus>("idle");
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const errors = {
    name: touched.name && form.name.trim().length < 2 ? "Name is required" : "",
    email:
      touched.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)
        ? "Valid email required"
        : "",
    message:
      touched.message && form.message.trim().length < 10
        ? "Message must be at least 10 characters"
        : "",
  };

  const isValid = !errors.name && !errors.email && !errors.message;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setTouched({ name: true, email: true, message: true });
    if (!isValid) return;

    setStatus("sending");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          message: form.message,
        }),
      });

      await res.json();

      if (!res.ok) {
        setStatus("error");
        setTimeout(() => setStatus("idle"), 4000);
        return;
      }

      setStatus("success");
      setForm({ name: "", email: "", message: "" });
      setTouched({});

      setTimeout(() => setStatus("idle"), 5000);
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 4000);
    }
  };

  const handleBlur = (field: string) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  return (
    <SectionWrapper id="contact" className="py-24 lg:py-32" delay={0}>
      <div className="mx-auto max-w-6xl px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.span
            variants={staggerItem}
            className="inline-block text-xs font-semibold tracking-widest uppercase text-amber mb-3"
          >
            Get in Touch
          </motion.span>
          <motion.h2
            variants={staggerItem}
            className="text-3xl sm:text-4xl font-bold tracking-tight mb-4 gradient-warm"
          >
            Let&apos;s Work Together
          </motion.h2>
          <motion.p
            variants={staggerItem}
            className="text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto"
          >
            Have a project in mind? I&apos;d love to hear about it. Reach out and
            let&apos;s discuss how we can bring your ideas to life.
          </motion.p>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid lg:grid-cols-5 gap-12 lg:gap-16"
        >
          {/* Left — Contact Info */}
          <motion.div variants={staggerItem} className="lg:col-span-2 space-y-8">
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-3">
                Contact Information
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Feel free to reach out through the form or connect with me
                directly. I typically respond within 24 hours.
              </p>
            </div>

            {/* Email */}
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-amber/10 flex items-center justify-center flex-shrink-0">
                <Mail size={18} className="text-amber" />
              </div>
              <div>
                <p className="text-sm font-medium text-foreground mb-1">Email</p>
                <a
                  href="mailto:yohannesgebre390@gmail.com"
                  className="text-sm text-amber hover:underline break-all"
                >
                  yohannesgebre390@gmail.com
                </a>
              </div>
            </div>

            {/* Social Links */}
            <div>
              <p className="text-sm font-medium text-foreground mb-3">
                Connect
              </p>
              <div className="flex gap-3">
                <a
                  href="https://github.com/Yohannesgebre16"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-11 h-11 rounded-xl bg-violet/10 border border-violet/20 flex items-center justify-center text-violet hover:bg-violet/15 transition-all duration-200"
                  aria-label="GitHub"
                >
                  <Github size={18} />
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-11 h-11 rounded-xl bg-cyan/10 border border-cyan/20 flex items-center justify-center text-cyan hover:bg-cyan/15 transition-all duration-200"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={18} />
                </a>
              </div>
            </div>

            {/* Decorative */}
            <div className="hidden lg:block pt-6">
              <div className="w-20 h-1 rounded-full bg-cyan/20" />
            </div>
          </motion.div>

          {/* Right — Contact Form */}
          <motion.div variants={staggerItem} className="lg:col-span-3">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="p-6 sm:p-8 rounded-2xl bg-card border border-border shadow-sm space-y-5"
            >
              {/* Name */}
              <div className="space-y-1.5">
                <label
                  htmlFor="contact-name"
                  className="block text-sm font-medium text-foreground"
                >
                  Full Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  placeholder="John Doe"
                  value={form.name}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, name: e.target.value }))
                  }
                  onBlur={() => handleBlur("name")}
                  className={`w-full px-4 py-3 rounded-xl bg-secondary/60 border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-cyan/30 focus:border-cyan/40 transition-all duration-200 ${
                    errors.name
                      ? "border-destructive/60 ring-1 ring-destructive/30"
                      : "border-border"
                  }`}
                />
                {errors.name && (
                  <p className="text-xs text-destructive flex items-center gap-1">
                    <AlertCircle size={12} />
                    {errors.name}
                  </p>
                )}
              </div>

              {/* Email */}
              <div className="space-y-1.5">
                <label
                  htmlFor="contact-email"
                  className="block text-sm font-medium text-foreground"
                >
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  placeholder="john@example.com"
                  value={form.email}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, email: e.target.value }))
                  }
                  onBlur={() => handleBlur("email")}
                  className={`w-full px-4 py-3 rounded-xl bg-secondary/60 border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-cyan/30 focus:border-cyan/40 transition-all duration-200 ${
                    errors.email
                      ? "border-destructive/60 ring-1 ring-destructive/30"
                      : "border-border"
                  }`}
                />
                {errors.email && (
                  <p className="text-xs text-destructive flex items-center gap-1">
                    <AlertCircle size={12} />
                    {errors.email}
                  </p>
                )}
              </div>

              {/* Message */}
              <div className="space-y-1.5">
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-foreground"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  placeholder="Tell me about your project..."
                  value={form.message}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, message: e.target.value }))
                  }
                  onBlur={() => handleBlur("message")}
                  className={`w-full px-4 py-3 rounded-xl bg-secondary/60 border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-cyan/30 focus:border-cyan/40 transition-all duration-200 resize-none ${
                    errors.message
                      ? "border-destructive/60 ring-1 ring-destructive/30"
                      : "border-border"
                  }`}
                />
                {errors.message && (
                  <p className="text-xs text-destructive flex items-center gap-1">
                    <AlertCircle size={12} />
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={status === "sending"}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-cyan text-cyan-foreground font-semibold text-sm hover:brightness-110 transition-all duration-200 shadow-lg shadow-cyan/20 hover:shadow-cyan/30 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {status === "sending" ? (
                  <>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{
                        duration: 1,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                      className="w-4 h-4 border-2 border-cyan-foreground/30 border-t-cyan-foreground rounded-full"
                    />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send size={15} />
                    Send Message
                  </>
                )}
              </button>

              {/* Status Messages */}
              {status === "success" && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2 text-sm text-emerald-500 dark:text-emerald-400"
                >
                  <CheckCircle size={16} />
                  Message sent successfully! I&apos;ll get back to you soon.
                </motion.div>
              )}
              {status === "error" && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2 text-sm text-destructive"
                >
                  <AlertCircle size={16} />
                  Something went wrong. Please try again.
                </motion.div>
              )}
            </form>
          </motion.div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}