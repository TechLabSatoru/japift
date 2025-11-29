import Stripe from "stripe";
import { NextResponse } from "next/server";

const stripeSecret = process.env.STRIPE_SECRET_KEY;
const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

const plans = {
  letter: {
    name: "Japift Washi Letter",
    description: "Handwritten washi letter with bilingual travel intel",
    amount: 1500
  },
  box: {
    name: "Japift Discovery Box",
    description: "Curated Japanese goods and cultural inserts",
    amount: 5000
  }
};

const stripe = stripeSecret
  ? new Stripe(stripeSecret, {
      apiVersion: "2023-10-16"
    })
  : null;

export async function POST(request: Request) {
  const body =
    (await request
      .json()
      .catch(() => null)) ?? {};
  const productKey = (body?.product ?? "letter") as keyof typeof plans;

  if (!stripe) {
    return NextResponse.json({ error: "Stripe not configured" }, { status: 500 });
  }

  const plan = plans[productKey] ?? plans.letter;

  try {
    const session = await stripe.checkout.sessions.create({
      mode: "subscription",
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: "usd",
            unit_amount: plan.amount,
            recurring: { interval: "month" },
            product_data: {
              name: plan.name,
              description: plan.description
            }
          },
          quantity: 1
        }
      ],
      success_url: `${baseUrl}/?checkout=success`,
      cancel_url: `${baseUrl}/?checkout=cancel`
    });

    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error(error);
    const message = error instanceof Error ? error.message : "Unable to initiate Stripe checkout";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
