import { getServerSession } from "next-auth";
import { authOptions } from "../../auth/[...nextauth]/route";

import {
  getUserProfile,
  updateUserProfile,
} from "@/app/lib/userProfileHandler";
import { handleGet, handlePost } from "@/app/lib/apiHelpers";

export async function GET(req) {
  return handleGet(req, async (_, request) => {
    const session = await getServerSession(authOptions);
    if (!session)
      throw Object.assign(new Error("Not authenticated"), { status: 401 });
    return getUserProfile(session.user.email);
  });
}

export async function POST(req) {
  return handlePost(req, async (body, request) => {
    const session = await getServerSession(authOptions);
    if (!session)
      throw Object.assign(new Error("Not authenticated"), { status: 401 });
    const { name } = body;
    return updateUserProfile(session.user.email, name);
  });
}
