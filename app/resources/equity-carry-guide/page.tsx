import type { Metadata } from "next";
import Link from "next/link";
import { AcademyPromo } from "@/academy-promo";
import { AdviceDisclaimer } from "@/disclaimer";

export const metadata: Metadata = {
  title: "How Equity Carry Works: A Guide for Sellers | Marss Real Estate",
  description:
    "How a seller can take cash at closing and keep part of the price as equity: how payment works, what protects you, the risks, and what to ask before you agree.",
  alternates: { canonical: "/resources/equity-carry-guide" },
};

const parts = [
  {
    title: "Cash at closing",
    body: "You receive part of the price in cash on the day of closing. That cash often comes from a loan on the real estate, so the lender is paid first.",
  },
  {
    title: "Your carried equity",
    body: "The rest of the price stays in the deal as your equity, usually a preferred equity position in the company or trust that buys the property. Preferred means you are paid ahead of the buyer's own share of profit.",
  },
  {
    title: "The buyer's side",
    body: "The buyer runs the property or business and is responsible for the loan. We are a real estate acquisition group that works with private investors, so the money for a deal may come from more than one place. Ask any buyer, including us, to show where it comes from.",
  },
];

const timeline = [
  { title: "Closing", body: "The property or business changes hands and you receive the agreed cash." },
  {
    title: "While the buyer operates",
    body: "You may receive regular payments on the equity you carried. The amount and the start date are set in the agreement.",
  },
  {
    title: "Payoff",
    body: "Your remaining balance is paid on an agreed date, or when the property is refinanced or sold.",
  },
];

const protections = [
  { title: "Approval rights", body: "Your say over major decisions, such as selling the property or adding debt." },
  { title: "Default terms", body: "What counts as a default, how long the buyer has to fix it, and what you can do if they don't." },
  { title: "Order of payment", body: "Who gets paid first from income, a refinance or a sale." },
  { title: "Reporting", body: "Which financial reports you receive, and how often." },
];

const risks = [
  "Part of your price depends on how the property or business performs after you sell.",
  "The lender is paid before you. If the loan goes into default, your equity is at risk.",
  "Preferred equity is not the same as a recorded lien. Your rights come from the documents, so the wording matters.",
  "A refinance or sale can take longer than planned, or bring in less than expected.",
];

const h2 = "text-2xl font-bold text-white mb-4";
const card = "border border-[#1f1f1f] bg-[#0d0d0d] rounded-xl p-5";

export default function EquityCarryGuidePage() {
  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 py-16">
      <div className="mb-10">
        <div className="flex items-center gap-3 mb-6">
          <span className="text-xs font-semibold text-yellow-500 bg-yellow-500/10 border border-yellow-500/20 px-2.5 py-0.5 rounded-full">Seller Guide</span>
          <span className="text-gray-400 text-xs">4 min read</span>
        </div>
        <h1 className="text-4xl font-bold text-white mb-4 leading-tight">How Equity Carry Works: A Guide for Sellers</h1>
        <p className="text-gray-400 text-lg leading-relaxed">
          With Equity Carry, you take part of your price in cash at closing and keep the rest in the deal as
          equity. Here is how that works, what protects you, and where the risks are.
        </p>
        <p className="mt-6 rounded-xl border border-yellow-900/40 bg-[#0d0900] px-5 py-4 text-gray-400 text-sm leading-relaxed">
          This guide is general education, not legal, tax or investment advice, and it is not an offer. Terms
          differ from deal to deal. Have your own attorney and CPA review any agreement before you sign.
        </p>
      </div>

      <div className="space-y-10">
        <section>
          <h2 className={h2}>Why a seller might consider it</h2>
          <p className="text-gray-400 leading-relaxed">
            A buyer who relies only on a bank loan can lose the deal if the appraisal comes in low or the loan
            terms change. When you carry part of the price, the buyer needs to borrow less. That can keep a sale
            moving, and it can leave more room on price than an all-cash offer. In return, you wait for part of
            your money.
          </p>
        </section>

        <section>
          <h2 className={h2}>The three parts of the deal</h2>
          <div className="space-y-4">
            {parts.map((p) => (
              <div key={p.title} className={card}>
                <h3 className="text-white font-bold mb-1">{p.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{p.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className={h2}>When you get paid</h2>
          <ol className="space-y-5">
            {timeline.map((t, i) => (
              <li key={t.title} className="flex gap-4">
                <span aria-hidden="true" className="w-7 h-7 rounded-full bg-yellow-500/10 border border-yellow-500/30 flex items-center justify-center shrink-0 text-yellow-400 font-bold text-xs">{i + 1}</span>
                <div>
                  <h3 className="text-white font-semibold">{t.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed mt-1">{t.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section>
          <h2 className={h2}>What the agreement should spell out</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {protections.map((p) => (
              <div key={p.title} className={card}>
                <h3 className="text-white font-bold mb-1">{p.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{p.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className={h2}>The risks</h2>
          <ul className="list-disc pl-5 space-y-2 text-gray-400 leading-relaxed">
            {risks.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className={h2}>Taxes</h2>
          <p className="text-gray-400 leading-relaxed">
            Receiving the price over several years may let you spread out some of the tax. Whether it does depends
            on how the deal is written and on your own situation, so ask your CPA before you agree to terms.
          </p>
        </section>

        <section>
          <h2 className={h2}>Is it right for you?</h2>
          <p className="text-gray-400 leading-relaxed mb-3">
            <strong className="text-white">It may fit</strong> if you don&apos;t need the whole price on day one,
            and you are comfortable staying tied to the property until you are paid off.
          </p>
          <p className="text-gray-400 leading-relaxed">
            <strong className="text-white">It probably doesn&apos;t fit</strong> if you need all of your money at
            closing or want no further connection to the property. A cash sale may suit you better.
          </p>
        </section>

        <div className="border border-yellow-900/30 bg-gradient-to-br from-[#0d0900] to-[#0a0a0a] rounded-2xl p-8">
          <h2 className="text-xl font-bold text-white mb-2">Take this to your attorney or CPA</h2>
          <p className="text-gray-400 text-sm mb-5">
            The PDF covers the main points on one page. If you have a property in mind, tell us about it.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <a href="/equity-carry-overview.pdf" download className="inline-block bg-yellow-400 hover:bg-yellow-300 text-black font-bold px-6 py-3 rounded-lg text-sm transition-colors text-center">Download the PDF</a>
            <Link href="/#contact" className="inline-block border border-yellow-400/30 hover:border-yellow-400/60 text-yellow-400 font-semibold px-6 py-3 rounded-lg text-sm transition-colors text-center">Discuss your property</Link>
          </div>
        </div>
      </div>

      <AcademyPromo />
      <AdviceDisclaimer />
    </article>
  );
}
