export default function Footer() {
  return (
    <footer className="border-t border-line bg-canvas py-6">
      <div className="mx-auto max-w-6xl px-4 text-center text-sm text-charcoal/60 md:px-6">
        © {new Date().getFullYear()} সেবা মার্কেটপ্লেস — সব Vendor যাচাই করে নেওয়া হয়েছে।
      </div>
    </footer>
  );
}
