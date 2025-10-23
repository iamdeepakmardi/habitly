import { requireSession, handlePost } from "@/app/lib/apiHelpers";
import dodoAPI from "@/lib/dodo";
import prisma from "@/lib/prisma";

async function cancelSubscriptionHandler(req) {
  const session = await requireSession(req);
  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
  });

  if (!user) throw new Error("User not found");

  if (
    user.subscriptionStatus === "free" ||
    user.subscriptionStatus === "canceled"
  ) {
    throw new Error("No active subscription to cancel");
  }

  if (user.subscriptionId) {
    try {
      await dodoAPI.cancelSubscription(user.subscriptionId);
    } catch (error) {
      console.error("Error canceling subscription in DodoPayments:", error);
      // Continue with local cancellation even if DodoPayments fails
    }
  }

  await prisma.user.update({
    where: { id: user.id },
    data: {
      subscriptionStatus: "cancelled", // Use 'cancelled' not 'canceled'
      subscriptionPlan: "free",
      subscriptionExpiresAt: null,
    },
  });

  return {
    success: true,
    message: "Subscription canceled successfully",
  };
}

export async function POST(req) {
  return handlePost(req, cancelSubscriptionHandler);
}
