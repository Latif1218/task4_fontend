import RegisterForm from "@/components/auth/RegisterForm";

export default function RegisterPage() {
  return (
    <>
      <h2 className="mb-1 font-display text-2xl font-bold text-ink">নতুন Account তৈরি করুন</h2>
      <p className="mb-6 text-sm text-charcoal/60">কয়েক সেকেন্ডে যুক্ত হয়ে যান</p>
      <RegisterForm />
    </>
  );
}
