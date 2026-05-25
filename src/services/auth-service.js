import "server-only";
import { connectDB } from "@/lib/db";
import User from "@/models/User";
import { toUserDTO } from "@/utils/dto";

export async function getUserById(userId) {
  await connectDB();
  const user = await User.findById(userId).select("_id name email username").lean();
  return toUserDTO(user);
}
