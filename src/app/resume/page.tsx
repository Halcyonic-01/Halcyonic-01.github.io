import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Résumé",
  description: `Résumé of ${site.name}, software engineer and open-source contributor.`,
  alternates: { canonical: site.resume },
};

export default function Resume() {
  return (
    <main id="top" className="container-page py-20">
      <meta httpEquiv="refresh" content={`0;url=${site.resume}`} />
      <h1 className="mb-6 text-3xl">{site.name} — Résumé</h1>
      <a className="button button-primary" href={site.resume}>
        Open résumé (PDF) ↗
      </a>
    </main>
  );
}
