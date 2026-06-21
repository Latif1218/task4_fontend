import Link from "next/link";
import { ArrowRight, Search, ShieldCheck, Users } from "lucide-react";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Button from "@/components/ui/Button";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section className="border-b border-line bg-canvas px-4 py-20 md:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <span className="mb-3 inline-block h-1.5 w-10 rounded-full bg-marigold" />
            <h1 className="font-display text-4xl font-bold leading-tight text-ink md:text-5xl">
              ঘরে বসেই খুঁজে নিন বিশ্বাসযোগ্য সার্ভিস
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-charcoal/70">
              AC মেকানিক থেকে হোম ক্লিনিং, ইলেকট্রিশিয়ান থেকে টিউটর — সবকিছু এক জায়গায়,
              যাচাই করা Vendor-দের কাছ থেকে।
            </p>
            <div className="mt-7 flex justify-center gap-3">
              <Link href="/services">
                <Button size="lg">
                  সার্ভিস খুঁজুন <ArrowRight size={16} />
                </Button>
              </Link>
              <Link href="/register">
                <Button size="lg" variant="outline">
                  Vendor হিসেবে যুক্ত হন
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="mx-auto max-w-5xl px-4 py-16 md:px-6">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                icon: Search,
                title: "সহজ খোঁজাখুঁজি",
                desc: "Category দিয়ে Filter করে দ্রুত প্রয়োজনীয় সার্ভিস খুঁজে নিন",
              },
              {
                icon: ShieldCheck,
                title: "নিরাপদ Checkout",
                desc: "Sandbox Payment System দিয়ে নিরাপদে বুকিং সম্পন্ন করুন",
              },
              {
                icon: Users,
                title: "যাচাই করা Vendor",
                desc: "প্রতিটি Vendor-এর Profile ও Rating দেখে সিদ্ধান্ত নিন",
              },
            ].map((f) => (
              <div key={f.title} className="rounded-card border border-line bg-white p-6">
                <f.icon className="text-marigold" size={26} />
                <h3 className="mt-3 font-display font-semibold text-ink">{f.title}</h3>
                <p className="mt-1 text-sm text-charcoal/60">{f.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
