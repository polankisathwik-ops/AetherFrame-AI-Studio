import { NextResponse } from "next/server";
import { createCheckoutSession } from "@/lib/payments";

export async function GET() {
  const checkout = createCheckoutSession({
    userId: "demo-user",
    planCode: "creator",
    gateway: "razorpay",
    currency: "INR"
  });

  return NextResponse.json({
    checkout,
    redirectMode: "Use Razorpay Checkout or PayPal Orders API in production.",
    secureSettlement: "Funds are settled by the verified gateway to the connected admin merchant account."
  });
}
