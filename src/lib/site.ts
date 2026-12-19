/**
 * Single source of truth for personal / deployment details.
 *
 * NOTE: `url` is used for canonical links, sitemap and Open Graph tags.
 * The Pages workflow supplies the public site URL at build time. Set
 * NEXT_PUBLIC_SITE_URL when exporting for another host.
 */

const vercelUrl = process.env.NEXT_PUBLIC_VERCEL_URL
  ? `https://${process.env.NEXT_PUBLIC_VERCEL_URL}`
  : undefined;

export const site = {
  name: "Kushagra Singh",
  role: "Software Engineer",
  location: "Bengaluru, Karnataka, India",
  email: "skushagra589@gmail.com",
  phone: "+91 95802 03565",
  resume: "/KUSHAGRA_SINGH_RESUME.pdf",
  url: (
    process.env.NEXT_PUBLIC_SITE_URL ??
    vercelUrl ??
    "https://halcyonic-01.github.io"
  ).replace(/\/+$/, ""),
  description:
    "Kushagra Singh — Software engineer and open-source contributor interested in DevOps, platform engineering, Kubernetes and cloud infrastructure. Explore Chronicle, DriftScope, Editon and upstream CNCF contributions.",
  socials: {
    github: "https://github.com/Halcyonic-01",
    linkedin: "https://www.linkedin.com/in/kushagra-singh-47b0a532a/",
    discord: "https://discord.com/users/1377566427619528767",
    email: "mailto:skushagra589@gmail.com",
  },
} as const;

export const navLinks = [
  { href: "#about", label: "Stack" },
  { href: "#work", label: "Projects" },
  { href: "#open-source", label: "Open source" },
  { href: "#playground", label: "Playground" },
  { href: "#profile", label: "About" },
  { href: "#contact", label: "Contact" },
] as const;
