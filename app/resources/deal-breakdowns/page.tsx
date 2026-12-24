import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Deal Breakdowns | Marss Real Estate",
  description:
    "Real listings, broken down using only the numbers the listing shows. What adds up, what does not, and what we ask for before putting a number on a deal.",
};

const listingFacts = [
  { label: "Asking price", value: "$2,400,000" },
  { label: "Price per unit (as listed)", value: "$64,865" },
  { label: "Units in the headline", value: "37" },
  { label: "Units in the unit-mix table", value: "38" },
  { label: "Year built / renovated", value: "1955 / 2025" },
  { label: "Class", value: "C" },
];

const unitMix = [
  { type: "Studio", count: 24, rent: "$900" },
  { type: "1 bedroom", count: 11, rent: "$1,100" },
  { type: "2 bedroom", count: 2, rent: "$1,400" },
  { type: "3 bedroom", count: 1, rent: "$1,600" },
];

const rentCompare = [
  { label: "Unit-mix rents, per month", value: "$38,100" },
  { label: "Unit-mix rents, per year", value: "$457,200" },
  { label: "2025 actual gross rental income (seller's figure)", value: "$255,600" },
  { label: "Gap", value: "$201,600" },
  { label: "Actual as a share of unit-mix rents", value: "55.9%" },
];

type Fact = { label: string; value: string };
type Point = { title: string; body: string };
type Breakdown = {
  number: number;
  title: string;
  intro: string;
  facts: Fact[];
  points: Point[];
  ask: string;
  reelUrl?: string;
};

const newBreakdowns: Breakdown[] = [
  {
    number: 5,
    title: "97 sites or 99? And income above 100% full",
    intro:
      "A mobile home and RV park listed at $5,900,000 with a seller carry. The headline numbers look clean until you add them up.",
    facts: [
      { label: "Asking price", value: "$5,900,000" },
      { label: "Sites in the headline", value: "97" },
      { label: "Sites in the breakdown", value: "57 MH + 42 RV = 99" },
      { label: "Advertised cap rate", value: "7.4%" },
      { label: "Occupancy (as listed)", value: "92%" },
      { label: "Listed gross income", value: "$665,087" },
    ],
    points: [
      {
        title: "1. The site count",
        body: "The headline says 97 sites. The breakdown lists 57 mobile home sites and 42 RV sites, which is 99.",
      },
      {
        title: "2. The income",
        body: "Gross income is listed at $665,087. Every site full at the top average rents comes to $655,236 (our calculation). At 92% occupancy, the listed income is higher than a full park would bring in.",
      },
      {
        title: "3. The seller carry",
        body: "The listing shows a $1 million seller carry for 3 years. The broker told us in writing the seller will carry $1 million for 1 year, or $500,000 for 18 months. The first loan behind the carry, its amount, rate and term, is not stated.",
      },
    ],
    ask: "The rent roll by site type, the trailing 12-month operating statement, the first loan's balance, rate and maturity, and the seller carry terms in writing.",
    reelUrl: "https://www.instagram.com/reel/DhT-XDqptCX/",
  },
  {
    number: 4,
    title: "$500,000 more for using the seller's money",
    intro:
      "An express car wash sold with its real estate. It has two asking prices, and no revenue or cash flow in the listing.",
    facts: [
      { label: "Cash price", value: "$3,500,000" },
      { label: "Seller-financed price", value: "$4,000,000" },
      { label: "Seller terms", value: "45% down at 6%" },
      { label: "Opened", value: "June 2025" },
      { label: "Revenue", value: "Not listed" },
      { label: "Cash flow", value: "Not listed" },
    ],
    points: [
      {
        title: "1. The premium",
        body: "Seller financing adds $500,000 to the price, 14.3% over the cash price (our calculation).",
      },
      {
        title: "2. The note",
        body: "With 45% down on $4,000,000, the seller note is about $2.2 million. At 6%, that is about $132,000 a year in interest (our calculation), with no income figures in the listing to show the wash can carry it.",
      },
      {
        title: "3. The pitch",
        body: "The price is presented as 56% of a seller-reported $6.3 million build cost. What it cost to build is not what the business is worth. Value comes from what it earns.",
      },
    ],
    ask: "Monthly revenue and operating expenses since opening, active memberships and wash volume, the outstanding debt and whether it can be assumed, a separate value for the real estate, and why the seller is exiting so soon after opening.",
    reelUrl: "https://www.instagram.com/reel/DhO08_hBBM0/",
  },
  {
    number: 3,
    title: "19 rooms, $45 a night, $597,528 in income",
    intro:
      "A motel listed at $4,500,000 together with retail and apartment space. The room rate and the income figure do not line up on their own.",
    facts: [
      { label: "Asking price", value: "$4,500,000" },
      { label: "Rooms in the headline", value: "19" },
      { label: "Motel units in the description", value: "20" },
      { label: "Listed nightly rate", value: "$45" },
      { label: "Scheduled income", value: "$597,528" },
      { label: "Cap rate (pro forma)", value: "9.26%" },
    ],
    points: [
      {
        title: "1. The room count",
        body: "The headline says 19 rooms. The description calls it a 20-unit motel.",
      },
      {
        title: "2. The rate math",
        body: "At the listed $45 a night, 19 rooms full every night of the year make $312,075 (our calculation). The listing shows $597,528 in scheduled income, so at least $285,453 of it (our calculation) has to come from the retail and apartment space or from higher room rates. The listing does not break it out.",
      },
      {
        title: "3. The terms",
        body: "The seller offers a wrap-around mortgage with $400,000 down. The seller's underlying loan is not disclosed, and on a wrap it matters: if the seller stops paying it, the buyer's position is at risk.",
      },
    ],
    ask: "Income split by motel, retail and apartments, actual occupancy and average daily rate, the trailing 12-month operating statement, and the underlying loan's balance, rate, maturity and due-on-sale terms.",
    reelUrl: "https://www.instagram.com/reel/DhJcfjOA_qi/",
  },
];

function BreakdownSection({ b }: { b: Breakdown }) {
  return (
    <section className="border border-[#1f1f1f] bg-[#0d0d0d] rounded-2xl p-7 mb-10">
      <div className="text-yellow-500 text-xs font-bold tracking-widest uppercase mb-2">Breakdown #{b.number}</div>
      <h2 className="text-2xl font-bold text-white mb-3">{b.title}</h2>
      <p className="text-gray-400 text-sm leading-relaxed mb-6">{b.intro}</p>

      <h3 className="text-white font-semibold mb-3">What the listing shows</h3>
      <div className="grid sm:grid-cols-2 gap-x-6 gap-y-2 mb-6">
        {b.facts.map((f) => (
          <div key={f.label} className="flex justify-between gap-4 border-b border-[#1a1a1a] py-1.5 text-sm">
            <span className="text-gray-400">{f.label}</span>
            <span className="text-white font-medium">{f.value}</span>
          </div>
        ))}
      </div>

      {b.points.map((pt) => (
        <div key={pt.title}>
          <h3 className="text-white font-semibold mb-2">{pt.title}</h3>
          <p className="text-gray-400 text-sm leading-relaxed mb-6">{pt.body}</p>
        </div>
      ))}

      <h3 className="text-white font-semibold mb-2">What we would ask for</h3>
      <p className="text-gray-400 text-sm leading-relaxed mb-6">{b.ask}</p>

      {b.reelUrl && (
        <div className="flex flex-col sm:flex-row gap-3">
          <a
            href={b.reelUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-yellow-400 hover:bg-yellow-300 text-black font-bold px-6 py-3 rounded-lg text-sm transition-colors text-center"
          >
            Watch the breakdown on Instagram<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      )}
    </section>
  );
}

export default function DealBreakdownsPage() {
  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 py-16">
      <div className="mb-10">
        <div className="flex items-center gap-3 mb-6">
          <span className="text-xs font-semibold text-yellow-500 bg-yellow-500/10 border border-yellow-500/20 px-2.5 py-0.5 rounded-full">Deal Breakdowns</span>
          <span className="text-gray-400 text-xs">Updated as new breakdowns post</span>
        </div>
        <h1 className="text-4xl font-bold text-white mb-4 leading-tight">Deal Breakdowns</h1>
        <p className="text-gray-400 text-lg leading-relaxed">
          Real listings, taken apart using only the numbers the listing shows. Each one starts as a short video on{" "}
          <a href="https://www.instagram.com/marssrealestate/" target="_blank" rel="noopener noreferrer" className="text-yellow-400 hover:text-yellow-300 underline underline-offset-2">
            Instagram<span className="sr-only"> (opens in a new tab)</span>
          </a>
          . This page keeps the full write-up. Property names, addresses and agent details are left out on purpose.
        </p>
      </div>

      {newBreakdowns.map((b) => (
        <BreakdownSection key={b.number} b={b} />
      ))}

        <section className="border border-[#1f1f1f] bg-[#0d0d0d] rounded-2xl p-7 mb-10">
          <div className="text-yellow-500 text-xs font-bold tracking-widest uppercase mb-2">Breakdown #2</div>
          <h2 className="text-2xl font-bold text-white mb-3">A 9.5% cap on an empty building</h2>
          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            A 321-unit self-storage facility listed at $2,999,999 with seller financing. The cap rate in the headline belongs to income the property does not have yet.
          </p>

          <h3 className="text-white font-semibold mb-3">What the listing shows</h3>
          <div className="grid sm:grid-cols-2 gap-x-6 gap-y-2 mb-6">
            <div className="flex justify-between gap-4 border-b border-[#1a1a1a] py-1.5 text-sm">
              <span className="text-gray-400">Asking price</span>
              <span className="text-white font-medium">$2,999,999</span>
            </div>
            <div className="flex justify-between gap-4 border-b border-[#1a1a1a] py-1.5 text-sm">
              <span className="text-gray-400">Units</span>
              <span className="text-white font-medium">321</span>
            </div>
            <div className="flex justify-between gap-4 border-b border-[#1a1a1a] py-1.5 text-sm">
              <span className="text-gray-400">Occupancy</span>
              <span className="text-white font-medium">0% (delivered vacant)</span>
            </div>
            <div className="flex justify-between gap-4 border-b border-[#1a1a1a] py-1.5 text-sm">
              <span className="text-gray-400">Advertised cap rate</span>
              <span className="text-white font-medium">9.5%</span>
            </div>
            <div className="flex justify-between gap-4 border-b border-[#1a1a1a] py-1.5 text-sm">
              <span className="text-gray-400">Pro forma NOI</span>
              <span className="text-white font-medium">$285,015</span>
            </div>
            <div className="flex justify-between gap-4 border-b border-[#1a1a1a] py-1.5 text-sm">
              <span className="text-gray-400">Expenses listed</span>
              <span className="text-white font-medium">$218,885</span>
            </div>
            <div className="flex justify-between gap-4 border-b border-[#1a1a1a] py-1.5 text-sm">
              <span className="text-gray-400">Expenses itemized as verified</span>
              <span className="text-white font-medium">$83,182</span>
            </div>
          </div>

          <h3 className="text-white font-semibold mb-2">1. Where the 9.5% comes from</h3>
          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            The 9.5% is the pro forma NOI of $285,015 divided by the $2,999,999 price. The facility was delivered 100% vacant, so that income is a projection, not a track record.
          </p>

          <h3 className="text-white font-semibold mb-2">2. The expenses</h3>
          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            Expenses are listed at $218,885. Only $83,182 of that is itemized as verified. The other $135,703 (our calculation) is not broken out.
          </p>

          <h3 className="text-white font-semibold mb-2">3. The seller financing</h3>
          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            The listing offers a land contract: around 10% down, 5.75% interest-only, over 3 to 4 years. On roughly $2.7 million financed, that is about $155,250 a year in interest (our calculation), owed from the first month while the building is still filling up.
          </p>

          <h3 className="text-white font-semibold mb-2">What we would ask for</h3>
          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            Lease-up history from comparable facilities nearby, the full expense build behind the $218,885, the land contract terms in writing, and what happens at the end of year 3 or 4 if the building is not stabilized by then.
          </p>

          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href="https://www.instagram.com/reel/Dg82u54NmuL/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-yellow-400 hover:bg-yellow-300 text-black font-bold px-6 py-3 rounded-lg text-sm transition-colors text-center"
            >
              Watch the breakdown on Instagram<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </section>

      <section className="border border-[#1f1f1f] bg-[#0d0d0d] rounded-2xl p-7 mb-10">
        <div className="text-yellow-500 text-xs font-bold tracking-widest uppercase mb-2">Breakdown #1</div>
        <h2 className="text-2xl font-bold text-white mb-3">37 units. Two rent numbers. $201,600 apart.</h2>
        <p className="text-gray-400 text-sm leading-relaxed mb-6">
          An apartment listing with an asking price of $2.4 million. On the surface it looks like a straightforward
          value-add deal. The listing&apos;s own numbers say otherwise.
        </p>

        <h3 className="text-white font-semibold mb-3">What the listing shows</h3>
        <div className="grid sm:grid-cols-2 gap-x-6 gap-y-2 mb-6">
          {listingFacts.map((f) => (
            <div key={f.label} className="flex justify-between gap-4 border-b border-[#1a1a1a] py-1.5 text-sm">
              <span className="text-gray-400">{f.label}</span>
              <span className="text-white font-medium">{f.value}</span>
            </div>
          ))}
        </div>

        <h3 className="text-white font-semibold mb-2">1. The unit count</h3>
        <p className="text-gray-400 text-sm leading-relaxed mb-3">
          The headline says 37 units. Add up the unit-mix table and you get 38.
        </p>
        <div className="overflow-x-auto mb-6">
          <table className="w-full min-w-[360px] text-sm">
            <thead>
              <tr className="border-b border-white/10">
                <th className="text-left text-gray-400 font-medium py-2">Unit type</th>
                <th className="text-right text-gray-400 font-medium py-2">Units</th>
                <th className="text-right text-gray-400 font-medium py-2">Rent (as listed)</th>
              </tr>
            </thead>
            <tbody>
              {unitMix.map((u) => (
                <tr key={u.type} className="border-b border-white/5">
                  <td className="py-2 text-white">{u.type}</td>
                  <td className="py-2 text-right text-white">{u.count}</td>
                  <td className="py-2 text-right text-white">{u.rent}</td>
                </tr>
              ))}
              <tr>
                <td className="py-2 text-yellow-400 font-semibold">Total</td>
                <td className="py-2 text-right text-yellow-400 font-semibold">38</td>
                <td className="py-2 text-right text-yellow-400 font-semibold">$38,100 / mo</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="text-white font-semibold mb-2">2. The rents</h3>
        <p className="text-gray-400 text-sm leading-relaxed mb-3">
          The unit-mix rents add up to $457,200 a year. The seller&apos;s own 2025 actuals, in the same listing, show
          $255,600.
        </p>
        <div className="space-y-2 mb-6">
          {rentCompare.map((r) => (
            <div key={r.label} className="flex justify-between gap-4 border-b border-[#1a1a1a] py-1.5 text-sm">
              <span className="text-gray-400">{r.label}</span>
              <span className="text-white font-medium">{r.value}</span>
            </div>
          ))}
        </div>

        <h3 className="text-white font-semibold mb-2">3. The expenses</h3>
        <p className="text-gray-400 text-sm leading-relaxed mb-6">
          The only expense shown is property tax, at $12,709. Operating expenses and net operating income are blank.
          Without expenses there is no NOI, and without NOI nobody can tell you the cap rate. The one ratio the listing
          supports is price divided by actual rent: about 9.39 times gross rents.
        </p>

        <h3 className="text-white font-semibold mb-2">What we did about it</h3>
        <p className="text-gray-400 text-sm leading-relaxed mb-6">
          We asked the listing office in writing for the trailing 12-month operating statement and the rent roll on
          November 10, 2026, and followed up by phone on November 17. As of December 15, 2026, neither has arrived. We
          don&apos;t put a number on a deal until we see them.
        </p>

        <div className="flex flex-col sm:flex-row gap-3">
          <a
            href="https://www.instagram.com/reel/Dfk6vfJPGf4/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-yellow-400 hover:bg-yellow-300 text-black font-bold px-6 py-3 rounded-lg text-sm transition-colors text-center"
          >
            Watch the breakdown on Instagram<span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a
            href="https://www.instagram.com/reel/Dg8rFk7T-Cl/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block border border-yellow-400/30 hover:border-yellow-400/60 text-yellow-400 font-semibold px-6 py-3 rounded-lg text-sm transition-colors text-center"
          >
            Watch the follow-up<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </section>

      <div className="border border-yellow-900/30 bg-gradient-to-br from-[#0d0900] to-[#0a0a0a] rounded-2xl p-8">
        <div className="text-yellow-500 text-xs font-bold tracking-widest uppercase mb-2">Have a Listing?</div>
        <h3 className="text-xl font-bold text-white mb-2">Send us a deal to look at</h3>
        <p className="text-gray-400 text-sm mb-5">
          Owners and brokers can submit a property or a business with its real estate. Qualified submissions are reviewed
          against our criteria.
        </p>
        <div className="flex flex-col sm:flex-row gap-3">
          <Link href="/#contact" className="inline-block bg-yellow-400 hover:bg-yellow-300 text-black font-bold px-6 py-3 rounded-lg text-sm transition-colors text-center">Submit a Deal</Link>
          <a href="tel:9726946407" className="inline-block border border-yellow-400/30 hover:border-yellow-400/60 text-yellow-400 font-semibold px-6 py-3 rounded-lg text-sm transition-colors text-center">Call 972.694.6407</a>
        </div>
      </div>

      <p className="text-gray-500 text-xs leading-relaxed mt-8">
        Educational only, not financial advice. Figures are taken from the listing as posted and have not been verified.
        Totals and percentages are calculated from those listed figures.
      </p>
    </article>
  );
}
