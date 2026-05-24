"use client";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { services } from "@/data/portfolio";

export default function Services() {
  return (
    <section id="services" className="scroll-mt-24 bg-gradient-to-b from-skysoft to-white py-20 sm:py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Services"
          title="Web development services for students, schools, and businesses"
          description="From simple landing pages to database-backed dashboards, each service is designed to be responsive, clean, and easy to manage."
        />

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.article
                key={service.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
                className="flex h-full flex-col rounded-lg border border-sky-100 bg-white p-6 shadow-card transition hover:-translate-y-1 hover:shadow-soft"
              >
                <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-100 to-sky-100 text-sky-700 shadow-card">
                  <Icon size={28} className="shrink-0" />
                </div>
                <h3 className="text-xl font-extrabold text-ink">{service.title}</h3>
                <p className="mt-3 leading-7 text-muted">{service.text}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
