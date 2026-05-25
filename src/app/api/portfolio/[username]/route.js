import { NextResponse } from "next/server";
import { getPortfolioByUsername } from "@/services/portfolio-service";

export async function GET(_request, { params }) {
  try {
    const { username } = await params;
    const portfolio = await getPortfolioByUsername(username);

    if (!portfolio) {
      return NextResponse.json({ message: "Portfolio not found" }, { status: 404 });
    }

    return NextResponse.json({ portfolio }, { status: 200 });
  } catch {
    return NextResponse.json({ message: "Unable to fetch portfolio" }, { status: 500 });
  }
}
