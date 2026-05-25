import "server-only";
import { connectDB } from "@/lib/db";
import { getDemoPortfolio } from "@/lib/demo-portfolio";
import Portfolio from "@/models/Portfolio";
import { toPortfolioDTO } from "@/utils/dto";

export async function getPortfolioByUsername(username) {
  const normalizedUsername = String(username || "").toLowerCase();

  if (normalizedUsername === "demo") {
    return getDemoPortfolio();
  }

  await connectDB();
  const portfolio = await Portfolio.findOne({
    username: normalizedUsername,
  }).lean();
  return toPortfolioDTO(portfolio);
}

export async function getPortfolioByUserId(userId) {
  await connectDB();
  const portfolio = await Portfolio.findOne({ user: userId }).lean();
  return toPortfolioDTO(portfolio);
}
