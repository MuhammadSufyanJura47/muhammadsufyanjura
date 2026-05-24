"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowRight, Github, Mail, MousePointer2 } from "lucide-react";
import { profile } from "@/data/portfolio";

const ThreeBackground = dynamic(() => import("./ThreeBackground"), { ssr: false });

export default function Hero() {
  return (
    <section
      id="home"
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-gradient-to-br from-white via-skysoft to-cyansoft py-14 sm:py-16 lg:py-18"
    >
      <ThreeBackground />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-white to-transparent" aria-hidden="true" />

      <div className="section-shell relative z-10 flex w-full justify-center py-2 sm:py-4 lg:py-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="glass-panel w-full max-w-3xl rounded-[2rem] px-5 py-8 text-center shadow-card sm:px-8 sm:py-10 lg:px-12 lg:py-12"
        >
          <div className="mb-4 inline-flex items-center gap-2 self-center rounded-lg border border-sky-100 bg-white/75 px-4 py-2 text-xs font-semibold text-sky-700 shadow-card backdrop-blur-md sm:text-sm">
            <span className="h-2 w-2 rounded-lg bg-cyan-400" aria-hidden="true" />
            Available for web development projects
          </div>

          <h1 className="text-3xl font-extrabold leading-tight text-ink sm:text-4xl lg:text-5xl">
            {profile.name}
            <span className="gradient-text block">{profile.title}</span>
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-muted sm:text-lg">
            {profile.intro}
          </p>

          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <a
              href="#projects"
              className="focus-ring inline-flex items-center justify-center gap-2 rounded-lg bg-sky-600 px-5 py-3 text-sm font-bold text-white shadow-soft transition hover:-translate-y-1 hover:bg-sky-700"
            >
              View Projects <ArrowRight size={18} />
            </a>
            <a
              href="#contact"
              className="focus-ring inline-flex items-center justify-center gap-2 rounded-lg border border-sky-200 bg-white/85 px-5 py-3 text-sm font-bold text-ink shadow-card backdrop-blur-md transition hover:-translate-y-1 hover:border-sky-400 hover:text-sky-700"
            >
              Contact Me <Mail size={18} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
