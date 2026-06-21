import Link from "next/link";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-canvas px-4 py-10">
      <div className="w-full max-w-md">
        <Link href="/" className="mb-6 flex justify-center gap-1.5">
          <span className="font-display text-2xl font-bold text-ink">সেবা</span>
          <span className="mt-2 h-2 w-2 rounded-full bg-marigold" />
        </Link>
        <div className="rounded-card border border-line bg-white p-7 shadow-sm">{children}</div>
      </div>
    </div>
  );
}
