import LoginForm from "@/components/auth/LoginForm";

export default function LoginPage() {
  return (
    <>
      <h2 className="mb-1 font-display text-2xl font-bold text-ink">লগইন করুন</h2>
      <p className="mb-6 text-sm text-charcoal/60">আপনার Account-এ ফিরে আসুন</p>
      <LoginForm />
    </>
  );
}
