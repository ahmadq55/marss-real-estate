import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Resources | Marss Real Estate",
  description: "Free institutional-grade resources for commercial real estate investors, business sellers, and acquisition professionals — deal analysis frameworks and market tools.",
};

const articles = [
  {
    href: "/resources/deal-breakdowns",
    tag: "Deal Breakdowns",
    title: "Deal Breakdowns: Real Listings, Real Numbers",
    description: "Real listings taken apart using only the numbers the listing shows. What adds up, what doesn't, and what we ask for before putting a number on a deal.",
    readTime: "5 min read",
  },
  {
    href: "/resources/analyze-commercial-deal",
    tag: "Underwriting Framework",
    title: "How to Analyze a Multifamily or Commercial Deal in Under 15 Minutes",
    description: "A rapid-triage framework for income-producing properties — Cap Rate validation, NOI stress testing at -10% and -20%, DSCR hard gates, and a disciplined Go / No-Go decision before committing to full diligence.",
    readTime: "10 min read",
  },
  {
    href: "/resources/analyze-business-acquisition",
    tag: "Underwriting Framework",
    title: "How to Analyze a Business Acquisition in Under 15 Minutes",
    description: "A rapid-triage framework for screening service-based and cash-flow businesses — SDE and EBITDA extraction, valuation multiple sanity check, capital stack stress testing, and hard gates before full due diligence.",
    readTime: "10 min read",
  },
  {
    href: "/resources/ai-tools-2026",
    tag: "Tools & Technology",
    title: "5 AI Tools Every Commercial Real Estate Investor Is Using in 2026",
    description: "From deal screening to financial extraction, these AI-powered platforms are cutting commercial real estate analysis time from days to minutes — with practical integration into your acquisition workflow.",
    readTime: "7 min read",
  },
];

const products = [
  {
    href: "https://payhip.com/b/YT1V7",
    title: "Marss Deal-Underwriting V1",
    price: "$50",
    description: "An Excel workbook for a first look at a property deal. Enter the price, income, expenses and financing to see NOI, cash flow, debt coverage, a stress test and a refinance check.",
  },
  {
    href: "https://payhip.com/b/9zDUE",
    title: "Workbook + Marss Underwriting Playbook V1",
    price: "$100",
    description: "The same workbook, plus an 8-page PDF that shows your AI assistant how to read the deal documents and list the numbers to type in. You check them and enter them yourself.",
  },
];

export default function ResourcesPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16">
      <div className="mb-12">
        <div className="text-yellow-500 text-xs font-bold tracking-[0.3em] uppercase mb-4">Free Resources</div>
        <h1 className="text-4xl font-bold text-white mb-4">Institutional-Grade Guides for Serious Investors</h1>
        <p className="text-gray-400 text-lg max-w-2xl">Built for commercial real estate professionals and business acquisition specialists. Practical frameworks you can deploy on your next deal.</p>
      </div>
      <div className="space-y-6">
        {articles.map((article) => (
          <Link key={article.href} href={article.href} className="block group">
            <div className="border border-[#1f1f1f] hover:border-yellow-900/50 bg-[#0d0d0d] hover:bg-[#111] rounded-xl p-7 transition-all duration-300">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-xs font-semibold text-yellow-500 bg-yellow-500/10 border border-yellow-500/20 px-2.5 py-0.5 rounded-full">{article.tag}</span>
                    <span className="text-gray-400 text-xs">{article.readTime}</span>
                  </div>
                  <h2 className="text-xl font-bold text-white group-hover:text-yellow-400 transition-colors mb-2">{article.title}</h2>
                  <p className="text-gray-400 text-sm leading-relaxed">{article.description}</p>
                </div>
                <div className="shrink-0 text-gray-400 group-hover:text-yellow-400 transition-colors mt-1">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
      <section id="underwriting-tools" aria-labelledby="underwriting-tools-heading" className="mt-10 scroll-mt-20 border border-yellow-900/30 bg-[#0d0d0d] rounded-xl p-7">
        <div className="flex items-center gap-3 mb-3">
          <span className="text-xs font-semibold text-yellow-500 bg-yellow-500/10 border border-yellow-500/20 px-2.5 py-0.5 rounded-full">Paid Downloads</span>
        </div>
        <h2 id="underwriting-tools-heading" className="text-xl font-bold text-white mb-2">Underwrite a property deal yourself</h2>
        <p className="text-gray-400 text-sm leading-relaxed mb-5">The formulas are already built, so you spend a lot less time on each deal. If you&apos;re new to underwriting, the How to Use tab walks you through it.</p>
        <div className="grid sm:grid-cols-2 gap-4">
          {products.map((product) => (
            <div key={product.href} className="flex flex-col border border-[#1f1f1f] bg-[#0a0a0a] rounded-lg p-5">
              <h3 className="text-base font-bold text-white mb-1">{product.title}</h3>
              <p className="text-yellow-400 font-bold mb-3">{product.price}</p>
              <p className="text-gray-400 text-sm leading-relaxed mb-5 flex-1">{product.description}</p>
              <a href={product.href} target="_blank" rel="noopener noreferrer" className="inline-block text-center bg-yellow-400 hover:bg-yellow-300 text-black font-bold px-6 py-3 rounded-lg text-sm transition-colors">See what&apos;s included<span className="sr-only"> in {product.title} (opens in a new tab)</span></a>
            </div>
          ))}
        </div>
        <p className="text-gray-400 text-xs leading-relaxed mt-4">You need the desktop version of Excel, on Windows or Mac. The playbook also needs your own AI account, and we&apos;ve tested it with Claude only. Sold through Payhip. Sales tax may be added at checkout. These are educational tools, not investment, legal, tax or lending advice.</p>
      </section>
      <div className="mt-10 border border-yellow-900/30 bg-[#0d0d0d] rounded-xl p-7">
        <div className="flex items-center gap-3 mb-3">
          <span className="text-xs font-semibold text-yellow-500 bg-yellow-500/10 border border-yellow-500/20 px-2.5 py-0.5 rounded-full">Learn the Method</span>
        </div>
        <h2 className="text-xl font-bold text-white mb-2">Want to learn the Equity Carry Method?</h2>
        <p className="text-gray-400 text-sm leading-relaxed mb-5">Equity Carry Academy is a paid membership that teaches how to find, evaluate and pursue business acquisitions, with weekly live training and a community of people doing deals. There&apos;s also a free Saturday workshop if you want to see it first.</p>
        <a href="https://www.skool.com/equity-carry-academy-3337/about?ref=ada35b20dfb04c6f8cae5ac77f88d79f" target="_blank" rel="noopener noreferrer sponsored" className="inline-block bg-yellow-400 hover:bg-yellow-300 text-black font-bold px-6 py-3 rounded-lg text-sm transition-colors">Visit Equity Carry Academy<span className="sr-only"> (opens in a new tab)</span></a>
        <p className="text-gray-500 text-xs mt-4">Affiliate link: I may earn a commission if you join.</p>
      </div>
      <div className="mt-16 bg-gradient-to-br from-[#0d0900] to-[#0a0a0a] border border-yellow-900/30 rounded-2xl p-8 text-center">
        <div className="text-yellow-500 text-xs font-bold tracking-widest uppercase mb-3">Have a Deal?</div>
        <h3 className="text-2xl font-bold text-white mb-3">Get a Second Set of Eyes Before You Commit</h3>
        <p className="text-gray-400 text-sm mb-6 max-w-lg mx-auto">Submit your deal to Marss Real Estate. We screen and review qualified submissions against our acquisition criteria and follow up if there is a fit.</p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/#contact" className="inline-block bg-yellow-400 hover:bg-yellow-300 text-black font-bold px-6 py-3 rounded-lg text-sm transition-colors">Submit a Deal</Link>
          <a href="tel:9726946407" className="inline-block border border-yellow-400/30 hover:border-yellow-400/60 text-yellow-400 font-semibold px-6 py-3 rounded-lg text-sm transition-colors">Call 972.694.6407</a>
        </div>
      </div>
    </div>
  );
}
