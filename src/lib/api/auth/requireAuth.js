import { connectDB } from "@/lib/db";
import User from "@/models/User";
import { AUTH_COOKIE_NAME, verifyAuthToken } from "@/lib/auth";
import { toUserDTO } from "@/utils/dto";
import { toSerializable } from "@/utils/serialize";

function extractToken(req) {
  const cookieHeader = req?.headers?.cookie || "";

  if (!cookieHeader) {
    return null;
  }

  const tokenPair = cookieHeader
    .split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${AUTH_COOKIE_NAME}=`));

  return tokenPair ? decodeURIComponent(tokenPair.slice(AUTH_COOKIE_NAME.length + 1)) : null;
}

export async function requireAuth(req, res) {
  try {
    await connectDB();
    const token = extractToken(req);

    if (!token) {
      res.status(401).json({ message: "Unauthorized" });
      return null;
    }

    const decoded = verifyAuthToken(token);
    const user = await User.findById(decoded.sub).select("_id name email username").lean();

    if (!user) {
      res.status(401).json({ message: "Unauthorized" });
      return null;
    }

    const safeUser = toUserDTO(toSerializable(user));
    req.user = safeUser;
    return safeUser;
  } catch {
    res.status(401).json({ message: "Unauthorized" });
    return null;
  }
}

