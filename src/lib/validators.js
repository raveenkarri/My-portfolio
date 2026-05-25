import { z } from "zod";
import { normalizeTheme } from "@/utils/theme";

const hexColorRegex = /^#[0-9A-Fa-f]{6}$/;

const experienceSchema = z.object({
  company: z.string().trim().min(1, "Company is required"),
  role: z.string().trim().min(1, "Role is required"),
  startDate: z.string().trim().min(1, "Start date is required"),
  endDate: z.string().trim().optional().or(z.literal("")),
  description: z.string().trim().optional().or(z.literal("")),
});

const projectSchema = z.object({
  name: z.string().trim().min(1, "Project name is required"),
  description: z.string().trim().optional().or(z.literal("")),
  techStack: z.array(z.string().trim()).default([]),
  projectUrl: z.string().url("Invalid project URL").optional().or(z.literal("")),
  repoUrl: z.string().url("Invalid repository URL").optional().or(z.literal("")),
  image: z.string().trim().optional().or(z.literal("")),
});

const educationSchema = z.object({
  school: z.string().trim().min(1, "School is required"),
  degree: z.string().trim().min(1, "Degree is required"),
  startDate: z.string().trim().min(1, "Start date is required"),
  endDate: z.string().trim().optional().or(z.literal("")),
  description: z.string().trim().optional().or(z.literal("")),
});

export const registerSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address").transform((value) => value.toLowerCase()),
  username: z
    .string()
    .trim()
    .min(3, "Username must be at least 3 characters")
    .max(24, "Username must be under 24 characters")
    .regex(/^[a-z0-9_-]+$/, "Username can only contain lowercase letters, numbers, _ and -"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

export const loginSchema = z.object({
  email: z.string().email("Invalid email address").transform((value) => value.toLowerCase()),
  password: z.string().min(1, "Password is required"),
});

export const portfolioSchema = z.object({
  name: z.string().trim().min(2, "Name is required"),
  username: z
    .string()
    .trim()
    .min(3, "Username must be at least 3 characters")
    .max(24, "Username must be under 24 characters")
    .regex(/^[a-z0-9_-]+$/, "Username can only contain lowercase letters, numbers, _ and -"),
  title: z.string().trim().min(2, "Title is required"),
  bio: z.string().trim().min(10, "Bio must be at least 10 characters"),
  profileImage: z.string().trim().optional().or(z.literal("")),
  skills: z.array(z.string().trim().min(1)).default([]),
  experience: z.array(experienceSchema).default([]),
  projects: z.array(projectSchema).default([]),
  education: z.array(educationSchema).default([]),
  socialLinks: z.object({
    github: z.string().url("Invalid GitHub URL").optional().or(z.literal("")),
    linkedin: z.string().url("Invalid LinkedIn URL").optional().or(z.literal("")),
    twitter: z.string().url("Invalid Twitter URL").optional().or(z.literal("")),
    website: z.string().url("Invalid website URL").optional().or(z.literal("")),
  }),
  theme: z
    .object({
      backgroundColor: z.string().regex(hexColorRegex, "Use hex color like #0f172a"),
      textColor: z.string().regex(hexColorRegex, "Use hex color like #f8fafc"),
      accentColor: z.string().regex(hexColorRegex, "Use hex color like #22d3ee"),
      fontFamily: z.string().trim().default("Space Grotesk"),
    })
    .transform((theme) => normalizeTheme(theme)),
});

