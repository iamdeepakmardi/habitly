// app/lib/userStatsHandler.js

import prisma from "@/lib/prisma";

function calculateLongestStreak(habits, completions) {
  let longestStreak = 0;
  for (const habit of habits) {
    const habitCompletions = completions.filter((c) => c.habitId === habit.id);
    if (habitCompletions.length > 0) {
      const dates = habitCompletions
        .map((d) => new Date(d.completion_date).toISOString().slice(0, 10))
        .sort((a, b) => b.localeCompare(a));
      let currentDate = new Date(dates[0]);
      currentDate.setUTCHours(0, 0, 0, 0);
      let streak = 0;
      for (let i = 0; i < dates.length; i++) {
        const expectedDate = new Date(currentDate);
        expectedDate.setUTCDate(currentDate.getUTCDate() - i);
        const expectedDateStr = expectedDate.toISOString().slice(0, 10);
        if (dates[i] === expectedDateStr) {
          streak++;
        } else {
          break;
        }
      }
      if (streak > longestStreak) {
        longestStreak = streak;
      }
    }
  }
  return longestStreak;
}

export async function getUserStats(email) {
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    throw Object.assign(new Error("User not found"), { status: 404 });
  }
  const userId = user.id;
  const habits = await prisma.habit.findMany({ where: { userId } });
  const total = habits.length;
  const completions = await prisma.habitCompletion.findMany({
    where: { userId },
  });
  const completed = completions.length;
  const streak = calculateLongestStreak(habits, completions);
  return { total, completed, streak };
}
