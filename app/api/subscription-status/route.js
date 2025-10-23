import { getServerSession } from "next-auth/next";
import { authOptions } from "../auth/[...nextauth]/route";
import { handleGet } from "@/app/lib/apiHelpers";
import { getSubscriptionStatus } from "@/app/lib/subscriptionStatusHandler";

export async function GET(req) {
  return handleGet(req, async (_, request) => {
    const session = await getServerSession(authOptions);
    if (!session?.user?.email) {
      throw Object.assign(new Error("Unauthorized"), { status: 401 });
    }
    return getSubscriptionStatus(session.user.email);
  });
}
