import type { ReactNode } from "react";
import { Navbar } from "@/navbar";
import { Footer } from "@/footer";

// Set to the day the pages go live, e.g. "January 2, 2027".
const EFFECTIVE_DATE = "[date the page goes live]";

export const legalLinkClass = "text-yellow-400 underline underline-offset-2 hover:text-yellow-300";

export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-gray-100">
      <Navbar />
      <article id="main-content" className="max-w-3xl mx-auto px-4 sm:px-6 pt-32 pb-20">
        <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4">{title}</h1>
        <p className="text-gray-400 mb-10">Effective date: {EFFECTIVE_DATE}</p>
        <div className="space-y-10 text-gray-300 leading-relaxed">{children}</div>
      </article>
      <Footer />
    </main>
  );
}

export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-bold text-white">{title}</h2>
      {children}
    </section>
  );
}
