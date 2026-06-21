import Link from "next/link";
import Image from "next/image";

import { Service } from "@/types";
import { formatCurrency } from "@/lib/utils";
import Card from "@/components/ui/Card";

export default function ServiceCard({ service }: { service: Service }) {
  return (
    <Link href={`/services/${service.id}`}>
      <Card className="group h-full transition-shadow hover:shadow-md">
        <div className="mb-3 h-36 w-full overflow-hidden rounded-card bg-line">
          {service.image_url ? (
            <Image
              src={service.image_url}
              alt={service.title}
              width={300}
              height={150}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-sm text-charcoal/40">
              ছবি নেই
            </div>
          )}
        </div>
        <span className="text-xs font-medium text-teal">{service.category.name}</span>
        <h3 className="mt-1 font-display text-base font-semibold text-ink group-hover:underline">
          {service.title}
        </h3>
        <p className="mt-1 line-clamp-2 text-sm text-charcoal/60">{service.description}</p>
        <p className="mt-3 font-display text-lg font-bold text-ink">
          {formatCurrency(service.price)}
        </p>
      </Card>
    </Link>
  );
}
