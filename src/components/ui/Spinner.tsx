import { Loader2 } from "lucide-react";

export default function Spinner({ label = "লোড হচ্ছে..." }: { label?: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-2 py-12 text-charcoal/60">
      <Loader2 className="animate-spin text-marigold" size={28} />
      <span className="text-sm">{label}</span>
    </div>
  );
}
