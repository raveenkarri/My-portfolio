import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Portfolio from "@/models/Portfolio";
import User from "@/models/User";
import { portfolioSchema } from "@/lib/validators";
import { getAuthenticatedUserFromRequest } from "@/lib/api/auth/routeAuth";

export async function GET(request) {
  const user = await getAuthenticatedUserFromRequest(request);

  if (!user) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  try {
    await connectDB();
    const portfolio = await Portfolio.findOne({ user: user._id }).lean();

    if (!portfolio) {
      return NextResponse.json({ message: "Portfolio not found" }, { status: 404 });
    }

    return NextResponse.json({ portfolio }, { status: 200 });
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
    const payload = await request.json();
    const validated = portfolioSchema.parse(payload);
    await connectDB();

    const currentPortfolio = await Portfolio.findOne({ user: user._id });

    if (!currentPortfolio) {
      return NextResponse.json({ message: "Portfolio not found" }, { status: 404 });
    }

    if (validated.username !== currentPortfolio.username) {
      const usernameTaken = await User.findOne({ username: validated.username, _id: { $ne: user._id } });
      const portfolioUsernameTaken = await Portfolio.findOne({
        username: validated.username,
        user: { $ne: user._id },
      });

      if (usernameTaken || portfolioUsernameTaken) {
        return NextResponse.json({ message: "Username already taken" }, { status: 409 });
      }

      await User.findByIdAndUpdate(user._id, { username: validated.username });
    }

    Object.assign(currentPortfolio, validated);
    await currentPortfolio.save();

    return NextResponse.json({ portfolio: currentPortfolio }, { status: 200 });
  } catch (error) {
    if (error.name === "ZodError") {
      return NextResponse.json({ message: error.issues[0]?.message || "Invalid input" }, { status: 400 });
    }

    return NextResponse.json({ message: "Unable to update portfolio" }, { status: 500 });
  }
}
