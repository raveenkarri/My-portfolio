import { NextResponse } from "next/server";
import { getAuthenticatedUserFromRequest } from "@/lib/api/auth/routeAuth";

export async function GET(request) {
  const user = await getAuthenticatedUserFromRequest(request);

  if (!user) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  return NextResponse.json({ user }, { status: 200 });
}
