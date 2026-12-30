export const ACADEMY_URL =
  "https://www.skool.com/equity-carry-academy-3337/about?ref=ada35b20dfb04c6f8cae5ac77f88d79f";

/** Affiliate recommendation. The disclosure sits above the button so it is read first. */
export function AcademyPromo({ className = "mt-10" }: { className?: string }) {
  return (
    <section aria-labelledby="academy-heading" className={`not-prose ${className} border border-yellow-900/30 bg-[#0d0d0d] rounded-xl p-7`}>
      <div className="flex items-center gap-3 mb-3">
        <span className="text-xs font-semibold text-yellow-500 bg-yellow-500/10 border border-yellow-500/20 px-2.5 py-0.5 rounded-full">Affiliate Recommendation</span>
      </div>
      <h2 id="academy-heading" className="text-xl font-bold text-white mb-2">Want to learn the Equity Carry Method?</h2>
      <p className="text-gray-400 text-sm leading-relaxed mb-4">
        Equity Carry Academy is a paid monthly membership. It trains people to find business owners who
        may want to sell and connect them with buyers. Members get weekly live training, coaching, and
        lessons on underwriting and deal structure. The Academy page has the current price and details of
        its free Saturday workshop.
      </p>
      <p className="text-gray-300 text-sm mb-5">Affiliate link: I may earn a commission if you join.</p>
      <a
        href={ACADEMY_URL}
        target="_blank"
        rel="noopener noreferrer sponsored"
        className="inline-block bg-yellow-400 hover:bg-yellow-300 text-black font-bold px-6 py-3 rounded-lg text-sm transition-colors"
      >
        Visit Equity Carry Academy<span className="sr-only"> (opens in a new tab)</span>
      </a>
    </section>
  );
}
