"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { CheckCircle2 } from "lucide-react";

import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { fetchServiceById } from "@/store/slices/serviceSlice";
import { createOrder, payForOrder, clearCurrentOrder } from "@/store/slices/orderSlice";
import OrderSummary from "@/components/checkout/OrderSummary";
import MockPaymentForm from "@/components/checkout/MockPaymentForm";
import Spinner from "@/components/ui/Spinner";
import Button from "@/components/ui/Button";

type Step = "review" | "payment" | "success";

export default function CheckoutPage() {
  const { serviceId } = useParams<{ serviceId: string }>();
  const router = useRouter();
  const dispatch = useAppDispatch();

  const { selectedService, loading: serviceLoading } = useAppSelector((s) => s.service);
  const { currentOrder, lastTransaction, loading, paymentLoading } = useAppSelector(
    (s) => s.order
  );

  const [step, setStep] = useState<Step>("review");
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (serviceId) dispatch(fetchServiceById(serviceId));
    return () => {
      dispatch(clearCurrentOrder());
    };
  }, [dispatch, serviceId]);

  // ১. Order তৈরি (Backend: POST /orders/) — তারপর Payment Step-এ যাওয়া
  const handleConfirmOrder = async () => {
    const result = await dispatch(
      createOrder({ service_id: serviceId, quantity, note: "" })
    );
    if (createOrder.fulfilled.match(result)) {
      setStep("payment");
    } else {
      toast.error((result.payload as string) || "Order তৈরি করা যায়নি");
    }
  };

  // ২. Mock Payment Submit (Backend: POST /payments/checkout)
  const handlePayment = async (cardData: {
    card_number: string;
    card_holder_name: string;
    expiry: string;
    cvv: string;
  }) => {
    if (!currentOrder) return;
    const result = await dispatch(
      payForOrder({ order_id: currentOrder.id, ...cardData })
    );
    if (payForOrder.fulfilled.match(result)) {
      toast.success("Payment সফল হয়েছে!");
      setStep("success");
    } else {
      toast.error((result.payload as string) || "Payment Fail হয়েছে");
    }
  };

  if (serviceLoading || !selectedService) return <Spinner label="তথ্য লোড হচ্ছে..." />;

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 md:px-6">
      <h1 className="font-display text-2xl font-bold text-ink">Checkout</h1>

      {/* Step Indicator */}
      <div className="mt-4 flex items-center gap-2 text-xs text-charcoal/50">
        {["review", "payment", "success"].map((s, i) => (
          <span
            key={s}
            className={`rounded-full px-3 py-1 ${
              step === s ? "bg-ink text-canvas" : "bg-line"
            }`}
          >
            {i + 1}. {s === "review" ? "রিভিউ" : s === "payment" ? "পেমেন্ট" : "সম্পন্ন"}
          </span>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
        <div>
          {step === "review" && (
            <div className="rounded-card border border-line bg-white p-5">
              <h3 className="mb-3 font-display text-lg font-semibold text-ink">পরিমাণ নির্বাচন করুন</h3>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="h-9 w-9 rounded-card border border-line text-lg"
                >
                  −
                </button>
                <span className="w-8 text-center font-medium">{quantity}</span>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  className="h-9 w-9 rounded-card border border-line text-lg"
                >
                  +
                </button>
              </div>
              <Button onClick={handleConfirmOrder} loading={loading} className="mt-5 w-full">
                Order Confirm করুন
              </Button>
            </div>
          )}

          {step === "payment" && currentOrder && (
            <div className="rounded-card border border-line bg-white p-5">
              <h3 className="mb-4 font-display text-lg font-semibold text-ink">Payment তথ্য দিন</h3>
              <MockPaymentForm loading={paymentLoading} onSubmit={handlePayment} />
            </div>
          )}

          {step === "success" && (
            <div className="flex flex-col items-center justify-center rounded-card border border-line bg-white p-8 text-center">
              <CheckCircle2 size={48} className="text-teal" />
              <h3 className="mt-4 font-display text-xl font-bold text-ink">বুকিং সফল হয়েছে!</h3>
              <p className="mt-1 text-sm text-charcoal/60">
                Transaction Ref: {lastTransaction?.transaction_ref}
              </p>
              <Button className="mt-5" onClick={() => router.push("/dashboard/orders")}>
                আমার অর্ডার দেখুন
              </Button>
            </div>
          )}
        </div>

        <OrderSummary service={selectedService} quantity={quantity} />
      </div>
    </div>
  );
}
