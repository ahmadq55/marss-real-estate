import Link from "next/link";
import { ACADEMY_URL } from "@/academy-promo";

export function WorkbookPromo() {
  return (
    <section aria-labelledby="workbook-heading" className="py-20 bg-[#0d0d0d] border-y border-[#1a1a1a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
        <div className="max-w-2xl">
          <div className="text-yellow-500 text-xs font-bold tracking-[0.3em] uppercase mb-4">For Investors</div>
          <h2 id="workbook-heading" className="text-3xl lg:text-4xl font-bold text-white mb-4">
            Underwrite a property deal yourself
          </h2>
          <p className="text-gray-400 leading-relaxed">
            Our Excel workbook gives you a first look at a property deal. Enter the price, income, expenses
            and financing to see NOI, cash flow, debt coverage, a stress test and a refinance check.
          </p>
          <p className="text-gray-300 text-sm mt-4">
            $50 for the workbook, or $100 with the playbook for your AI assistant.
          </p>
          <p className="text-gray-400 text-sm mt-4 leading-relaxed">
            The workbook can also test an Equity Carry deal. To learn the method, see{" "}
            <a
              href={ACADEMY_URL}
              target="_blank"
              rel="noopener noreferrer sponsored"
              className="text-yellow-400 underline hover:text-yellow-300"
            >
              Equity Carry Academy<span className="sr-only"> (opens in a new tab)</span>
            </a>{" "}
            (affiliate link: we may earn a commission if you join).
          </p>
        </div>
        <Link
          href="/resources#underwriting-tools"
          className="shrink-0 self-start lg:self-auto inline-block text-center bg-yellow-500 hover:bg-yellow-400 text-black font-bold px-8 py-4 rounded-lg transition-colors"
        >
          See what&apos;s included
        </Link>
      </div>
    </section>
  );
}
