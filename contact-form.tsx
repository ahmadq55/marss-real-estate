"use client";

import { useState } from "react";
import { Send, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { FormLegalNote } from "@/form-legal-note";

const fieldClass = "bg-[#151515] border-[#252525] text-white placeholder:text-gray-400 focus:border-yellow-500/50";

/** General questions only. Deals go through the form in contact.tsx. */
export function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/message", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const result = await res.json();
      if (res.ok && result.ok === true) {
        setStatus("sent");
        return;
      }
      setError(
        res.status === 400
          ? "Please check your name, email address and message, then try again."
          : "Your message could not be sent. Please call 972.694.6407 or email support@marssrealestate.com."
      );
    } catch {
      setError("Connection error. Please try again or call 972.694.6407.");
    }
    setStatus("idle");
  };

  if (status === "sent") {
    return (
      <div role="status" className="bg-[#0f0f0f] border border-yellow-900/40 rounded-2xl p-8 sm:p-12 text-center">
        <CheckCircle className="h-10 w-10 text-yellow-400 mx-auto mb-5" />
        <h2 className="text-white text-2xl font-bold mb-3">Message Sent</h2>
        <p className="text-gray-400 text-sm leading-relaxed">
          Thank you. We&apos;ll reply to the email address you gave us.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-[#0f0f0f] border border-[#1a1a1a] rounded-2xl p-6 sm:p-8 space-y-5">
      <div className="space-y-2">
        <Label htmlFor="message-name" className="text-gray-300 text-sm">Name *</Label>
        <Input id="message-name" required maxLength={120} autoComplete="name" value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })} className={fieldClass} />
      </div>
      <div className="space-y-2">
        <Label htmlFor="message-email" className="text-gray-300 text-sm">Email *</Label>
        <Input id="message-email" type="email" required maxLength={254} autoComplete="email" value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })} className={fieldClass} />
      </div>
      <div className="space-y-2">
        <Label htmlFor="message-body" className="text-gray-300 text-sm">Message *</Label>
        <Textarea id="message-body" required maxLength={4000} rows={6} value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })} className={`${fieldClass} resize-none`} />
      </div>
      {error && <p role="alert" className="text-red-400 text-sm">{error}</p>}
      <Button type="submit" disabled={status === "sending"}
        className="w-full bg-yellow-500 hover:bg-yellow-400 text-black font-bold py-6 text-base tracking-wide">
        {status === "sending" ? "Sending..." : <><span>Send Message</span><Send className="ml-2 h-4 w-4" /></>}
      </Button>
      <FormLegalNote>You also agree to be contacted by Marss Real Estate. We ask you before we share your information with anyone else.</FormLegalNote>
    </form>
  );
}
