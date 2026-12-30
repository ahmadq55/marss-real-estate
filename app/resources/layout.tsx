import type { Metadata } from "next";
import { Navbar } from "@/navbar";
import { Footer } from "@/footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://marssrealestate.com"),
};

export default function ResourcesLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <Navbar />
      {/* Top padding clears the fixed menu. */}
      <main id="main-content" className="pt-16 pb-16">{children}</main>
      <Footer />
    </div>
  );
}
