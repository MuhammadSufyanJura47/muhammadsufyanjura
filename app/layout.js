import "./globals.css";
import SplashCursor from "@/components/SplashCursor";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://muhammadsufyanjura.tech";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Muhammad Sufyan Jura | Full-Stack Web Developer",
    template: "%s | Muhammad Sufyan Jura"
  },
  description:
    "Modern portfolio of Muhammad Sufyan Jura, a BSCS student and web developer building responsive websites, PHP MySQL applications, Laravel projects, React apps, and Next.js experiences.",
  keywords: [
    "Muhammad Sufyan Jura",
    "Front-End Developer",
    "Full-Stack Web Developer",
    "React Developer",
    "Next.js Developer",
    "Laravel Developer",
    "PHP MySQL Developer",
    "Portfolio Website",
    "School Management Website",
    "Business Website"
  ],
  authors: [{ name: "Muhammad Sufyan Jura" }],
  creator: "Muhammad Sufyan Jura",
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", type: "image/x-icon" }
    ],
    shortcut: ["/favicon.svg", "/favicon.ico"]
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Muhammad Sufyan Jura Portfolio",
    title: "Muhammad Sufyan Jura | Full-Stack Web Developer",
    description:
      "Clean, responsive, SEO-ready portfolio website for services, projects, skills, and contact.",
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "Muhammad Sufyan Jura portfolio preview"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Muhammad Sufyan Jura | Full-Stack Web Developer",
    description:
      "Portfolio for React, Next.js, Laravel, PHP, MySQL, and responsive website projects.",
    images: ["/og-image.svg"]
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1
    }
  }
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#eaf8ff"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <SplashCursor
          SIM_RESOLUTION={72}
          DYE_RESOLUTION={720}
          CAPTURE_RESOLUTION={256}
          DENSITY_DISSIPATION={4}
          VELOCITY_DISSIPATION={2.4}
          PRESSURE={0.1}
          CURL={3}
          PRESSURE_ITERATIONS={10}
          SPLAT_RADIUS={0.16}
          SPLAT_FORCE={3200}
          COLOR_UPDATE_SPEED={6}
          SHADING={false}
          RAINBOW_MODE={false}
          COLOR="#55b4f7"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Muhammad Sufyan Jura",
              url: siteUrl,
              sameAs: [
                "https://github.com/MuhammadSufyanJura47",
                "https://www.linkedin.com/in/muhammadsufyanjura47/"
              ],
              jobTitle: "Full-Stack Web Developer",
              worksFor: {
                "@type": "Organization",
                name: "Muhammad Sufyan Jura"
              }
            })
          }}
        />
        {children}
      </body>
    </html>
  );
}