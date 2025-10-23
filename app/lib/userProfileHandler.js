// app/lib/userProfileHandler.js

import prisma from "@/lib/prisma";

export async function getUserProfile(email) {
  const user = await prisma.user.findUnique({
    where: { email },
  });
  if (!user) {
    throw Object.assign(new Error("User not found"), { status: 404 });
  }
  return {
    name: user.name || "",
    email: user.email,
    joined: user.createdAt
      ? new Date(user.createdAt).toLocaleString("default", {
          month: "long",
          year: "numeric",
        })
      : "-",
  };
}

export async function updateUserProfile(email, name) {
  await prisma.user.update({
    where: { email },
    data: { name },
  });
  return { success: true };
}
