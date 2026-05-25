import { AUTH_COOKIE_NAME, verifyAuthToken } from "@/lib/auth";
import { getUserById } from "@/services/auth-service";

export async function getAuthenticatedUserFromRequest(request) {
  try {
    const token = request.cookies.get(AUTH_COOKIE_NAME)?.value;

    if (!token) {
      return null;
    }

    const decoded = verifyAuthToken(token);
    return await getUserById(decoded.sub);
  } catch {
    return null;
  }
}
