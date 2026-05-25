import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import User from "@/models/User";
import { attachAuthCookie, comparePassword, signAuthToken } from "@/lib/auth";
import { loginSchema } from "@/lib/validators";
import { toUserDTO } from "@/utils/dto";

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
    const safeUser = toUserDTO(user);
    const response = NextResponse.json(
      {
        user: safeUser,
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
