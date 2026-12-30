import Link from "next/link";

const cardClass = "flex flex-col border border-[#1f1f1f] bg-[#0d0d0d] rounded-xl p-6";
const buttonClass =
  "inline-block text-center border border-yellow-400/30 hover:border-yellow-400/60 text-yellow-400 font-semibold px-5 py-3 rounded-lg text-sm transition-colors";

/** The three offers a reader can move on to from a guide or a deal breakdown. */
export function NextSteps() {
  return (
    <section aria-labelledby="next-steps-heading" className="not-prose my-10">
      <h2 id="next-steps-heading" className="text-2xl font-bold text-white mb-5">
        Check your own deal
      </h2>
      <div className="grid md:grid-cols-3 gap-4">
        <div className={cardClass}>
          <h3 className="text-base font-bold text-white mb-1">Underwriting workbook</h3>
          <p className="text-yellow-400 font-bold text-sm mb-3">$50, or $100 with the playbook</p>
          <p className="text-gray-400 text-sm leading-relaxed mb-5 flex-1">
            An Excel workbook for property deals. Enter the price, income, expenses and financing to see
            NOI, cash flow and debt coverage.
          </p>
          <Link href="/resources#underwriting-tools" className={buttonClass}>
            See the workbook
          </Link>
        </div>
        <div className={cardClass}>
          <h3 className="text-base font-bold text-white mb-1">Deal Screening Review</h3>
          <p className="text-yellow-400 font-bold text-sm mb-3">Free with the proper documents</p>
          <p className="text-gray-400 text-sm leading-relaxed mb-5 flex-1">
            Send us the deal documents. We send back a written summary with a Go / No-Go recommendation
            and the reasons for it.
          </p>
          <Link href="/deal-screening-review" className={buttonClass}>
            Get a free review
          </Link>
        </div>
        <div className={cardClass}>
          <h3 className="text-base font-bold text-white mb-1">Deal Screening Checklist</h3>
          <p className="text-yellow-400 font-bold text-sm mb-3">Free PDF</p>
          <p className="text-gray-400 text-sm leading-relaxed mb-5 flex-1">
            24 points to check before you spend more time on a property or a business with real estate.
          </p>
          <Link href="/#checklist" className={buttonClass}>
            Get the checklist
          </Link>
        </div>
      </div>
    </section>
  );
}
