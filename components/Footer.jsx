import { Facebook, Github, Linkedin } from "lucide-react";
import Image from "next/image";
import { navLinks, profile } from "@/data/portfolio";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-sky-100 bg-gradient-to-b from-white to-skysoft">
      <div className="section-shell grid gap-8 py-10 md:grid-cols-[1.2fr_0.8fr_0.8fr]">
        <div>
          <a href="#home" className="inline-flex items-center gap-3 rounded-lg">
            <span className="relative h-12 w-12 overflow-hidden rounded-lg bg-white shadow-card">
              <Image src="/logos/logo.png" alt="Muhammad Sufyan Jura logo" fill sizes="48px" className="object-contain p-1" />
            </span>
            <span className="font-extrabold text-ink">{profile.name}</span>
          </a>
          <p className="mt-4 max-w-md leading-7 text-muted">
            Front-End Developer and Full-Stack Web Developer building responsive websites,
            dashboards, and PHP MySQL web applications.
          </p>
        </div>

        <div>
          <h2 className="text-sm font-extrabold text-ink">Quick Links</h2>
          <div className="mt-4 grid gap-2">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="text-sm font-semibold text-muted transition hover:text-sky-700">
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-sm font-extrabold text-ink">Social</h2>
          <div className="mt-4 flex gap-3">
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
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-sky-100 bg-white text-ink shadow-card transition hover:border-sky-300 hover:text-sky-700"
                >
                  <Icon size={18} />
                </a>
              );
            })}
          </div>
        </div>
      </div>

      <div className="border-t border-sky-100 py-5 text-center text-sm font-semibold text-muted">
        Copyright {year} {profile.name}. All rights reserved.
      </div>
    </footer>
  );
}
