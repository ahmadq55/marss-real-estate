import type { Metadata } from "next";
import { LegalPage, LegalSection, legalLinkClass } from "@/legal-page";

export const metadata: Metadata = {
  title: "Privacy Policy | Marss Real Estate",
  description: "What information Marss Real Estate collects through this website and how we use it.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy">
      <p>
        Marss LLC, doing business as Marss Real Estate (&quot;Marss,&quot; &quot;we,&quot;
        &quot;us&quot;), based in Frisco, Texas, operates www.marssrealestate.com (the
        &quot;Site&quot;). This policy explains what information we collect through the Site and how
        we use it.
      </p>

      <LegalSection title="Information we collect">
        <ul className="list-disc pl-6 space-y-3">
          <li>
            <strong className="text-white">Information you submit:</strong> When you use a form on
            the Site, such as submitting a deal, requesting a consultation, or downloading a
            checklist, we may collect your name, email address, phone number, company, role, and
            details about a property, business, or transaction you choose to share.
          </li>
          <li>
            <strong className="text-white">Communications:</strong> If you email or call us, we keep
            a record of that communication, including any deal documents you send us for review.
          </li>
          <li>
            <strong className="text-white">Bookings:</strong> If you book a call with us, the
            booking is made through Calendly, and we receive the details you enter there.
          </li>
          <li>
            <strong className="text-white">Store purchases:</strong> Our digital products are sold
            through Payhip. You enter your payment details at Payhip&apos;s checkout, not on this
            Site. We receive your order details, such as your email address and what you bought. We
            do not receive your full card number.
          </li>
          <li>
            <strong className="text-white">Technical information:</strong> Like most websites, our
            hosting and analytics providers may automatically collect basic technical data such as IP
            address, approximate location, browser type, device type, pages visited, and referring
            page. The Site is hosted by Vercel and uses Vercel Web Analytics to count visits. Vercel
            Web Analytics does not use third-party cookies.
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="How we use it">
        <p>
          We use the information you submit to review and respond to your inquiry, evaluate a
          potential transaction or advisory engagement, support products you bought, and communicate
          with you about it. If you request the checklist, we email you the download link and add you
          to our email list. We use technical information to operate, secure, and improve the Site.
        </p>
      </LegalSection>

      <LegalSection title="Confidentiality of deal submissions">
        <p>
          We treat deal and business information submitted through the Site as confidential. We use it
          to review the deal, decide whether it is a fit for us, and discuss the opportunity with
          you. We ask you before we share it with anyone outside Marss LLC and its subsidiary ARMSS
          LLC, including outside advisors, lenders, and investment partners. The service providers
          described under &quot;Sharing&quot; are the exception, because they carry and store our
          email and forms.
        </p>
        <p>
          Submitting information does not create a brokerage, agency, fiduciary, or other client
          relationship, and does not obligate either party to proceed with a transaction. Do not
          submit information you are not authorized to share.
        </p>
      </LegalSection>

      <LegalSection title="Sharing">
        <p>
          We do not sell your personal information. We share it only: (a) with service providers who
          help us operate the Site and our business, such as Vercel (hosting and analytics), Resend
          (delivering form messages), and MailerLite (our email list); (b) with your permission, as
          described above, for evaluating a transaction you submitted; (c) if required by law or
          legal process; or (d) in connection with a sale or reorganization of our business.
        </p>
      </LegalSection>

      <LegalSection title="Your choices">
        <p>
          You may ask us to correct or delete the personal information you submitted, or to stop
          contacting you, by emailing{" "}
          <a href="mailto:support@marssrealestate.com" className={legalLinkClass}>
            support@marssrealestate.com
          </a>
          . We will honor requests subject to any legal or record-keeping obligations. If we send
          marketing email, you can unsubscribe using the link in the message.
        </p>
      </LegalSection>

      <LegalSection title="Security and retention">
        <p>
          We use reasonable administrative and technical measures to protect information submitted
          through the Site, but no internet transmission is completely secure. We keep submissions
          for as long as needed to evaluate opportunities and meet legal and business record-keeping
          needs.
        </p>
      </LegalSection>

      <LegalSection title="Children">
        <p>
          The Site is intended for business users and is not directed to children under 13. We do not
          knowingly collect their information.
        </p>
      </LegalSection>

      <LegalSection title="Changes">
        <p>
          We may update this policy. The effective date above shows the latest version; continued use
          of the Site after an update means you accept the revised policy.
        </p>
      </LegalSection>

      <LegalSection title="Contact">
        <p>
          Marss Real Estate, Frisco, TX
          <br />
          Email:{" "}
          <a href="mailto:support@marssrealestate.com" className={legalLinkClass}>
            support@marssrealestate.com
          </a>
          <br />
          Phone:{" "}
          <a href="tel:9726946407" className={legalLinkClass}>
            972.694.6407
          </a>
        </p>
      </LegalSection>
    </LegalPage>
  );
}
