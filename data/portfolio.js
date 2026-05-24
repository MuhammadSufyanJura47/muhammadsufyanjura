import {
  BadgeCheck,
  Blocks,
  BookOpenText,
  BriefcaseBusiness,
  Code2,
  ContactRound,
  Database,
  FileCode2,
  Github,
  Globe2,
  GraduationCap,
  LayoutDashboard,
  Layers3,
  MonitorSmartphone,
  Palette,
  PanelsTopLeft,
  Rocket,
  School,
  Server,
  Sparkles,
  Wrench
} from "lucide-react";

export const profile = {
  name: "Muhammad Sufyan Jura",
  title: "Full-Stack Web Developer",
  intro:
    "I build clean, fast, responsive websites and web applications with modern front-end tools and practical back-end systems.",
  email: "sufyanfaizan47@gmail.com",
  whatsapp: "923395858284",
  location: "Pakistan",
  github: "https://github.com/MuhammadSufyanJura47",
  linkedin: "https://www.linkedin.com/in/muhammadsufyanjura47/",
  facebook: "https://www.facebook.com/"
};

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Certifications", href: "#certifications" },
  { label: "Projects", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" }
];

export const highlights = [
  {
    icon: GraduationCap,
    title: "BSCS Student",
    text: "Computer Science foundation with practical web development experience."
  },
  {
    icon: Layers3,
    title: "Full-Stack Focus",
    text: "Comfortable with UI, business logic, databases, and deployment workflows."
  },
  {
    icon: BadgeCheck,
    title: "Client Ready",
    text: "Builds responsive websites, dashboards, and PHP MySQL applications."
  }
];

export const skills = [
  { name: "HTML", image: "/skills/html.png" },
  { name: "JavaScript", image: "/skills/javascript.png" },
  { name: "Bootstrap 5", image: "/skills/bootstrap.png" },
  { name: "CSS", image: "/skills/css.png" },
  { name: "React", image: "/skills/react.png" },
  { name: "Next.js", image: "/skills/nextjs.png" },
  { name: "PHP", image: "/skills/php.png" },
  { name: "Laravel", image: "/skills/laravel.png" },
  { name: "MySQL", image: "/skills/mysql.png" },
  { name: "Git", image: "/skills/git.png" },
  { name: "GitHub", image: "/skills/github.png" }
];

export const certifications = [
  {
    title: "Full Stack Web Development",
    issuer: "National University of Technology, Islamabad",
    date: "2025",
    description:
      "Training in full-stack web development with practical concepts across front-end, back-end, and deployment workflows.",
    image: "/certificates/full-stack-web-development-national-university-of-technology-islamabad.jpg",
    link: "https://nutech.edu.pk/"
  },
  {
    title: "Responsive Web Design",
    issuer: "freeCodeCamp",
    date: "2026",
    description:
      "Covers responsive layouts, mobile-first design, and accessible interface building.",
    image: "/certificates/responsive-web-design-freecodecamp.jpg",
    link: "https://www.freecodecamp.org/"
  },
  {
    title: "Effective Business Websites",
    issuer: "hp LIFE",
    date: "2026",
    description:
      "Focused on building useful business websites with clear structure, content, and user experience.",
    image: "/certificates/effective-business-websites-hp-life.jpg",
    link: "https://www.life-global.org/"
  },
  {
    title: "HTML Essential Training",
    issuer: "LinkedIn Learning",
    date: "2026",
    description:
      "Covers semantic HTML, page structure, and foundational markup best practices.",
    image: "/certificates/html-essential-training-linkedin-learning.jpg",
    link: "https://www.linkedin.com/learning/"
  },
  {
    title: "CSS Essential Training",
    issuer: "LinkedIn Learning",
    date: "2026",
    description:
      "Covers core CSS concepts, layout control, and styling patterns for modern websites.",
    image: "/certificates/css-essential-training-linkedin-learning.jpg",
    link: "https://www.linkedin.com/learning/"
  },
  {
    title: "Git Essential Training",
    issuer: "LinkedIn Learning",
    date: "2026",
    description:
      "Builds version control habits with Git, branches, commits, and collaborative workflows.",
    image: "/certificates/git-essential-training-linkedin-learning.jpg",
    link: "https://www.linkedin.com/learning/"
  },
   {
    title: "Search Techniques for Web Developers",
    issuer: "LinkedIn Learning",
    date: "2026",
    description:
      "Highlights practical search strategies, resource discovery, and developer workflow research techniques.",
    image: "/certificates/search-techniques-for-web-developers-linkedin-learning.jpg",
    link: "https://www.linkedin.com/learning/"
  },
  {
    title: "Learning REST APIs",
    issuer: "LinkedIn Learning",
    date: "2026",
    description:
      "Introduces REST API concepts, request handling, and connecting data-driven applications.",
    image: "/certificates/learning-rest-apis-linkedin-learning.jpg",
    link: "https://www.linkedin.com/learning/"
  }
];

export const projects = [
  {
    title: "Youth Empowerment Website",
    description:
      "A vibrant website for a youth empowerment organization, featuring event listings, volunteer sign-ups, and impact stories.",
    tech: ["Next.js", "React", "Tailwind CSS", "Framer Motion"],
    image: "/projects/youth-empowerment-website.png",
    live: "https://youthempowerment.vercel.app/",
    github: "https://github.com/MuhammadSufyanJura47/",
    icon: GraduationCap
  },
  {
    title: "Awaam ki Awaaz",
description:
  "An interactive survey platform designed to collect public opinions, feedback, and community responses through a simple and user-friendly interface.",
tech: ["PHP", "MySQL", "Bootstrap 5", "JavaScript"],
image: "/projects/awaam-ki-awaaz.png",
live: "https://awaamkiawaaz.infinityfreeapp.com/",
github: "https://github.com/MuhammadSufyanJura47/",
icon: GraduationCap
  },
  {
    title: "NCSR Trip Registration",
description:
  "A trip registration and ticket booking website developed for NCSR, allowing users to register and generate digital tickets through a responsive interface.",
tech: ["HTML", "CSS", "JavaScript", "Bootstrap 5"],
image: "/projects/ncsr-trip-registration.png",
live: "https://muhammadsufyanjura47.github.io/Trip-Tickets/",
github: "https://github.com/MuhammadSufyanJura47/",
icon: GraduationCap
  },
  {
    title: "NUTECH University Demo Website",
description:
  "A university admission system where students can apply for BS programs, generate roll number slips and fee slips, attempt entry tests, and admins can manage applicants, questions, results, and student records.",
tech: ["PHP", "MySQL", "Bootstrap 5", "JavaScript", "CSS"],
image: "/projects/nutech-demo-website.png",
live: "https://nutechdemo.infinityfreeapp.com/",
github: "https://github.com/MuhammadSufyanJura47/",
icon: GraduationCap
  },
  {
    title: "Pakistani Recipes",
description:
  "A Pakistani food recipes website featuring traditional and modern recipes with categorized browsing, recipe details, and a responsive user-friendly cooking experience.",
tech: ["PHP", "MySQL", "Bootstrap 5", "JavaScript"],
image: "/projects/pakistani-recipes.png",
live: "https://pakistanirecipies.lovestoblog.com/",
github: "https://github.com/MuhammadSufyanJura47/",
icon: GraduationCap
  }
];

export const services = [
  {
    title: "Portfolio Websites",
    text: "Personal portfolio websites with polished sections, project showcases, SEO, and contact forms.",
    icon: BriefcaseBusiness
  },
  {
    title: "School Management Websites",
    text: "School websites and management interfaces for admissions, notices, records, and admin pages.",
    icon: School
  },
  {
    title: "Business Websites",
    text: "Responsive websites for shops, services, startups, and local businesses.",
    icon: Globe2
  },
  {
    title: "PHP MySQL Web Applications",
    text: "Custom dashboards, forms, authentication flows, CRUD systems, and database-backed apps.",
    icon: Database
  },
  {
    title: "Landing Pages",
    text: "Fast, focused landing pages for products, offers, campaigns, and services.",
    icon: Rocket
  },
  {
    title: "Responsive Website Redesign",
    text: "Modern redesigns that improve mobile usability, spacing, performance, and visual quality.",
    icon: MonitorSmartphone
  }
];

export const chatbotQuestions = [
  {
    question: "What services do you offer?",
    answer:
      "I offer portfolio websites, business websites, school management websites, landing pages, responsive redesigns, and PHP MySQL web applications."
  },
  {
    question: "What technologies do you use?",
    answer:
      "I work with HTML, CSS, JavaScript, Bootstrap 5, React, Next.js, PHP, Laravel, MySQL, Git, and GitHub."
  },
  {
    question: "How can I contact you?",
    answer:
      "You can use the contact form, email button, or WhatsApp button in the contact section to discuss your project."
  },
  {
    question: "Can you build a school website?",
    answer:
      "Yes. I can build responsive school websites, admission pages, notice sections, admin dashboards, and PHP MySQL based management features."
  },
  {
    question: "What is your experience?",
    answer:
      "I am a BSCS student focused on practical web development, including React, Next.js, Laravel, PHP, MySQL, Bootstrap, and JavaScript projects."
  }
];
