import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Portfolio from "@/models/Portfolio";
import User from "@/models/User";
import { getAuthenticatedUserFromRequest } from "@/lib/api/auth/routeAuth";
import { portfolioSchema } from "@/lib/validators";
import { toPortfolioDTO } from "@/utils/dto";
import { normalizeTheme } from "@/utils/theme";

function getAuthUserId(user) {
  return user?.id || user?._id || null;
}

export async function GET(request) {
  const user = await getAuthenticatedUserFromRequest(request);

  if (!user) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  try {
    const userId = getAuthUserId(user);

    if (!userId) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    await connectDB();
    const portfolio = await Portfolio.findOne({ user: userId }).lean();

    if (!portfolio) {
      return NextResponse.json({ message: "Portfolio not found" }, { status: 404 });
    }

    return NextResponse.json({ portfolio: toPortfolioDTO(portfolio) }, { status: 200 });
  } catch {
    return NextResponse.json({ message: "Unable to fetch portfolio" }, { status: 500 });
  }
}

export async function PUT(request) {
  const user = await getAuthenticatedUserFromRequest(request);

  if (!user) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  try {
    const userId = getAuthUserId(user);

    if (!userId) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const payload = await request.json();
    const validated = portfolioSchema.parse(payload);
    const sanitizedPayload = {
      ...validated,
      theme: normalizeTheme(validated.theme),
    };

    await connectDB();
    const currentPortfolio = await Portfolio.findOne({ user: userId });

    if (!currentPortfolio) {
      return NextResponse.json({ message: "Portfolio not found" }, { status: 404 });
    }

    if (sanitizedPayload.username !== currentPortfolio.username) {
      const usernameTaken = await User.findOne({
        username: sanitizedPayload.username,
        _id: { $ne: userId },
      });
      const portfolioUsernameTaken = await Portfolio.findOne({
        username: sanitizedPayload.username,
        user: { $ne: userId },
      });

      if (usernameTaken || portfolioUsernameTaken) {
        return NextResponse.json({ message: "Username already taken" }, { status: 409 });
      }

      await User.findByIdAndUpdate(userId, { username: sanitizedPayload.username });
    }

    Object.assign(currentPortfolio, sanitizedPayload);
    await currentPortfolio.save();

    return NextResponse.json({ portfolio: toPortfolioDTO(currentPortfolio) }, { status: 200 });
  } catch (error) {
    if (error.name === "ZodError") {
      return NextResponse.json({ message: error.issues[0]?.message || "Invalid input" }, { status: 400 });
    }

    return NextResponse.json({ message: "Unable to update portfolio" }, { status: 500 });
  }
}
