export type PaymentProvider = "pesapal" | "selar" | "paystack" | "stripe" | null;

// UGX has no minor/decimal unit in practice, so "amount" here is whole
// shillings, not cents — that's what gets written to payments.amount_cents
// for this course (the column name is generic across currencies). This is
// also the shape Pesapal's SubmitOrderRequest expects for `amount`.
export const COURSE_PRICE = {
  amount: 15000,
  currency: "UGX",
} as const;

export function formatCoursePrice(): string {
  return `${COURSE_PRICE.currency} ${COURSE_PRICE.amount.toLocaleString("en-US")}`;
}

// Checked in order — first provider with real credentials set wins.
// Pesapal is checked first since it's the connected provider (widely used
// in Uganda/East Africa and a good fit for UGX pricing). Selar, Paystack,
// and Stripe remain as fallback options with their checkout/webhook logic
// left as TODOs in app/api/checkout and app/api/webhooks/payment.
export function getConfiguredProvider(): PaymentProvider {
  if (process.env.PESAPAL_CONSUMER_KEY) return "pesapal";
  if (process.env.SELAR_PRODUCT_URL) return "selar";
  if (process.env.PAYSTACK_SECRET_KEY) return "paystack";
  if (process.env.STRIPE_SECRET_KEY) return "stripe";
  return null;
}
