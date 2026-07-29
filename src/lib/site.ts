/**
 * Single source of truth for personal / deployment details.
 *
 * NOTE: `url` is used for canonical links, sitemap and Open Graph tags.
 * On Vercel it falls back to the deployment URL automatically, but set
 * NEXT_PUBLIC_SITE_URL in the project's Environment Variables to your final
 * domain so canonical URLs are stable across preview and production.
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
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    vercelUrl ??
    "http://localhost:3000",
  description:
    "Kushagra Singh — Software Engineer building developer tools, medical imaging software and open-source infrastructure. Python, TypeScript, Go, Next.js, Docker & Kubernetes.",
  socials: {
    github: "https://github.com/Halcyonic-01",
    linkedin: "https://www.linkedin.com/in/kushagra-singh-47b0a532a/",
    discord: "https://discord.com/users/1377566427619528767",
    email: "mailto:skushagra589@gmail.com",
  },
} as const;

export const navLinks = [
  { href: "#open-source", label: "Open Source" },
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
] as const;
