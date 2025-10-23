import { getServerSession } from "next-auth";
import { authOptions } from "../../auth/[...nextauth]/route";
import { handleGet } from "@/app/lib/apiHelpers";
import { getUserStats } from "@/app/lib/userStatsHandler";

export async function GET(req) {
  return handleGet(req, async (_, request) => {
    const session = await getServerSession(authOptions);
    if (!session)
      throw Object.assign(new Error("Not authenticated"), { status: 401 });
    return getUserStats(session.user.email);
  });
}
