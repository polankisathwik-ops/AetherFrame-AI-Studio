export type Gateway = "razorpay" | "paypal";

export type CheckoutRequest = {
  userId: string;
  planCode: "basic" | "creator" | "annual";
  gateway: Gateway;
  currency: "INR" | "USD";
};

const prices = {
  basic: { INR: 100, USD: 5 },
  creator: { INR: 750, USD: 15 },
  annual: { INR: 2000, USD: 50 }
} as const;

export function createCheckoutSession(request: CheckoutRequest) {
  const amount = prices[request.planCode][request.currency];
  return {
    gateway: request.gateway,
    amount,
    currency: request.currency,
    planCode: request.planCode,
    settlement: "Gateway settles to the verified admin merchant/bank account.",
    metadata: {
      userId: request.userId,
      taxMode: request.currency === "INR" ? "GST" : "international_tax",
      subscription: request.planCode !== "basic"
    }
  };
}
