// app/lib/subscribeHandler.js

import dodoAPI from "@/lib/dodo";
import prisma from "@/lib/prisma";

export async function subscribeUser(email) {
  const user = await prisma.user.findUnique({
    where: { email },
  });

  if (!user) {
    throw Object.assign(new Error("User not found"), { status: 404 });
  }

  if (
    user.subscriptionStatus === "active" ||
    user.subscriptionStatus === "trialing"
  ) {
    throw Object.assign(new Error("You already have an active subscription"), {
      status: 400,
    });
  }

  const PRO_PRODUCT_ID = process.env.DODO_PRO_PRODUCT_ID;
  if (!PRO_PRODUCT_ID) {
    throw Object.assign(new Error("Product ID not configured"), {
      status: 500,
    });
  }

  let customerId = user.customerId;

  if (!customerId) {
    const customer = await dodoAPI.createCustomer(
      user.email,
      user.name || user.email
    );
    customerId = customer.customer_id || customer.id;
    if (!customerId) {
      throw Object.assign(
        new Error("Failed to get customer ID from DodoPayments"),
        { status: 500 }
      );
    }
    await prisma.user.update({
      where: { id: user.id },
      data: { customerId },
    });
  }

  const subscription = await dodoAPI.createSubscription(
    customerId,
    PRO_PRODUCT_ID,
    5 // 5-day trial
  );

  await prisma.user.update({
    where: { id: user.id },
    data: {
      subscriptionId: subscription.subscription_id || subscription.id,
    },
  });

  let checkoutUrl =
    subscription.payment_link || subscription.checkout_url || subscription.url;
  if (!checkoutUrl && subscription.client_secret) {
    checkoutUrl = `${
      process.env.DODO_API_URL || "https://test.dodopayments.com"
    }/pay/${subscription.client_secret}`;
  }
  if (!checkoutUrl) {
    throw Object.assign(
      new Error("No payment link available from DodoPayments"),
      { status: 500 }
    );
  }

  return {
    success: true,
    checkoutUrl,
    subscriptionId: subscription.subscription_id || subscription.id,
  };
}
