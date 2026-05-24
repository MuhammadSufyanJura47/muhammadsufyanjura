"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import Image from "next/image";
import SectionHeading from "./SectionHeading";
import { projects } from "@/data/portfolio";

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-24 bg-white py-20 sm:py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Projects"
          title="Featured projects with real-world website patterns"
          description="Each project highlights the problem solved, the technology stack used, and links to live demo and source code."
        />

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project, index) => {
            const Icon = project.icon;

            return (
              <motion.article
                key={project.title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: index * 0.06 }}
                className="group flex h-full flex-col rounded-lg border border-sky-100 bg-white p-4 shadow-card transition hover:-translate-y-1 hover:border-sky-200 hover:shadow-soft sm:p-5"
              >
                <div className="mb-4 overflow-hidden rounded-2xl border border-sky-100 bg-gradient-to-br from-sky-50 via-white to-cyan-50 p-3 shadow-card">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-sky-100 bg-sky-50 p-3">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                      className="object-contain object-center"
                    />

                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/12 via-transparent to-transparent" />

                    <div className="absolute left-3 top-3 inline-flex items-center gap-2 rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold text-sky-700 shadow-card backdrop-blur-sm">
                      <Icon size={14} className="shrink-0" />
                      <span>Preview</span>
                    </div>
                  </div>
                </div>

                <div className="mb-4 flex items-start justify-between gap-4">
                  <span className="rounded-lg bg-sky-50 px-2.5 py-1 text-[11px] font-bold text-sky-700">
                    Project {index + 1}
                  </span>
                </div>

                <h3 className="text-xl font-extrabold leading-snug text-ink">{project.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{project.description}</p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span key={tech} className="rounded-lg border border-sky-100 bg-sky-50 px-2.5 py-1 text-[11px] font-bold text-sky-700">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-auto flex flex-col gap-2 pt-5 sm:flex-row">
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="focus-ring inline-flex items-center justify-center gap-2 rounded-lg bg-sky-600 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-sky-700"
                  >
                    Live Demo <ExternalLink size={17} />
                  </a>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="focus-ring inline-flex items-center justify-center gap-2 rounded-lg border border-sky-200 bg-white px-4 py-2.5 text-sm font-bold text-ink transition hover:border-sky-400 hover:text-sky-700"
                  >
                    GitHub <Github size={17} />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
