"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import Button from "@/components/ui/Button";
import EmptyState from "@/components/ui/EmptyState";
import Input from "@/components/ui/Input";
import SectionCard from "@/components/dashboard/SectionCard";
import Skeleton from "@/components/ui/Skeleton";
import TextArea from "@/components/ui/TextArea";
import { emptyPortfolio, fontOptions } from "@/lib/defaults";
import { apiRequest } from "@/lib/client-api";
import { getContrastRatio, normalizeTheme } from "@/utils/theme";

const allowedImageTypes = new Set(["image/jpeg", "image/jpg", "image/png", "image/webp"]);
const maxUploadSize = 2 * 1024 * 1024;

function createLocalId(prefix) {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return `${prefix}-${crypto.randomUUID()}`;
  }

  return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function createExperience() {
  return { id: createLocalId("exp"), company: "", role: "", startDate: "", endDate: "", description: "" };
}

function createProject() {
  return {
    id: createLocalId("project"),
    name: "",
    description: "",
    techStack: [],
    projectUrl: "",
    repoUrl: "",
    image: "",
  };
}

function createEducation() {
  return { id: createLocalId("edu"), school: "", degree: "", startDate: "", endDate: "", description: "" };
}

function normalizePortfolioTheme(portfolio) {
  return {
    ...portfolio,
    theme: normalizeTheme(portfolio.theme),
  };
}

function parseSkills(value) {
  return String(value || "")
    .split(",")
    .map((skill) => skill.trim())
    .filter(Boolean);
}

function getSafePayload(portfolio, skillsInput) {
  return {
    name: portfolio.name,
    username: String(portfolio.username || "").trim().toLowerCase(),
    title: portfolio.title,
    bio: portfolio.bio,
    profileImage: portfolio.profileImage || "",
    skills: parseSkills(skillsInput),
    experience: portfolio.experience.map((item) => ({
      company: item.company,
      role: item.role,
      startDate: item.startDate,
      endDate: item.endDate || "",
      description: item.description || "",
    })),
    projects: portfolio.projects.map((project) => ({
      name: project.name,
      description: project.description || "",
      techStack: Array.isArray(project.techStack)
        ? project.techStack
        : String(project.techStack || "")
            .split(",")
            .map((tech) => tech.trim())
            .filter(Boolean),
      projectUrl: project.projectUrl || "",
      repoUrl: project.repoUrl || "",
      image: project.image || "",
    })),
    education: portfolio.education.map((item) => ({
      school: item.school,
      degree: item.degree,
      startDate: item.startDate,
      endDate: item.endDate || "",
      description: item.description || "",
    })),
    socialLinks: {
      github: portfolio.socialLinks.github || "",
      linkedin: portfolio.socialLinks.linkedin || "",
      twitter: portfolio.socialLinks.twitter || "",
      website: portfolio.socialLinks.website || "",
    },
    theme: normalizeTheme(portfolio.theme),
  };
}

export default function DashboardEditor() {
  const router = useRouter();
  const [portfolio, setPortfolio] = useState(emptyPortfolio);
  const [skillsInput, setSkillsInput] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    const fetchPortfolio = async () => {
      try {
        const data = await apiRequest("/api/portfolio/me");
        const safePortfolio = normalizePortfolioTheme(data.portfolio || emptyPortfolio);
        setPortfolio(safePortfolio);
        setSkillsInput((safePortfolio.skills || []).join(", "));
      } catch (error) {
        toast.error(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPortfolio();
  }, []);

  const previewTheme = useMemo(() => normalizeTheme(portfolio.theme), [portfolio.theme]);
  const contrastRatio = useMemo(
    () => getContrastRatio(previewTheme.backgroundColor, previewTheme.textColor),
    [previewTheme.backgroundColor, previewTheme.textColor],
  );

  const previewStyle = useMemo(
    () => ({
      backgroundColor: previewTheme.backgroundColor,
      color: previewTheme.textColor,
      fontFamily: previewTheme.fontFamily,
    }),
    [previewTheme],
  );

  const updateField = (key, value) => {
    setPortfolio((prev) => ({ ...prev, [key]: value }));
  };

  const updateSocial = (key, value) => {
    setPortfolio((prev) => ({
      ...prev,
      socialLinks: { ...prev.socialLinks, [key]: value },
    }));
  };

  const updateTheme = (key, value) => {
    setPortfolio((prev) => ({
      ...prev,
      theme: normalizeTheme({ ...prev.theme, [key]: value }),
    }));
  };

  const updateArrayEntry = (arrayKey, index, field, value) => {
    setPortfolio((prev) => {
      const next = [...prev[arrayKey]];
      next[index] = { ...next[index], [field]: value };
      return { ...prev, [arrayKey]: next };
    });
  };

  const addArrayEntry = (arrayKey, factory) => {
    setPortfolio((prev) => ({ ...prev, [arrayKey]: [...prev[arrayKey], factory()] }));
  };

  const removeArrayEntry = (arrayKey, index) => {
    setPortfolio((prev) => ({
      ...prev,
      [arrayKey]: prev[arrayKey].filter((_, itemIndex) => itemIndex !== index),
    }));
  };

  const uploadFile = async (file, onComplete) => {
    if (!file) {
      return;
    }

    if (!allowedImageTypes.has(file.type)) {
      toast.error("Only JPG, PNG, and WEBP files are allowed.");
      return;
    }

    if (file.size > maxUploadSize) {
      toast.error("File too large. Maximum size is 2MB.");
      return;
    }

    setUploading(true);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch("/api/upload", {
        method: "POST",
        body: formData,
        credentials: "include",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Upload failed");
      }

      onComplete(data.filePath);
      toast.success("Image uploaded");
    } catch (error) {
      toast.error(error.message);
    } finally {
      setUploading(false);
    }
  };

  const onSave = async () => {
    setSaving(true);

    try {
      const data = await apiRequest("/api/portfolio/me", {
        method: "PUT",
        body: JSON.stringify(getSafePayload(portfolio, skillsInput)),
      });

      const safePortfolio = normalizePortfolioTheme(data.portfolio);
      setPortfolio(safePortfolio);
      setSkillsInput((safePortfolio.skills || []).join(", "));
      toast.success("Portfolio updated");
    } catch (error) {
      toast.error(error.message);
    } finally {
      setSaving(false);
    }
  };

  const onLogout = async () => {
    try {
      await apiRequest("/api/auth/logout", { method: "POST" });
      toast.success("Logged out");
      router.push("/login");
      router.refresh();
    } catch (error) {
      toast.error(error.message);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[linear-gradient(150deg,#f8fafc,#ecfeff_40%,#f8fafc)] p-5">
        <div className="mx-auto grid max-w-[1500px] gap-4 md:grid-cols-[240px_1fr]">
          <Skeleton className="h-72" />
          <div className="space-y-4">
            <Skeleton className="h-56" />
            <Skeleton className="h-56" />
            <Skeleton className="h-56" />
          </div>
        </div>
      </div>
    );
  }

  const displaySkills = parseSkills(skillsInput).slice(0, 8);

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_15%_15%,#67e8f930,transparent_30%),linear-gradient(150deg,#f8fafc,#ecfeff_50%,#f8fafc)]">
      <div className="mx-auto grid w-full max-w-[1500px] gap-4 p-4 md:grid-cols-[240px_1fr] xl:grid-cols-[240px_1fr_360px]">
        <aside className="rounded-3xl border border-slate-200/80 bg-white/80 p-4 shadow-lg shadow-slate-900/5 backdrop-blur md:sticky md:top-4 md:h-[calc(100vh-2rem)]">
          <div className="space-y-5">
            <div>
              <p className="text-sm mb-5 font-semibold uppercase tracking-[0.16em] text-cyan-700">Portfolio Builder</p>
              <Link href={"/"} className="mt-1 text-xl font-semibold text-slate-900">Dashboard</Link>
            </div>
            <nav className="space-y-2 text-sm text-slate-700">
              <p className="rounded-lg bg-slate-100 px-3 py-2 font-medium">Edit Portfolio</p>
              <Link
                href={portfolio.username ? `/portfolio/${portfolio.username}` : "/dashboard"}
                className="block rounded-lg px-3 py-2 hover:bg-slate-100"
                target="_blank"
              >
                View Public Page
              </Link>
            </nav>
            <Button variant="secondary" onClick={onLogout} className="w-full">
              Logout
            </Button>
          </div>
        </aside>

        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
          <SectionCard title="Basic Profile" description="Core intro details shown at the top of your public portfolio.">
            <div className="grid gap-3 md:grid-cols-2">
              <Input label="Name" value={portfolio.name} onChange={(event) => updateField("name", event.target.value)} />
              <Input
                label="Username"
                value={portfolio.username}
                onChange={(event) => updateField("username", event.target.value.toLowerCase())}
              />
              <Input
                label="Title"
                value={portfolio.title}
                onChange={(event) => updateField("title", event.target.value)}
                className="md:col-span-2"
              />
              <TextArea
                label="Bio"
                value={portfolio.bio}
                onChange={(event) => updateField("bio", event.target.value)}
                className="md:col-span-2"
              />
              <div className="md:col-span-2">
                <label className="text-sm font-medium text-slate-700">Profile Image</label>
                <div className="mt-2 flex flex-wrap items-center gap-3">
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    onChange={(event) =>
                      uploadFile(event.target.files?.[0], (filePath) => updateField("profileImage", filePath))
                    }
                    className="block w-full max-w-xs text-sm text-slate-700 file:mr-4 file:rounded-lg file:border-0 file:bg-slate-900 file:px-3 file:py-2 file:text-sm file:font-semibold file:text-white"
                  />
                  {uploading ? <span className="text-xs text-slate-500">Uploading...</span> : null}
                </div>
              </div>
            </div>
          </SectionCard>

          <SectionCard title="Skills & Social" description="Show your technical strengths and primary online channels.">
            <div className="space-y-3">
              <Input
                label="Skills (comma-separated)"
                value={skillsInput}
                onChange={(event) => setSkillsInput(event.target.value)}
                placeholder="React, TypeScript, Node.js"
              />
              <div className="grid gap-3 md:grid-cols-2">
                <Input
                  label="GitHub"
                  value={portfolio.socialLinks.github}
                  onChange={(event) => updateSocial("github", event.target.value)}
                  placeholder="https://github.com/username"
                />
                <Input
                  label="LinkedIn"
                  value={portfolio.socialLinks.linkedin}
                  onChange={(event) => updateSocial("linkedin", event.target.value)}
                  placeholder="https://linkedin.com/in/username"
                />
                <Input
                  label="Twitter"
                  value={portfolio.socialLinks.twitter}
                  onChange={(event) => updateSocial("twitter", event.target.value)}
                  placeholder="https://x.com/username"
                />
                <Input
                  label="Website"
                  value={portfolio.socialLinks.website}
                  onChange={(event) => updateSocial("website", event.target.value)}
                  placeholder="https://your-site.com"
                />
              </div>
            </div>
          </SectionCard>

          <SectionCard
            title="Experience"
            description="Highlight recent roles and outcomes."
            right={
              <Button variant="secondary" onClick={() => addArrayEntry("experience", createExperience)}>
                Add
              </Button>
            }
          >
            <div className="space-y-4">
              {portfolio.experience.map((item, index) => (
                <div key={item.id || `exp-${index}`} className="rounded-2xl border border-slate-200 p-3">
                  <div className="mb-3 flex items-center justify-between">
                    <p className="text-sm font-semibold text-slate-900">Experience #{index + 1}</p>
                    <Button variant="danger" onClick={() => removeArrayEntry("experience", index)} className="px-3 py-1.5 text-xs">
                      Remove
                    </Button>
                  </div>
                  <div className="grid gap-3 md:grid-cols-2">
                    <Input
                      label="Company"
                      value={item.company}
                      onChange={(event) => updateArrayEntry("experience", index, "company", event.target.value)}
                    />
                    <Input
                      label="Role"
                      value={item.role}
                      onChange={(event) => updateArrayEntry("experience", index, "role", event.target.value)}
                    />
                    <Input
                      label="Start Date"
                      value={item.startDate}
                      onChange={(event) => updateArrayEntry("experience", index, "startDate", event.target.value)}
                      placeholder="Jan 2024"
                    />
                    <Input
                      label="End Date"
                      value={item.endDate}
                      onChange={(event) => updateArrayEntry("experience", index, "endDate", event.target.value)}
                      placeholder="Present"
                    />
                    <TextArea
                      label="Description"
                      value={item.description}
                      onChange={(event) => updateArrayEntry("experience", index, "description", event.target.value)}
                      className="md:col-span-2"
                    />
                  </div>
                </div>
              ))}
              {portfolio.experience.length === 0 ? (
                <EmptyState
                  title="No experience yet"
                  description="Add your recent roles to show career growth and impact."
                />
              ) : null}
            </div>
          </SectionCard>

          <SectionCard
            title="Projects"
            description="Feature work samples with media and links."
            right={
              <Button variant="secondary" onClick={() => addArrayEntry("projects", createProject)}>
                Add
              </Button>
            }
          >
            <div className="space-y-4">
              {portfolio.projects.map((item, index) => (
                <div key={item.id || `project-${index}`} className="rounded-2xl border border-slate-200 p-3">
                  <div className="mb-3 flex items-center justify-between">
                    <p className="text-sm font-semibold text-slate-900">Project #{index + 1}</p>
                    <Button variant="danger" onClick={() => removeArrayEntry("projects", index)} className="px-3 py-1.5 text-xs">
                      Remove
                    </Button>
                  </div>
                  <div className="grid gap-3 md:grid-cols-2">
                    <Input
                      label="Name"
                      value={item.name}
                      onChange={(event) => updateArrayEntry("projects", index, "name", event.target.value)}
                    />
                    <Input
                      label="Tech Stack (comma-separated)"
                      value={Array.isArray(item.techStack) ? item.techStack.join(", ") : item.techStack}
                      onChange={(event) => updateArrayEntry("projects", index, "techStack", event.target.value)}
                    />
                    <Input
                      label="Project URL"
                      value={item.projectUrl}
                      onChange={(event) => updateArrayEntry("projects", index, "projectUrl", event.target.value)}
                      className="md:col-span-2"
                    />
                    <Input
                      label="Repository URL"
                      value={item.repoUrl}
                      onChange={(event) => updateArrayEntry("projects", index, "repoUrl", event.target.value)}
                      className="md:col-span-2"
                    />
                    <TextArea
                      label="Description"
                      value={item.description}
                      onChange={(event) => updateArrayEntry("projects", index, "description", event.target.value)}
                      className="md:col-span-2"
                    />
                    <div className="md:col-span-2">
                      <label className="text-sm font-medium text-slate-700">Project Image</label>
                      <div className="mt-2 flex flex-wrap items-center gap-3">
                        <input
                          type="file"
                          accept="image/png,image/jpeg,image/webp"
                          onChange={(event) =>
                            uploadFile(event.target.files?.[0], (filePath) =>
                              updateArrayEntry("projects", index, "image", filePath),
                            )
                          }
                          className="block w-full max-w-xs text-sm text-slate-700 file:mr-4 file:rounded-lg file:border-0 file:bg-slate-900 file:px-3 file:py-2 file:text-sm file:font-semibold file:text-white"
                        />
                        {item.image ? <span className="text-xs text-slate-600">Uploaded</span> : null}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              {portfolio.projects.length === 0 ? (
                <EmptyState
                  title="No projects yet"
                  description="Add your top projects with context, links, and visuals."
                />
              ) : null}
            </div>
          </SectionCard>

          <SectionCard
            title="Education"
            description="Add degrees, certifications, or bootcamps."
            right={
              <Button variant="secondary" onClick={() => addArrayEntry("education", createEducation)}>
                Add
              </Button>
            }
          >
            <div className="space-y-4">
              {portfolio.education.map((item, index) => (
                <div key={item.id || `edu-${index}`} className="rounded-2xl border border-slate-200 p-3">
                  <div className="mb-3 flex items-center justify-between">
                    <p className="text-sm font-semibold text-slate-900">Education #{index + 1}</p>
                    <Button variant="danger" onClick={() => removeArrayEntry("education", index)} className="px-3 py-1.5 text-xs">
                      Remove
                    </Button>
                  </div>
                  <div className="grid gap-3 md:grid-cols-2">
                    <Input
                      label="School"
                      value={item.school}
                      onChange={(event) => updateArrayEntry("education", index, "school", event.target.value)}
                    />
                    <Input
                      label="Degree"
                      value={item.degree}
                      onChange={(event) => updateArrayEntry("education", index, "degree", event.target.value)}
                    />
                    <Input
                      label="Start Date"
                      value={item.startDate}
                      onChange={(event) => updateArrayEntry("education", index, "startDate", event.target.value)}
                      placeholder="2018"
                    />
                    <Input
                      label="End Date"
                      value={item.endDate}
                      onChange={(event) => updateArrayEntry("education", index, "endDate", event.target.value)}
                      placeholder="2022"
                    />
                    <TextArea
                      label="Description"
                      value={item.description}
                      onChange={(event) => updateArrayEntry("education", index, "description", event.target.value)}
                      className="md:col-span-2"
                    />
                  </div>
                </div>
              ))}
              {portfolio.education.length === 0 ? (
                <EmptyState
                  title="No education yet"
                  description="Add relevant education milestones to complete your profile."
                />
              ) : null}
            </div>
          </SectionCard>

          <SectionCard title="Theme" description="Colors automatically keep text readable for accessibility.">
            <div className="grid gap-3 md:grid-cols-2">
              <Input
                type="color"
                label="Background"
                value={portfolio.theme.backgroundColor}
                onChange={(event) => updateTheme("backgroundColor", event.target.value)}
              />
              <Input
                type="color"
                label="Text"
                value={portfolio.theme.textColor}
                onChange={(event) => updateTheme("textColor", event.target.value)}
              />
              <Input
                type="color"
                label="Accent"
                value={portfolio.theme.accentColor}
                onChange={(event) => updateTheme("accentColor", event.target.value)}
              />
              <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
                <span>Font Family</span>
                <select
                  value={portfolio.theme.fontFamily}
                  onChange={(event) => updateTheme("fontFamily", event.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-800 shadow-sm outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100"
                >
                  {fontOptions.map((font) => (
                    <option key={font} value={font}>
                      {font}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <p className="mt-3 text-xs text-slate-500">
              Contrast ratio: {contrastRatio.toFixed(2)} (target 4.50+ for body text)
            </p>
          </SectionCard>

          <div className="flex items-center justify-end gap-3">
            <Button
              variant="secondary"
              onClick={() => (portfolio.username ? router.push(`/portfolio/${portfolio.username}`) : null)}
            >
              Open Portfolio
            </Button>
            <Button onClick={onSave} disabled={saving || uploading}>
              {saving ? "Saving..." : "Save Changes"}
            </Button>
          </div>
        </motion.div>

        <aside className="hidden xl:block">
          <div className="sticky top-4 space-y-3 rounded-3xl border border-slate-200/80 bg-white/80 p-4 shadow-lg shadow-slate-900/5 backdrop-blur">
            <p className="text-sm font-semibold text-slate-900">Live Preview</p>
            <div style={previewStyle} className="overflow-hidden rounded-2xl p-4 shadow-inner shadow-black/20">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  {portfolio.profileImage ? (
                    <Image
                      src={portfolio.profileImage}
                      alt={portfolio.name || "Profile image"}
                      width={48}
                      height={48}
                      className="h-12 w-12 rounded-full object-cover"
                    />
                  ) : (
                    <div className="h-12 w-12 rounded-full bg-white/15" />
                  )}
                  <div>
                    <h3 className="text-lg font-semibold">{portfolio.name || "Your Name"}</h3>
                    <p style={{ color: previewTheme.accentColor }} className="text-sm font-medium">
                      {portfolio.title || "Your Role"}
                    </p>
                  </div>
                </div>
                <p className="text-sm leading-6 opacity-90">{portfolio.bio || "Your portfolio bio will appear here."}</p>
                <div className="flex flex-wrap gap-2">
                  {displaySkills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full bg-white/10 px-2.5 py-1 text-xs"
                      style={{ border: `1px solid ${previewTheme.accentColor}` }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
