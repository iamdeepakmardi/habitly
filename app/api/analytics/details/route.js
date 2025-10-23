import { PrismaClient } from "@prisma/client";
import { handleGet, requireSession } from "@/app/lib/apiHelpers";
import {
  fetchUserHabitsData,
  calculateAnalytics,
} from "@/app/lib/analytics/analyticsSummary";

const prisma = new PrismaClient();

async function getAnalyticsDetails(req) {
  const session = await requireSession(req);
  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
  });
  if (!user) throw new Error("User not found");
  const [habits, allCompletions] = await fetchUserHabitsData(prisma, user.id);
  const analytics = calculateAnalytics(habits, allCompletions);
  return analytics.details;
}

export async function GET(req) {
  return handleGet(req, getAnalyticsDetails);
}
