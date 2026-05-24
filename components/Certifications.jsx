"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { BadgeCheck, Award, X } from "lucide-react";
import Image from "next/image";
import SectionHeading from "./SectionHeading";
import { certifications } from "@/data/portfolio";

export default function Certifications() {
  const [selectedCertificate, setSelectedCertificate] = useState(null);

  return (
    <>
      <section id="certifications" className="scroll-mt-24 bg-gradient-to-b from-skysoft to-white py-20 sm:py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Certifications"
          title="Professional certifications and learning milestones"
          description="A curated list of certifications that reflect practical learning, consistency, and professional growth."
        />

        {certifications.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {certifications.map((item, index) => {
              return (
                <motion.article
                  key={item.title}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.5, delay: index * 0.06 }}
                  className="group flex h-full flex-col overflow-hidden rounded-lg border border-sky-100 bg-white shadow-card transition hover:-translate-y-1 hover:border-sky-200 hover:shadow-soft"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-sky-50">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                      className="object-contain object-center p-4"
                    />

                    <div className="absolute left-3 top-3 inline-flex items-center gap-2 rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold text-sky-700 shadow-card backdrop-blur-sm">
                      <BadgeCheck size={14} className="shrink-0" />
                      <span>Certificate</span>
                    </div>
                  </div>

                  <div className="flex h-full flex-col p-5">
                    <div className="mb-4 inline-flex w-fit items-center gap-2 rounded-lg bg-sky-50 px-2.5 py-1 text-[11px] font-bold text-sky-700">
                      <Award size={14} />
                      <span>{item.issuer}</span>
                    </div>

                    <h3 className="text-xl font-extrabold leading-snug text-ink">{item.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-muted">{item.description}</p>

                    <div className="mt-4 flex items-center justify-between gap-3 text-sm text-muted">
                      <span>{item.date}</span>
                      <button
                        type="button"
                        onClick={() => setSelectedCertificate(item)}
                        className="focus-ring inline-flex items-center gap-2 font-semibold text-sky-700 transition hover:text-sky-800"
                      >
                        View Certificate
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45 }}
            className="mx-auto max-w-3xl rounded-3xl border border-dashed border-sky-200 bg-white/80 p-6 text-center shadow-card backdrop-blur-sm sm:p-8"
          >
            <div className="mx-auto mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-100 text-sky-700">
              <BadgeCheck size={28} />
            </div>
            <h3 className="text-2xl font-bold text-ink">Add your certificate images here</h3>
            <p className="mt-3 leading-7 text-muted">
              Put each certificate image inside public/certificates and then add an entry in data/portfolio.js.
              Use the image path like /certificates/your-certificate-name.png.
            </p>
          </motion.div>
        )}
      </div>
      </section>

      {selectedCertificate ? (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/70 px-4 py-6 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedCertificate.title} certificate preview`}
          onClick={() => setSelectedCertificate(null)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="relative w-full max-w-5xl overflow-hidden rounded-[2rem] bg-white shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedCertificate(null)}
              className="focus-ring absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-ink shadow-card transition hover:bg-white"
              aria-label="Close certificate preview"
            >
              <X size={20} />
            </button>

            <div className="grid gap-0 lg:grid-cols-[1.1fr_0.9fr]">
              <div className="relative min-h-[320px] bg-sky-50 p-4 sm:min-h-[480px] sm:p-6">
                <div className="relative h-full min-h-[280px] overflow-hidden rounded-[1.5rem] border border-sky-100 bg-white shadow-card sm:min-h-[420px]">
                  <Image
                    src={selectedCertificate.image}
                    alt={selectedCertificate.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    className="object-contain object-center p-4 sm:p-6"
                  />
                </div>
              </div>

              <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
                <div className="mb-4 inline-flex w-fit items-center gap-2 rounded-lg bg-sky-50 px-2.5 py-1 text-[11px] font-bold text-sky-700">
                  <Award size={14} />
                  <span>{selectedCertificate.issuer}</span>
                </div>

                <h3 className="text-3xl font-extrabold leading-tight text-ink">{selectedCertificate.title}</h3>
                <p className="mt-3 text-sm font-semibold uppercase tracking-wide text-sky-600">
                  {selectedCertificate.date}
                </p>
                <p className="mt-4 max-w-xl leading-8 text-muted">{selectedCertificate.description}</p>

                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => setSelectedCertificate(null)}
                    className="focus-ring inline-flex items-center justify-center rounded-lg bg-sky-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-sky-700"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      ) : null}
    </>
  );
}