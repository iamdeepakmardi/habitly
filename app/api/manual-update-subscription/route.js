import { getServerSession } from "next-auth/next";
import { authOptions } from "../auth/[...nextauth]/route";
import { handlePost } from "@/app/lib/apiHelpers";
import { manualUpdateSubscription } from "@/app/lib/manualSubscriptionUpdate";

export async function POST(req) {
  return handlePost(req, async (_, request) => {
    const session = await getServerSession(authOptions);
    if (!session?.user?.email) {
      throw Object.assign(new Error("Unauthorized"), { status: 401 });
    }
    return manualUpdateSubscription(session.user.email);
  });
}
