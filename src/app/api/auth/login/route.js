import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import User from "@/models/User";
import { attachAuthCookie, comparePassword, signAuthToken } from "@/lib/auth";
import { loginSchema } from "@/lib/validators";

export async function POST(request) {
  try {
    const payload = await request.json();
    const validated = loginSchema.parse(payload);

    await connectDB();
    const user = await User.findOne({ email: validated.email });

    if (!user) {
      return NextResponse.json({ message: "Invalid email or password" }, { status: 401 });
    }

    const isPasswordValid = await comparePassword(validated.password, user.password);

    if (!isPasswordValid) {
      return NextResponse.json({ message: "Invalid email or password" }, { status: 401 });
    }

    const token = signAuthToken(user._id.toString());
    const response = NextResponse.json(
      {
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          username: user.username,
        },
      },
      { status: 200 },
    );

    attachAuthCookie(response, token);
    return response;
  } catch (error) {
    if (error.name === "ZodError") {
      return NextResponse.json({ message: error.issues[0]?.message || "Invalid input" }, { status: 400 });
    }

    return NextResponse.json({ message: "Something went wrong" }, { status: 500 });
  }
}
