import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import User from "@/models/User";
import Portfolio from "@/models/Portfolio";
import { attachAuthCookie, hashPassword, signAuthToken } from "@/lib/auth";
import { registerSchema } from "@/lib/validators";
import { toUserDTO } from "@/utils/dto";
import { normalizeTheme } from "@/utils/theme";

export async function POST(request) {
  try {
    const payload = await request.json();
    const validated = registerSchema.parse(payload);

    await connectDB();

    const existingUser = await User.findOne({
      $or: [{ email: validated.email }, { username: validated.username }],
    });

    if (existingUser) {
      return NextResponse.json({ message: "Email or username already in use" }, { status: 409 });
    }

    const hashedPassword = await hashPassword(validated.password);

    const user = await User.create({
      name: validated.name,
      email: validated.email,
      username: validated.username,
      password: hashedPassword,
    });

    await Portfolio.create({
      user: user._id,
      username: user.username,
      name: user.name,
      title: "Full-Stack Developer",
      bio: "Write a short intro about your craft, values, and the impact you create.",
      skills: ["JavaScript", "React", "Node.js"],
      experience: [],
      projects: [],
      education: [],
      socialLinks: {
        github: "",
        linkedin: "",
        twitter: "",
        website: "",
      },
      theme: normalizeTheme({
        backgroundColor: "#0f172a",
        textColor: "#f8fafc",
        accentColor: "#22d3ee",
        fontFamily: "Space Grotesk",
      }),
    });

    const token = signAuthToken(user._id.toString());
    const safeUser = toUserDTO(user);
    const response = NextResponse.json(
      {
        user: safeUser,
      },
      { status: 201 },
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
