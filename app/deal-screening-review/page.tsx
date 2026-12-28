import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/navbar";
import { Footer } from "@/footer";

const DESCRIPTION =
  "Send your deal documents and get a free written review with a Go / No-Go recommendation and the reasons for it.";

export const metadata: Metadata = {
  title: "Free Deal Screening Review | Marss Real Estate",
  description: DESCRIPTION,
  alternates: { canonical: "/deal-screening-review" },
  openGraph: {
    title: "Send us your deal. Get a free written review.",
    description: DESCRIPTION,
    url: "/deal-screening-review",
    siteName: "Marss Real Estate",
    type: "website",
    // Overriding openGraph drops the site-wide preview image, so name it here.
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Marss Real Estate" }],
  },
};

const MAILTO = "mailto:support@marssrealestate.com?subject=Deal%20for%20review";

const sampleFacts = [
  { label: "Advertised cap rate", value: "9.5%" },
  { label: "Occupancy", value: "0%", flag: true },
  { label: "Expenses listed", value: "$218,885" },
  { label: "Expenses itemized as verified", value: "$83,182", flag: true },
];

const included = [
  {
    title: "Document review",
    body: "Your documents read closely, with any marketing claims kept separate from what the numbers support.",
  },
  {
    title: "Red flags",
    body: "Numbers that conflict or are missing, and income that is only projected.",
  },
  {
    title: "Return checks",
    body: "Cap rate, debt coverage (DSCR) and cash-on-cash, wherever your documents contain the inputs.",
  },
  {
    title: "Go / No-Go recommendation",
    body: "A plain answer on whether the deal merits more of your time, and the reasons behind it.",
  },
  {
    title: "Written summary report",
    body: "Everything above in one document you can keep.",
  },
];

const steps = [
  { title: "Send your documents.", body: "Email them to support@marssrealestate.com." },
  {
    title: "We check the package.",
    body: "If a required document is missing, we ask you for it before we start.",
  },
  {
    title: "Get your report.",
    body: "Delivered within one business day of receiving the complete package. Deals that arrive after 3 PM Central, or on a weekend or holiday, are checked the next business day in the morning, and the one business day starts then.",
  },
];

const documents = [
  {
    title: "Required:",
    body: "the offering memorandum or CIM. If you own the property, you can send 12 months of financials and a rent roll instead.",
  },
  { title: "Required:", body: "a T-12 or profit and loss statement" },
  { title: "Required if there are tenants:", body: "the rent roll" },
  { title: "If known:", body: "existing debt or seller financing terms" },
  { title: "Anything else you have:", body: "any other available information on the deal" },
];

const goodFit = [
  "An owner thinking about selling a property, or a business with its real estate",
  "An investor weighing a deal of $1M to $10M or more",
  "A syndicator underwriting a first or second deal",
  "Buying a business together with its real estate",
  "An out-of-state buyer entering a Texas market",
];

const questions = [
  {
    q: "Who does the review?",
    a: "We do. Marss Real Estate handles every review directly.",
  },
  {
    q: "Could you go after my deal?",
    a: "We may be interested in it, for ourselves or with a partner, so read our review with that in mind. If you are already pursuing a deal and don't want anyone else looking at it, don't send it.",
  },
  {
    q: "Is my information kept private?",
    a: "We use your documents to review the deal and decide whether it is a fit for us. We ask you before we share them with anyone else. If they are under an NDA, check that it lets you send them to us.",
  },
  {
    q: "Is there any charge?",
    a: "No. The review is free when you send the required documents.",
  },
  {
    q: 'Does a "Go" mean I should buy?',
    a: "No. It means the deal merits full due diligence, based on the documents you sent. The decision to buy is yours.",
  },
  {
    q: "What if my documents are thin?",
    a: "We tell you which required documents are missing. The review starts once we have them.",
  },
];

const wrap = "max-w-6xl mx-auto px-4 sm:px-6 lg:px-8";
const linkClass = "text-yellow-400 underline underline-offset-2 hover:text-yellow-300";

export default function DealScreeningReviewPage() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-gray-100">
      <Navbar />

      <section id="main-content" className="pt-32 pb-20">
        <div className={`${wrap} grid lg:grid-cols-2 gap-14 items-center`}>
          <div className="space-y-6">
            <h1 className="text-4xl lg:text-5xl font-bold text-white leading-tight">
              Send us your deal. Get a free written review.
            </h1>
            <p className="text-lg text-gray-300 leading-relaxed">
              Send the offering memorandum or CIM with the financials behind it. If you own the
              property, 12 months of financials and a rent roll are enough. We review the deal and
              send you a written summary with a Go / No-Go recommendation and the reasons for it.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href={MAILTO}
                className="bg-yellow-500 hover:bg-yellow-400 text-black font-bold px-7 py-3.5 rounded-md transition-colors"
              >
                Send your deal
              </a>
              <a
                href="https://calendly.com/marss-realestate"
                target="_blank"
                rel="noopener noreferrer"
                className="border border-gray-500 hover:border-yellow-400 text-white px-7 py-3.5 rounded-md transition-colors"
              >
                Ask a question first
              </a>
            </div>
            <p className="text-gray-400">
              Free when you send the proper documents. We do these reviews because we are looking for
              deals.{" "}
              <a href="#why-free" className={linkClass}>
                How that works
              </a>
            </p>
            <p className="text-gray-400">
              Deals that arrive after 3 PM Central, or on a weekend or holiday, are checked the next
              business day in the morning.
            </p>
          </div>

          <div className="bg-[#fafafa] text-gray-900 rounded-md p-6 sm:p-8 space-y-5">
            <div>
              <h2 className="text-2xl font-bold">A 9.5% cap rate on an empty building</h2>
              <p className="text-sm text-gray-600 mt-1">
                321-unit self-storage facility, asking $2,999,999
              </p>
            </div>
            <dl className="border-b border-gray-300">
              {sampleFacts.map((f) => (
                <div
                  key={f.label}
                  className="flex justify-between gap-4 border-t border-gray-300 py-3"
                >
                  <dt>{f.label}</dt>
                  <dd className={`font-bold ${f.flag ? "text-red-700" : ""}`}>{f.value}</dd>
                </div>
              ))}
            </dl>
            <p>
              <strong>What it means:</strong> the cap rate comes from projected income of $285,015.
              The building was delivered vacant, so there is no track record behind it.
            </p>
            <p className="text-sm text-gray-600">
              From our published{" "}
              <Link href="/resources/deal-breakdowns" className="underline text-yellow-900">
                deal breakdowns
              </Link>
              . Figures are from the listing.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#151515] py-20">
        <div className={wrap}>
          <h2 className="text-3xl font-bold text-white mb-9">What you get</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-8">
            {included.map((item) => (
              <div key={item.title}>
                <h3 className="text-xl font-bold text-white mb-1.5">{item.title}</h3>
                <p className="text-gray-300 leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
          <p className="text-gray-300 leading-relaxed max-w-3xl mt-9">
            We never fill a gap with a guess. If a number isn&apos;t in your documents, the report
            says so and tells you what is needed to fill it.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className={`${wrap} grid md:grid-cols-2 gap-14`}>
          <div>
            <h2 className="text-3xl font-bold text-white mb-6">How it works</h2>
            <ol className="list-decimal pl-6 space-y-4 text-gray-300 leading-relaxed">
              {steps.map((s) => (
                <li key={s.title} className="pl-2">
                  <strong className="text-white">{s.title}</strong> {s.body}
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h2 className="text-3xl font-bold text-white mb-6">Proper documents</h2>
            <ul className="list-disc pl-6 space-y-3 text-gray-300 leading-relaxed">
              {documents.map((d) => (
                <li key={d.body}>
                  <strong className="text-white">{d.title}</strong> {d.body}
                </li>
              ))}
            </ul>
            <p className="text-gray-400 mt-5">
              The review is free once we have the required documents.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#151515] py-20">
        <div className={`${wrap} grid md:grid-cols-2 gap-14`}>
          <div>
            <h2 className="text-3xl font-bold text-white mb-5">A good fit if you are</h2>
            <ul className="list-disc pl-6 space-y-2.5 text-gray-300 leading-relaxed">
              {goodFit.map((g) => (
                <li key={g}>{g}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-3xl font-bold text-white mb-5">Not included</h2>
            <ul className="list-disc pl-6 space-y-2.5 text-gray-300 leading-relaxed">
              <li>
                Full T-12 and rent roll analysis, stress tests or an investment committee memo. Those
                are part of our{" "}
                <Link href="/#advisory" className={linkClass}>
                  Underwriting Deep Dive
                </Link>
                .
              </li>
              <li>An appraisal or opinion of market value</li>
              <li>Brokerage, or negotiating for you</li>
              <li>Investment, legal or tax advice</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="why-free" className="bg-yellow-500 text-black py-16 scroll-mt-16">
        <div
          className={`${wrap} flex flex-col md:flex-row md:items-center md:justify-between gap-8`}
        >
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold mb-3">Why it&apos;s free</h2>
            <p className="text-lg leading-relaxed">
              We&apos;re a real estate acquisition group that works with private
              investors. We look for commercial property and for businesses that own
              their real estate, and reviewing your deal lets us see it. If your deal
              looks like a fit, we may contact you about it. You are under no
              obligation to deal with us.
            </p>
          </div>
          <a
            href={MAILTO}
            className="self-start md:self-auto shrink-0 bg-black hover:bg-gray-800 text-white font-bold px-7 py-4 rounded-md transition-colors"
          >
            Send your deal
          </a>
        </div>
      </section>

      <section className="py-20">
        <div className={wrap}>
          <h2 className="text-3xl font-bold text-white mb-9">Common questions</h2>
          <div className="grid md:grid-cols-2 gap-x-14 gap-y-8">
            {questions.map((item) => (
              <div key={item.q}>
                <h3 className="text-lg font-bold text-white mb-1.5">{item.q}</h3>
                <p className="text-gray-300 leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
          <p className="text-sm text-gray-400 leading-relaxed mt-14 border-t border-[#262626] pt-8">
            This service provides general information and analysis based only on the documents you
            supply. It is not financial, investment, legal, accounting or tax advice, and it is not an
            appraisal. Marss Real Estate is a real estate acquisition company. It is not a licensed
            real estate brokerage, investment adviser, or law or accounting firm. No result, return or
            outcome is promised or guaranteed. Consult your own attorney, CPA and financial advisor
            before making a decision.
          </p>
        </div>
      </section>

      <Footer />
    </main>
  );
}
