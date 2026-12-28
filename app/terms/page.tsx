import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, LegalSection, legalLinkClass } from "@/legal-page";

export const metadata: Metadata = {
  title: "Terms of Use | Marss Real Estate",
  description: "The terms that apply when you use the Marss Real Estate website.",
  alternates: { canonical: "/terms" },
};

function StoreLink({ page, children }: { page: string; children: React.ReactNode }) {
  return (
    <a
      href={`https://payhip.com/MarssRealEstate/${page}`}
      target="_blank"
      rel="noopener noreferrer"
      className={legalLinkClass}
    >
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Use">
      <p>
        By using www.marssrealestate.com (the &quot;Site&quot;), operated by Marss LLC, doing
        business as Marss Real Estate (&quot;Marss,&quot; &quot;we,&quot; &quot;us&quot;), you agree
        to these terms. If you do not agree, do not use the Site.
      </p>

      <LegalSection title="What Marss is, and is not">
        <p>
          Marss is a real estate acquisition and advisory firm. Marss is not a licensed real estate
          brokerage, and nothing on the Site creates a brokerage, agency, fiduciary, attorney-client,
          or other professional-client relationship. Acquisitions may be completed through affiliated
          entities, including ARMSS LLC, investment partners, or joint ventures.
        </p>
      </LegalSection>

      <LegalSection title="No offer, no guarantee">
        <p>
          Content on the Site, including acquisition criteria, deal structures, example deal
          breakdowns, guides, and tools, is general information only. It is not an offer to buy any
          property or business, a commitment to lend or invest, or a guarantee of price, terms,
          returns, tax treatment, or closing. Deal breakdowns are illustrative, use figures from the
          listing at the time, and are not our listings or offers. Any transaction requires a signed
          written agreement after diligence.
        </p>
      </LegalSection>

      <LegalSection title="Submissions">
        <p>
          If you submit a deal or other information through the Site, you confirm you are authorized
          to share it and that it is accurate to the best of your knowledge. We may review, decline,
          or not respond to any submission at our discretion. A preliminary review, screening, or
          letter of intent is non-binding unless a signed agreement says otherwise.
        </p>
        <p>
          The free{" "}
          <Link href="/deal-screening-review" className={legalLinkClass}>
            Deal Screening Review
          </Link>{" "}
          is provided as described on its page, once we have the required documents.
        </p>
      </LegalSection>

      <LegalSection title="Advisory services">
        <p>
          Descriptions of advisory or consulting services on the Site do not create an engagement.
          Paid advisory work is provided only under a separate written agreement describing scope and
          fees.
        </p>
      </LegalSection>

      <LegalSection title="Store purchases">
        <p>
          Our workbooks and playbook are sold through our store on Payhip. The store&apos;s{" "}
          <StoreLink page="license-and-terms">license and terms</StoreLink> and{" "}
          <StoreLink page="refund-policy">refund policy</StoreLink> apply to what you buy there. If
          they differ from these terms, the store&apos;s terms apply to that product.
        </p>
      </LegalSection>

      <LegalSection title="Acceptable use">
        <p>
          You agree not to misuse the Site: no unlawful activity, no attempting to gain unauthorized
          access, no interfering with the Site&apos;s operation, and no submitting false, misleading,
          or infringing material.
        </p>
      </LegalSection>

      <LegalSection title="Intellectual property">
        <p>
          The Site&apos;s content, branding, and materials belong to Marss or its licensors. You may
          view and download the free materials we offer for download on the Site (such as checklists)
          for your own business use; you may not republish or sell them without written permission.
          Products you buy from our store are covered by the store&apos;s license instead.
        </p>
      </LegalSection>

      <LegalSection title="Third-party links">
        <p>
          The Site links to third-party websites we do not control. We are not responsible for their
          content, terms, or privacy practices. Some links are affiliate links, which means we may
          earn a commission if you sign up. We mark them where they appear.
        </p>
      </LegalSection>

      <LegalSection title="Disclaimers and liability">
        <p>
          The Site is provided &quot;as is&quot; without warranties of any kind. To the fullest extent
          permitted by law, Marss is not liable for indirect, incidental, or consequential damages
          arising from your use of the Site or reliance on its content.
        </p>
      </LegalSection>

      <LegalSection title="Governing law">
        <p>
          These terms are governed by Texas law. Any dispute relating to the Site will be resolved in
          the state or federal courts located in Texas.
        </p>
      </LegalSection>

      <LegalSection title="Changes and contact">
        <p>
          We may update these terms; the effective date above shows the latest version. Questions:{" "}
          <a href="mailto:support@marssrealestate.com" className={legalLinkClass}>
            support@marssrealestate.com
          </a>{" "}
          ·{" "}
          <a href="tel:9726946407" className={legalLinkClass}>
            972.694.6407
          </a>{" "}
          · Marss Real Estate, Frisco, TX.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
