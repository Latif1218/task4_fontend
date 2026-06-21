import Link from "next/link";
import { ShieldAlert } from "lucide-react";

import Button from "@/components/ui/Button";

export default function UnauthorizedPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-3 bg-canvas px-4 text-center">
      <ShieldAlert size={48} className="text-danger" />
      <h1 className="font-display text-2xl font-bold text-ink">Access নেই</h1>
      <p className="max-w-sm text-sm text-charcoal/60">
        এই Page Access করার Permission আপনার Account-এ নেই। সঠিক Role দিয়ে Login করুন।
      </p>
      <Link href="/">
        <Button className="mt-3">হোমপেজে ফিরে যান</Button>
      </Link>
    </div>
  );
}
