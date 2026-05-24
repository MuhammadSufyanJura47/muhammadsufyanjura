"use client";

import { motion } from "framer-motion";
import { Code2 } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { highlights } from "@/data/portfolio";

export default function About() {
  return (
    <section id="about" className="scroll-mt-24 bg-white py-20 sm:py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="About"
          title="A practical developer focused on clean user experiences"
          description="I combine front-end design, responsive layouts, and database-backed development to create websites that are easy to use and simple to maintain."
        />

        <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <motion.article
            initial={{ opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.55 }}
            className="glass-panel rounded-lg p-6 sm:p-8"
          >
            <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-lg bg-sky-100 text-sky-700">
              <Code2 size={28} />
            </div>
            <h3 className="text-2xl font-bold text-ink">Professional Bio</h3>
            <p className="mt-4 leading-8 text-muted">
              I am Muhammad Sufyan Jura, a BSCS student and web developer who works with PHP,
              MySQL, Laravel, React, Next.js, Bootstrap, and JavaScript. I enjoy building modern
              interfaces, practical dashboards, registration systems, and websites that work well
              on mobile, tablet, laptop, and desktop screens.
            </p>
            <p className="mt-4 leading-8 text-muted">
              My focus is simple: write clean code, keep layouts organized, make content easy to
              edit, and deliver websites that feel professional without becoming complicated.
            </p>
          </motion.article>

          <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
            {highlights.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.article
                  key={item.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  className="rounded-lg border border-sky-100 bg-gradient-to-br from-white to-sky-50 p-6 shadow-card transition hover:-translate-y-1 hover:shadow-soft"
                >
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-white text-sky-700 shadow-card">
                    <Icon size={24} />
                  </div>
                  <h3 className="text-lg font-bold text-ink">{item.title}</h3>
                  <p className="mt-2 leading-7 text-muted">{item.text}</p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
