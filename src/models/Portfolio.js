import mongoose from "mongoose";

const ExperienceSchema = new mongoose.Schema(
  {
    company: { type: String, required: true, trim: true },
    role: { type: String, required: true, trim: true },
    startDate: { type: String, required: true, trim: true },
    endDate: { type: String, default: "", trim: true },
    description: { type: String, default: "", trim: true },
  },
  { _id: true },
);

const ProjectSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, default: "", trim: true },
    techStack: { type: [String], default: [] },
    projectUrl: { type: String, default: "", trim: true },
    repoUrl: { type: String, default: "", trim: true },
    image: { type: String, default: "", trim: true },
  },
  { _id: true },
);

const EducationSchema = new mongoose.Schema(
  {
    school: { type: String, required: true, trim: true },
    degree: { type: String, required: true, trim: true },
    startDate: { type: String, required: true, trim: true },
    endDate: { type: String, default: "", trim: true },
    description: { type: String, default: "", trim: true },
  },
  { _id: true },
);

const PortfolioSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, unique: true },
    username: { type: String, required: true, unique: true, lowercase: true, trim: true },
    name: { type: String, required: true, trim: true },
    title: { type: String, required: true, trim: true },
    bio: { type: String, required: true, trim: true },
    profileImage: { type: String, default: "", trim: true },
    skills: { type: [String], default: [] },
    experience: { type: [ExperienceSchema], default: [] },
    projects: { type: [ProjectSchema], default: [] },
    education: { type: [EducationSchema], default: [] },
    socialLinks: {
      github: { type: String, default: "", trim: true },
      linkedin: { type: String, default: "", trim: true },
      twitter: { type: String, default: "", trim: true },
      website: { type: String, default: "", trim: true },
    },
    theme: {
      backgroundColor: { type: String, default: "#0f172a" },
      textColor: { type: String, default: "#f8fafc" },
      accentColor: { type: String, default: "#22d3ee" },
      fontFamily: { type: String, default: "Space Grotesk" },
    },
  },
  { timestamps: true },
);

const Portfolio = mongoose.models.Portfolio || mongoose.model("Portfolio", PortfolioSchema);

export default Portfolio;

