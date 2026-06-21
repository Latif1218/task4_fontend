import api from "@/lib/axios";
import { Transaction } from "@/types";

export interface PaymentPayload {
  order_id: string;
  card_number: string;
  card_holder_name: string;
  expiry: string;
  cvv: string;
}

export const paymentApi = {
  checkout: (payload: PaymentPayload) =>
    api.post<Transaction>("/payments/checkout", payload),
};
