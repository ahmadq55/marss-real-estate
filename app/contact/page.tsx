import type { Metadata } from "next";
import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { Navbar } from "@/navbar";
import { Footer } from "@/footer";
import { ContactForm } from "@/contact-form";

export const metadata: Metadata = {
  title: "Contact | Marss Real Estate",
  description: "Send Marss Real Estate a general question by form, email or phone.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#0a0a0a]">
      <Navbar />
      <div id="main-content" className="max-w-2xl mx-auto px-4 sm:px-6 pt-32 pb-20">
        <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4">Contact Us</h1>
        <p className="text-gray-400 text-lg leading-relaxed mb-6">
          Have a general question? Send us a message. If you have a property or business to sell,{" "}
          <Link href="/#contact" className="text-yellow-400 underline underline-offset-2 hover:text-yellow-300">
            submit a deal
          </Link>{" "}
          instead.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-8 mb-10">
          <a href="mailto:support@marssrealestate.com" className="flex items-center gap-2 text-gray-300 hover:text-yellow-400 text-sm transition-colors">
            <Mail className="h-4 w-4 text-yellow-400" /> support@marssrealestate.com
          </a>
          <a href="tel:9726946407" className="flex items-center gap-2 text-gray-300 hover:text-yellow-400 text-sm transition-colors">
            <Phone className="h-4 w-4 text-yellow-400" /> 972.694.6407
          </a>
        </div>
        <ContactForm />
      </div>
      <Footer />
    </main>
  );
}
