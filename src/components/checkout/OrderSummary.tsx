import Card from "@/components/ui/Card";
import { Service } from "@/types";
import { formatCurrency } from "@/lib/utils";

export default function OrderSummary({
  service,
  quantity,
}: {
  service: Service;
  quantity: number;
}) {
  const total = service.price * quantity;

  return (
    <Card>
      <h3 className="mb-4 font-display text-lg font-semibold text-ink">অর্ডার সামারি</h3>
      <div className="flex items-start justify-between border-b border-line pb-3">
        <div>
          <p className="font-medium text-charcoal">{service.title}</p>
          <p className="text-xs text-charcoal/50">{service.category.name}</p>
        </div>
        <p className="text-sm text-charcoal/70">x{quantity}</p>
      </div>
      <div className="mt-3 flex items-center justify-between text-sm text-charcoal/70">
        <span>সাবটোটাল</span>
        <span>{formatCurrency(service.price * quantity)}</span>
      </div>
      <div className="mt-1 flex items-center justify-between text-sm text-charcoal/70">
        <span>সার্ভিস ফি</span>
        <span>৳০</span>
      </div>
      <div className="mt-3 flex items-center justify-between border-t border-line pt-3 font-display text-lg font-bold text-ink">
        <span>সর্বমোট</span>
        <span>{formatCurrency(total)}</span>
      </div>
    </Card>
  );
}
