import { handleGet, requireSession } from "@/app/lib/apiHelpers";
import { getDashboardStats } from "@/app/lib/dashboardStats";

export async function GET(req) {
  const session = await requireSession(req);
  const userEmail = session.user.email;
  return handleGet(req, async () => getDashboardStats(userEmail));
}
