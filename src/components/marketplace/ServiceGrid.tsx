import { Service } from "@/types";
import ServiceCard from "./ServiceCard";

export default function ServiceGrid({ services }: { services: Service[] }) {
  if (services.length === 0) {
    return (
      <div className="rounded-card border border-dashed border-line py-16 text-center text-charcoal/50">
        কোনো সার্ভিস পাওয়া যায়নি। অন্য Keyword দিয়ে চেষ্টা করুন।
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {services.map((service) => (
        <ServiceCard key={service.id} service={service} />
      ))}
    </div>
  );
}
