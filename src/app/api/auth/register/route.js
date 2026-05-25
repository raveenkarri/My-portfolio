import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import User from "@/models/User";
import Portfolio from "@/models/Portfolio";
import { attachAuthCookie, hashPassword, signAuthToken } from "@/lib/auth";
import { registerSchema } from "@/lib/validators";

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
      theme: {
        backgroundColor: "#0f172a",
        textColor: "#e2e8f0",
        accentColor: "#22d3ee",
        fontFamily: "Space Grotesk",
      },
    });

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
