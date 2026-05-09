export interface PaymentData {
  client_secret: string;
  currency: string;
  gateway: string;
  message: string;
  payment_intent_id: string;
  publishable_key: string;
}

export interface PaymentResponse {
  data: PaymentData;
}