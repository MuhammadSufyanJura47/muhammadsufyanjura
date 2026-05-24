"use client";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { skills } from "@/data/portfolio";

export default function Skills() {
  const marqueeItems = [...skills, ...skills];

  return (
    <section id="skills" className="scroll-mt-24 bg-gradient-to-b from-white to-skysoft py-14 sm:py-16">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Technologies"
          title="Real brand logos I use in the stack"
          description="A quick view of the technologies I use regularly for frontend and backend development."
        />

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="overflow-hidden rounded-3xl border border-white/80 bg-white/70 py-5 shadow-card backdrop-blur-xl sm:py-6"
        >
          <div className="marquee-mask">
            <div className="marquee-track hover:[animation-play-state:paused] motion-reduce:animate-none">
              {marqueeItems.map((skill, index) => {
                return (
                  <div
                    key={`${skill.name}-${index}`}
                    className="marquee-chip flex items-center justify-center transition-transform duration-300 hover:-translate-y-0.5"
                  >
                    <img
                      src={skill.image}
                      alt={`${skill.name} logo`}
                      className="skill-logo h-16 w-16 shrink-0 object-contain sm:h-20 sm:w-20"
                      loading="lazy"
                      decoding="async"
                      draggable="false"
                      onError={(e) => {
                        const el = e.currentTarget;
                        el.onerror = null;
                        const fallback = skill.name.replace(/[^A-Za-z0-9]/g, "").slice(0, 6).toUpperCase();
                        const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='256' height='256' viewBox='0 0 256 256'><rect width='256' height='256' rx='32' fill='#EEF6FB'/><rect x='16' y='16' width='224' height='224' rx='24' fill='none' stroke='#B7DDF1' stroke-width='6'/><text x='50%' y='52%' font-family='Inter, Arial, sans-serif' font-size='34' font-weight='700' fill='#0F2544' text-anchor='middle' dominant-baseline='middle'>${fallback}</text></svg>`;
                        el.src = `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
                        el.style.filter = "none";
                        el.style.opacity = "1";
                      }}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
