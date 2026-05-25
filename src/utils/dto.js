import { emptyPortfolio } from "@/lib/defaults";
import { toSerializable } from "@/utils/serialize";
import { normalizeTheme } from "@/utils/theme";

export function toUserDTO(user) {
  if (!user) {
    return null;
  }

  const normalized = toSerializable(user);

  return {
    id: String(normalized._id || normalized.id || ""),
    name: normalized.name || "",
    email: normalized.email || "",
    username: normalized.username || "",
  };
}

function mapArray(values, mapper) {
  if (!Array.isArray(values)) {
    return [];
  }

  return values.map((value) => mapper(toSerializable(value)));
}

export function toPortfolioDTO(portfolio) {
  if (!portfolio) {
    return null;
  }

  const normalized = toSerializable(portfolio);

  return {
    id: String(normalized._id || normalized.id || ""),
    userId: String(normalized.user || ""),
    username: normalized.username || emptyPortfolio.username,
    name: normalized.name || emptyPortfolio.name,
    title: normalized.title || emptyPortfolio.title,
    bio: normalized.bio || emptyPortfolio.bio,
    profileImage: normalized.profileImage || emptyPortfolio.profileImage,
    skills: Array.isArray(normalized.skills) ? normalized.skills : [],
    experience: mapArray(normalized.experience, (item) => ({
      id: String(item._id || item.id || ""),
      company: item.company || "",
      role: item.role || "",
      startDate: item.startDate || "",
      endDate: item.endDate || "",
      description: item.description || "",
    })),
    projects: mapArray(normalized.projects, (item) => ({
      id: String(item._id || item.id || ""),
      name: item.name || "",
      description: item.description || "",
      techStack: Array.isArray(item.techStack) ? item.techStack : [],
      projectUrl: item.projectUrl || "",
      repoUrl: item.repoUrl || "",
      image: item.image || "",
    })),
    education: mapArray(normalized.education, (item) => ({
      id: String(item._id || item.id || ""),
      school: item.school || "",
      degree: item.degree || "",
      startDate: item.startDate || "",
      endDate: item.endDate || "",
      description: item.description || "",
    })),
    socialLinks: {
      github: normalized.socialLinks?.github || "",
      linkedin: normalized.socialLinks?.linkedin || "",
      twitter: normalized.socialLinks?.twitter || "",
      website: normalized.socialLinks?.website || "",
    },
    theme: normalizeTheme(normalized.theme),
    createdAt: normalized.createdAt || null,
    updatedAt: normalized.updatedAt || null,
  };
}
