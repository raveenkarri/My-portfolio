import { connectDB } from "@/lib/db";
import User from "@/models/User";
import { getTokenFromRequest, verifyAuthToken } from "@/lib/auth";

export async function requireAuth(req, res) {
  try {
    await connectDB();
    const token = getTokenFromRequest(req);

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

    req.user = user;
    return user;
  } catch {
    res.status(401).json({ message: "Unauthorized" });
    return null;
  }
}

