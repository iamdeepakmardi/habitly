// app/lib/manualSubscriptionUpdate.js

import prisma from "@/lib/prisma";

export async function manualUpdateSubscription(email) {
  const user = await prisma.user.findUnique({
    where: { email },
  });

  if (!user) {
    throw Object.assign(new Error("User not found"), { status: 404 });
  }

  const updatedUser = await prisma.user.update({
    where: { id: user.id },
    data: {
      subscriptionStatus: "active",
      subscriptionPlan: "pro",
      subscriptionExpiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
    },
  });

  return {
    success: true,
    message: "Subscription manually updated to active",
    subscription: {
      status: updatedUser.subscriptionStatus,
      plan: updatedUser.subscriptionPlan,
      expiresAt: updatedUser.subscriptionExpiresAt,
    },
  };
}
