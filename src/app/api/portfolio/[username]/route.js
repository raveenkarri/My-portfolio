import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Portfolio from "@/models/Portfolio";

export async function GET(_request, { params }) {
  try {
    await connectDB();
    const username = String(params.username).toLowerCase();
    const portfolio = await Portfolio.findOne({ username }).lean();

    if (!portfolio) {
      return NextResponse.json({ message: "Portfolio not found" }, { status: 404 });
    }

    return NextResponse.json({ portfolio }, { status: 200 });
  } catch {
    return NextResponse.json({ message: "Unable to fetch portfolio" }, { status: 500 });
  }
}
