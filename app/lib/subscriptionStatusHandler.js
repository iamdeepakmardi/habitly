// app/lib/subscriptionStatusHandler.js

import prisma from "@/lib/prisma";

export async function getSubscriptionStatus(email) {
  const user = await prisma.user.findUnique({
    where: { email },
    select: {
      id: true,
      email: true,
      name: true,
      subscriptionStatus: true,
      subscriptionPlan: true,
      subscriptionExpiresAt: true,
      subscriptionId: true,
      habits: {
        select: {
          id: true,
        },
      },
    },
  });

  if (!user) {
    throw Object.assign(new Error("User not found"), { status: 404 });
  }

  let trialDaysRemaining = 0;
  if (user.subscriptionStatus === "trialing" && user.subscriptionExpiresAt) {
    const now = new Date();
    const expiresAt = new Date(user.subscriptionExpiresAt);
    const diffTime = expiresAt - now;
    trialDaysRemaining = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    trialDaysRemaining = Math.max(0, trialDaysRemaining);
  }

  const habitCount = user.habits.length;
  const isOverLimit = user.subscriptionPlan === "free" && habitCount > 5;

  return {
    subscription: {
      status: user.subscriptionStatus,
      plan: user.subscriptionPlan,
      expiresAt: user.subscriptionExpiresAt,
      trialDaysRemaining,
      isOverLimit,
      habitCount,
      maxHabits: user.subscriptionPlan === "pro" ? "unlimited" : 5,
    },
  };
}
