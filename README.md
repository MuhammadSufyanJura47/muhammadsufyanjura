# Muhammad Sufyan Jura Portfolio

Complete modern portfolio website built with Next.js App Router, React, Tailwind CSS, Framer Motion, and Three.js.

## Folder To Create

Create one project folder:

```bash
mkdir muhammad-sufyan-jura-portfolio
cd muhammad-sufyan-jura-portfolio
```

If you are using this Codex workspace, the folder and files are already created here:

```text
C:\Users\muham\Documents\Codex\2026-05-22\create-a-complete-modern-portfolio-website
```

## Commands To Run

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open the website:

```text
http://localhost:3000
```

Create a production build:

```bash
npm run build
```

Run the production build:

```bash
npm run start
```

## File Structure

```text
app/
  globals.css
  layout.js
  page.js
  robots.js
  sitemap.js
components/
  About.jsx
  Chatbot.jsx
  Contact.jsx
  Footer.jsx
  Hero.jsx
  Navbar.jsx
  Projects.jsx
  SectionHeading.jsx
  Services.jsx
  Skills.jsx
  ThreeBackground.jsx
data/
  portfolio.js
public/
  favicon.svg
  og-image.svg
.gitignore
jsconfig.json
next.config.mjs
package-lock.json
package.json
postcss.config.mjs
tailwind.config.js
README.md
```

## Files To Edit For Your Details

Most personal content is in:

```text
data/portfolio.js
```

Update these values before publishing:

- Email address
- WhatsApp number
- GitHub link
- LinkedIn link
- Facebook link
- Project live demo links
- Project GitHub links

For SEO domain settings, set this environment variable in Vercel:

```text
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

## Deploy On Vercel

1. Push this project to GitHub.
2. Go to [Vercel](https://vercel.com).
3. Click `Add New Project`.
4. Import your GitHub repository.
5. Keep the framework preset as `Next.js`.
6. Add `NEXT_PUBLIC_SITE_URL` in Environment Variables.
7. Click `Deploy`.

Vercel will install dependencies and run:

```bash
npm run build
```

## Notes

- The contact form is front-end only. For real email delivery, connect it to Formspree, EmailJS, or a Next.js API route.
- The chatbot is fully local React state with predefined questions and answers. It does not use any API.
- The animated hero background uses Three.js and is loaded only on the client.
