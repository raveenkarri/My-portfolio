import { connectDB } from "@/lib/db";
import { AUTH_COOKIE_NAME, verifyAuthToken } from "@/lib/auth";
import User from "@/models/User";

export async function getAuthenticatedUserFromRequest(request) {
  try {
    await connectDB();
    const token = request.cookies.get(AUTH_COOKIE_NAME)?.value;

    if (!token) {
      return null;
    }

    const decoded = verifyAuthToken(token);
    const user = await User.findById(decoded.sub).select("_id name email username").lean();
    return user || null;
  } catch {
    return null;
  }
}
