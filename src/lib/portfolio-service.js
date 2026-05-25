import { connectDB } from "@/lib/db";
import Portfolio from "@/models/Portfolio";

export async function getPortfolioByUsername(username) {
  await connectDB();
  return Portfolio.findOne({ username: String(username).toLowerCase() }).lean();
}

