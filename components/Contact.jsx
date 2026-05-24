"use client";

import { motion } from "framer-motion";
import { Facebook, Github, Linkedin, Mail, MessageCircle, Send } from "lucide-react";
import { useRef, useState } from "react";
import SectionHeading from "./SectionHeading";
import { profile } from "@/data/portfolio";

export default function Contact() {
  const formspreeAction = "https://formspree.io/f/xkoerdbl";
  const formRef = useRef(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [submitState, setSubmitState] = useState("idle");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitState("sending");

    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch(formspreeAction, {
        method: "POST",
        headers: {
          Accept: "application/json"
        },
        body: formData
      });

      if (!response.ok) {
        throw new Error("Form submission failed");
      }

      form.reset();
      setSubmitState("success");
      setDialogOpen(true);
    } catch {
      setSubmitState("error");
    }
  };

  const handleSendAnother = () => {
    setDialogOpen(false);
    setSubmitState("idle");
    formRef.current?.reset();
  };

  const whatsappUrl = `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(
    "Hello Muhammad Sufyan Jura, I want to discuss a website project."
  )}`;

  return (
    <section id="contact" className="scroll-mt-24 bg-white py-20 sm:py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Contact"
          title="Start a project or ask a question"
          description="Use the form, WhatsApp, or email to discuss a portfolio, school website, business website, landing page, or PHP MySQL application."
        />

        <div className="grid gap-6 lg:grid-cols-[0.92fr_1.08fr]">
          <motion.div
            initial={{ opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.5 }}
            className="rounded-lg border border-sky-100 bg-gradient-to-br from-sky-50 to-white p-6 shadow-card sm:p-8"
          >
            <h3 className="text-2xl font-extrabold text-ink">Contact Details</h3>
            <p className="mt-3 leading-7 text-muted">
              Reach out through WhatsApp, email, or social profiles. I usually reply quickly with project scope, timeline, and pricing details.
            </p>

            <div className="mt-7 grid gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="focus-ring inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-500 px-5 py-4 text-sm font-bold text-white shadow-card transition hover:-translate-y-1 hover:bg-emerald-600"
              >
                <MessageCircle size={19} /> WhatsApp
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="focus-ring inline-flex items-center justify-center gap-2 rounded-lg bg-sky-600 px-5 py-4 text-sm font-bold text-white shadow-card transition hover:-translate-y-1 hover:bg-sky-700"
              >
                <Mail size={19} /> Email Me
              </a>
            </div>

            <div className="mt-7 flex gap-3">
              {[
                { label: "GitHub", href: profile.github, icon: Github },
                { label: "LinkedIn", href: profile.linkedin, icon: Linkedin },
                { label: "Facebook", href: profile.facebook, icon: Facebook }
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={item.label}
                    className="focus-ring inline-flex h-12 w-12 items-center justify-center rounded-lg border border-sky-100 bg-white text-ink shadow-card transition hover:-translate-y-1 hover:border-sky-300 hover:text-sky-700"
                  >
                    <Icon size={20} />
                  </a>
                );
              })}
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.5 }}
            onSubmit={handleSubmit}
            ref={formRef}
            className="rounded-lg border border-sky-100 bg-white p-6 shadow-card sm:p-8"
          >
            <div className="grid gap-5">
              <label className="grid gap-2 text-sm font-bold text-ink">
                Name
                <input
                  required
                  name="name"
                  type="text"
                  placeholder="Your name"
                  className="focus-ring rounded-lg border border-sky-100 bg-sky-50 px-4 py-3 text-base font-medium text-ink outline-none transition placeholder:text-slate-400 focus:bg-white"
                />
              </label>

              <label className="grid gap-2 text-sm font-bold text-ink">
                Email
                <input
                  required
                  name="email"
                  type="email"
                  placeholder="your@email.com"
                  className="focus-ring rounded-lg border border-sky-100 bg-sky-50 px-4 py-3 text-base font-medium text-ink outline-none transition placeholder:text-slate-400 focus:bg-white"
                />
              </label>

              <label className="grid gap-2 text-sm font-bold text-ink">
                Message
                <textarea
                  required
                  name="message"
                  rows={6}
                  placeholder="Tell me about your project"
                  className="focus-ring resize-none rounded-lg border border-sky-100 bg-sky-50 px-4 py-3 text-base font-medium text-ink outline-none transition placeholder:text-slate-400 focus:bg-white"
                />
              </label>
            </div>

            <button
              type="submit"
              disabled={submitState === "sending"}
              className="focus-ring mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-ink px-6 py-4 text-sm font-bold text-white shadow-card transition hover:-translate-y-1 hover:bg-sky-700"
            >
              {submitState === "sending" ? "Sending..." : <>Send Message <Send size={18} /></>}
            </button>

            {submitState === "error" ? (
              <p className="mt-4 rounded-lg bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700">
                Something went wrong while sending your message. Please try again.
              </p>
            ) : null}
          </motion.form>
        </div>
      </div>

      {dialogOpen ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 px-4 py-6 backdrop-blur-sm">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="thank-you-title"
            className="w-full max-w-lg rounded-[1.75rem] border border-white/70 bg-white p-6 text-center shadow-[0_30px_80px_rgba(15,23,42,0.28)] sm:p-8"
          >
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-cyan-50 text-sky-700">
              <Mail size={28} />
            </div>
            <h3 id="thank-you-title" className="mt-5 text-3xl font-black tracking-tight text-ink sm:text-4xl">
              Thank you!
            </h3>
            <p className="mt-3 text-sm leading-7 text-muted sm:text-base">
              Your message has been sent successfully. I’ll review it and get back to you as soon as possible.
            </p>
            <button
              type="button"
              onClick={handleSendAnother}
              className="focus-ring mt-6 inline-flex w-full items-center justify-center rounded-full bg-sky-600 px-6 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-sky-700"
            >
              Send Another Message
            </button>
          </div>
        </div>
      ) : null}
    </section>
  );
}
