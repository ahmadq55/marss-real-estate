"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Send, CheckCircle, MapPin, Mail, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { FormLegalNote } from "@/form-legal-note";
import { AdviceDisclaimer } from "@/disclaimer";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface FormData {
  name: string;
  email: string;
  phone: string;
  role: string;
  assetType: string;
  dealSize: string;
  location: string;
  revenueRange: string;
  timeline: string;
  source: string;
  message: string;
}

export function Contact() {
  const [form, setForm] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    role: "",
    assetType: "",
    dealSize: "",
    location: "",
    revenueRange: "",
    timeline: "",
    source: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (field: keyof FormData, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const result = await res.json();
      if (res.ok && result.ok === true) {
        setSubmitted(true);
      } else {
        setError("Your inquiry could not be sent. Please call 972-694-6407 or email support@marssrealestate.com.");
      }
    } catch {
      setError("Connection error. Please try again or call 972.694.6407.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-[#080808]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-block text-yellow-500 text-xs font-bold tracking-[0.3em] uppercase mb-4">Get In Touch</div>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            Submit a Deal or <span className="gold-gradient">Connect With Us</span>
          </h2>
          <p className="max-w-2xl mx-auto text-gray-400 text-lg leading-relaxed">
            Whether you have a qualified deal, want to explore a structure, or are looking to build a long-term
            partnership — we aim to respond promptly once sufficient information is available.
          </p>
          <p className="mt-4 text-gray-400 text-sm">
            Just have a question?{" "}
            <Link href="/contact" className="text-yellow-400 underline underline-offset-2 hover:text-yellow-300">
              Use the contact form
            </Link>
            .
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-10 items-start">
          {/* Left: Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 space-y-8"
          >
            <div>
              <Image
                src="https://galaxy-prod.tlcdn.com/gen/user_372EAGt89yD821sKcMySYfKrZna/e9ff5e89-f497-406d-a231-3ce92bbf61ab.jpg"
                alt="Marss Real Estate"
                width={64}
                height={64}
                className="h-16 w-16 object-contain rounded-lg mb-4"
              />
              <h3 className="text-white text-xl font-bold mb-1">Marss Real Estate</h3>
              <p className="text-yellow-500 text-sm font-medium mb-3">Texas-focused acquisitions. Select opportunities nationwide.</p>
              <p className="text-gray-400 text-sm leading-relaxed">
                Acquirers of income-producing and value-add real estate and real-estate-backed businesses.
                If you have a property or business that fits our criteria, let&apos;s talk.
              </p>
            </div>

            <div className="space-y-4">
              <a href="mailto:support@marssrealestate.com" className="flex items-center gap-3 group">
                <div className="p-2 rounded-lg bg-yellow-500/10 border border-yellow-500/20 group-hover:bg-yellow-500/15 transition-colors">
                  <Mail className="h-4 w-4 text-yellow-400" />
                </div>
                <span className="text-gray-300 text-sm group-hover:text-yellow-400 transition-colors">support@marssrealestate.com</span>
              </a>
              <a href="tel:9726946407" className="flex items-center gap-3 group">
                <div className="p-2 rounded-lg bg-yellow-500/10 border border-yellow-500/20 group-hover:bg-yellow-500/15 transition-colors">
                  <Phone className="h-4 w-4 text-yellow-400" />
                </div>
                <span className="text-gray-300 text-sm group-hover:text-yellow-400 transition-colors">972.694.6407</span>
              </a>
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-yellow-500/10 border border-yellow-500/20">
                  <MapPin className="h-4 w-4 text-yellow-400" />
                </div>
                <span className="text-gray-300 text-sm">Frisco, TX — Texas-Focused, Select Markets Nationwide</span>
              </div>
            </div>

            <div className="bg-[#0f0f0f] border border-yellow-900/30 rounded-xl p-5">
              <div className="text-yellow-400 text-xs font-bold tracking-widest uppercase mb-3">Review Process</div>
              <p className="text-gray-300 text-sm leading-relaxed">
                Every inquiry is acknowledged and qualified submissions are reviewed against our acquisition criteria. No offer or outcome is promised before adequate review.
              </p>
            </div>

            <div className="bg-[#0f0f0f] border border-[#1f1f1f] rounded-xl p-5">
              <div className="text-gray-400 text-xs font-bold tracking-widest uppercase mb-3">We Accept</div>
              <div className="space-y-1">
                {["Offering Memoranda (OM)","T-12 / P&L Financials","Rent Roll","3-Year Tax Returns","EBITDA Summary","Franchise Agreement","Equipment List","Appraisal or BOV"].map((d) => (
                  <div key={d} className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-yellow-500/60" />
                    <span className="text-gray-400 text-xs">{d}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3"
          >
            {submitted ? (
              <div className="bg-[#0f0f0f] border border-yellow-900/40 rounded-2xl p-12 text-center">
                <div className="h-16 w-16 rounded-full bg-yellow-500/10 border border-yellow-500/30 flex items-center justify-center mx-auto mb-5">
                  <CheckCircle className="h-8 w-8 text-yellow-400" />
                </div>
                <h3 className="text-white text-2xl font-bold mb-3">Inquiry Received</h3>
                <p className="text-gray-400 text-sm leading-relaxed max-w-sm mx-auto">
                  Thank you for reaching out. A member of the Marss Real Estate team will follow up after reviewing your inquiry.
                  Deals that arrive after 3 PM Central, or on a weekend or holiday, are checked the next business day in the morning.
                  For urgent matters, call <a href="tel:9726946407" className="text-yellow-400 hover:underline">972.694.6407</a>.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-[#0f0f0f] border border-[#1a1a1a] rounded-2xl p-8 space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <Label htmlFor="contact-1" className="text-gray-300 text-sm">Full Name *</Label>
                    <Input id="contact-1" required value={form.name} onChange={(e) => handleChange("name", e.target.value)} placeholder="John Smith"
                      className="bg-[#151515] border-[#252525] text-white placeholder:text-gray-400 focus:border-yellow-500/50" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="contact-2" className="text-gray-300 text-sm">Email *</Label>
                    <Input id="contact-2" required type="email" value={form.email} onChange={(e) => handleChange("email", e.target.value)} placeholder="john@example.com"
                      className="bg-[#151515] border-[#252525] text-white placeholder:text-gray-400 focus:border-yellow-500/50" />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <Label htmlFor="contact-3" className="text-gray-300 text-sm">Phone</Label>
                    <Input id="contact-3" value={form.phone} onChange={(e) => handleChange("phone", e.target.value)} placeholder="(972) 000-0000"
                      className="bg-[#151515] border-[#252525] text-white placeholder:text-gray-400 focus:border-yellow-500/50" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="contact-4" className="text-gray-300 text-sm">Your Role *</Label>
                    <Select onValueChange={(v) => handleChange("role", v)} required>
                      <SelectTrigger id="contact-4" className="bg-[#151515] border-[#252525] text-white focus:border-yellow-500/50">
                        <SelectValue placeholder="Select role" />
                      </SelectTrigger>
                      <SelectContent className="bg-[#1a1a1a] border-[#2a2a2a]">
                        <SelectItem value="listing-agent">Listing Agent</SelectItem>
                        <SelectItem value="buyer-agent">Buyer&apos;s Agent</SelectItem>
                        <SelectItem value="broker">Broker / Intermediary</SelectItem>
                        <SelectItem value="property-seller">Property Seller</SelectItem>
                        <SelectItem value="business-seller">Business Seller</SelectItem>
                        <SelectItem value="jv-investor">JV Investor / Capital Partner</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <Label htmlFor="contact-5" className="text-gray-300 text-sm">Asset / Business Type</Label>
                    <Select onValueChange={(v) => handleChange("assetType", v)}>
                      <SelectTrigger id="contact-5" className="bg-[#151515] border-[#252525] text-white focus:border-yellow-500/50">
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent className="bg-[#1a1a1a] border-[#2a2a2a]">
                        <SelectItem value="multifamily">Multifamily</SelectItem>
                        <SelectItem value="mixed-use">Mixed-Use</SelectItem>
                        <SelectItem value="commercial">Commercial / Retail</SelectItem>
                        <SelectItem value="gas-station">Gas Station / C-Store</SelectItem>
                        <SelectItem value="car-wash">Car Wash</SelectItem>
                        <SelectItem value="auto-dealer">Auto Dealership / Garage</SelectItem>
                        <SelectItem value="motel">Hotel / Motel / Extended Stay</SelectItem>
                        <SelectItem value="laundromat">Laundromat</SelectItem>
                        <SelectItem value="light-mfg">Light Manufacturing</SelectItem>
                        <SelectItem value="self-storage">Self-Storage</SelectItem>
                        <SelectItem value="mhp-rv">Mobile Home / RV Park</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="contact-6" className="text-gray-300 text-sm">Deal Size (Approx.)</Label>
                    <Select onValueChange={(v) => handleChange("dealSize", v)}>
                      <SelectTrigger id="contact-6" className="bg-[#151515] border-[#252525] text-white focus:border-yellow-500/50">
                        <SelectValue placeholder="Deal size" />
                      </SelectTrigger>
                      <SelectContent className="bg-[#1a1a1a] border-[#2a2a2a]">
                        <SelectItem value="500k-1m">$500K – $1M</SelectItem>
                        <SelectItem value="1m-3m">$1M – $3M</SelectItem>
                        <SelectItem value="3m-5m">$3M – $5M</SelectItem>
                        <SelectItem value="5m-10m">$5M – $10M</SelectItem>
                        <SelectItem value="10m+">$10M+</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <Label htmlFor="contact-7" className="text-gray-300 text-sm">Property / Business Location</Label>
                    <Input id="contact-7" value={form.location} onChange={(e) => handleChange("location", e.target.value)} placeholder="City, State"
                      className="bg-[#151515] border-[#252525] text-white placeholder:text-gray-400 focus:border-yellow-500/50" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="contact-8" className="text-gray-300 text-sm">Annual Revenue / EBITDA</Label>
                    <Select onValueChange={(v) => handleChange("revenueRange", v)}>
                      <SelectTrigger id="contact-8" className="bg-[#151515] border-[#252525] text-white focus:border-yellow-500/50">
                        <SelectValue placeholder="Select range" />
                      </SelectTrigger>
                      <SelectContent className="bg-[#1a1a1a] border-[#2a2a2a]">
                        <SelectItem value="under-250k">Under $250K</SelectItem>
                        <SelectItem value="250k-500k">$250K – $500K</SelectItem>
                        <SelectItem value="500k-1m">$500K – $1M</SelectItem>
                        <SelectItem value="1m-3m">$1M – $3M</SelectItem>
                        <SelectItem value="3m-plus">$3M+</SelectItem>
                        <SelectItem value="na">Not sure / N/A</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <Label htmlFor="contact-9" className="text-gray-300 text-sm">Desired Timeline</Label>
                    <Select onValueChange={(v) => handleChange("timeline", v)}>
                      <SelectTrigger id="contact-9" className="bg-[#151515] border-[#252525] text-white focus:border-yellow-500/50">
                        <SelectValue placeholder="Select timeline" />
                      </SelectTrigger>
                      <SelectContent className="bg-[#1a1a1a] border-[#2a2a2a]">
                        <SelectItem value="asap">As soon as possible</SelectItem>
                        <SelectItem value="30-days">Within 30 days</SelectItem>
                        <SelectItem value="60-90-days">60 – 90 days</SelectItem>
                        <SelectItem value="3-6-months">3 – 6 months</SelectItem>
                        <SelectItem value="exploring">Just exploring options</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="contact-11" className="text-gray-300 text-sm">How Did You Hear About Us?</Label>
                    <Select onValueChange={(v) => handleChange("source", v)}>
                      <SelectTrigger id="contact-11" className="bg-[#151515] border-[#252525] text-white focus:border-yellow-500/50">
                        <SelectValue placeholder="Select one" />
                      </SelectTrigger>
                      <SelectContent className="bg-[#1a1a1a] border-[#2a2a2a]">
                        <SelectItem value="instagram">Instagram</SelectItem>
                        <SelectItem value="facebook">Facebook</SelectItem>
                        <SelectItem value="google">Google / Search</SelectItem>
                        <SelectItem value="linkedin">LinkedIn</SelectItem>
                        <SelectItem value="referral">Referral</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="contact-10" className="text-gray-300 text-sm">Tell Us About the Deal *</Label>
                  <Textarea id="contact-10" required value={form.message} onChange={(e) => handleChange("message", e.target.value)}
                    placeholder="Asset address, current EBITDA / NOI, asking price, timeline, what you need from the buyer..."
                    rows={4} className="bg-[#151515] border-[#252525] text-white placeholder:text-gray-400 focus:border-yellow-500/50 resize-none" />
                </div>

                {error && <p className="text-red-400 text-sm">{error}</p>}

                <Button type="submit" disabled={loading}
                  className="w-full bg-yellow-500 hover:bg-yellow-400 text-black font-bold py-6 text-base tracking-wide">
                  {loading ? "Submitting..." : <><span>Submit a Deal</span><Send className="ml-2 h-4 w-4" /></>}
                </Button>
                <FormLegalNote>You also agree to be contacted by Marss Real Estate. We ask you before we share your information with anyone else.</FormLegalNote>
                <AdviceDisclaimer variant="inline" />
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
