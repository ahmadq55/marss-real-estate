import dynamic from "next/dynamic";
import { Navbar } from "@/navbar";
import { Hero } from "@/hero";
import { About } from "@/about";
import { SellerPaths } from "@/seller-paths";
import { BusinessAcquisition } from "@/business-acquisition";

const Strategy = dynamic(() => import("@/strategy").then((m) => m.Strategy));
const BuyBox = dynamic(() => import("@/buy-box").then((m) => m.BuyBox));
const Process = dynamic(() => import("@/process").then((m) => m.Process));
const WorkbookPromo = dynamic(() => import("@/workbook-promo").then((m) => m.WorkbookPromo));
const Advisory = dynamic(() => import("@/advisory").then((m) => m.Advisory));
const BrokerPartner = dynamic(() => import("@/broker-partner").then((m) => m.BrokerPartner));
const JvPartners = dynamic(() => import("@/jv-partners").then((m) => m.JvPartners));
const Testimonials = dynamic(() => import("@/testimonials").then((m) => m.Testimonials));
const Faq = dynamic(() => import("@/faq").then((m) => m.Faq));
const Contact = dynamic(() => import("@/contact").then((m) => m.Contact));
const EmailOptin = dynamic(() => import("@/email-optin").then((m) => m.EmailOptin));
const Footer = dynamic(() => import("@/footer").then((m) => m.Footer));

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-clip bg-[#0a0a0a]">
      <Navbar />
      <div id="main-content" tabIndex={-1} />
      <Hero />
      <About />
      <SellerPaths />
      <BusinessAcquisition />
      <Strategy />
      <BuyBox />
      <Process />
      <WorkbookPromo />
      <Advisory />
      <BrokerPartner />
      <JvPartners />
      <Testimonials />
      <Faq />
      <Contact />
      <EmailOptin />
      <Footer />
    </main>
  );
}
