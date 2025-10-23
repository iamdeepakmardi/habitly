import { getServerSession } from "next-auth/next";
import { authOptions } from "../auth/[...nextauth]/route";
import { subscribeUser } from "@/app/lib/subscribeHandler";
import { handlePost } from "@/app/lib/apiHelpers";

export async function POST(req) {
  return handlePost(req, async (_, request) => {
    const session = await getServerSession(authOptions);
    if (!session?.user?.email) {
      throw Object.assign(new Error("Unauthorized"), { status: 401 });
    }
    return subscribeUser(session.user.email);
  });
}
