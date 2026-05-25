"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { normalizeTheme } from "@/utils/theme";

function Section({ title, children }) {
  return (
    <section className="rounded-3xl border border-white/15 bg-white/10 p-5 backdrop-blur sm:p-6">
      <h2 className="text-lg font-semibold tracking-tight">{title}</h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

export default function PublicPortfolioView({ portfolio }) {
  const theme = normalizeTheme(portfolio.theme);
  const themeStyle = {
    backgroundColor: theme.backgroundColor,
    color: theme.textColor,
    fontFamily: theme.fontFamily,
  };

  return (
    <main style={themeStyle} className="min-h-screen">
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <motion.header
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="rounded-3xl border border-white/15 bg-white/10 p-6 shadow-2xl shadow-black/20 backdrop-blur"
        >
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              {portfolio.profileImage ? (
                <Image
                  src={portfolio.profileImage}
                  alt={portfolio.name}
                  width={72}
                  height={72}
                  className="rounded-2xl border border-white/20 object-cover"
                />
              ) : (
                <div className="h-[72px] w-[72px] rounded-2xl border border-white/20 bg-white/10" />
              )}
              <div>
                <h1 className="text-3xl font-semibold tracking-tight">{portfolio.name}</h1>
                <p className="mt-1 text-sm font-medium" style={{ color: theme.accentColor }}>
                  {portfolio.title}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2 text-sm">
              {portfolio.socialLinks.github ? (
                <Link
                  href={portfolio.socialLinks.github}
                  target="_blank"
                  className="rounded-full border border-white/20 px-3 py-1.5 transition-transform duration-200 hover:-translate-y-0.5 hover:bg-white/10 active:scale-[0.99]"
                >
                  GitHub
                </Link>
              ) : null}
              {portfolio.socialLinks.linkedin ? (
                <Link
                  href={portfolio.socialLinks.linkedin}
                  target="_blank"
                  className="rounded-full border border-white/20 px-3 py-1.5 transition-transform duration-200 hover:-translate-y-0.5 hover:bg-white/10 active:scale-[0.99]"
                >
                  LinkedIn
                </Link>
              ) : null}
              {portfolio.socialLinks.website ? (
                <Link
                  href={portfolio.socialLinks.website}
                  target="_blank"
                  className="rounded-full border border-white/20 px-3 py-1.5 transition-transform duration-200 hover:-translate-y-0.5 hover:bg-white/10 active:scale-[0.99]"
                >
                  Website
                </Link>
              ) : null}
            </div>
          </div>
          <p className="mt-5 max-w-3xl text-sm leading-7 opacity-90 sm:text-base">{portfolio.bio}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {portfolio.skills.map((skill) => (
              <span
                key={skill}
                className="rounded-full px-3 py-1 text-xs font-medium"
                style={{ border: `1px solid ${theme.accentColor}`, color: theme.accentColor }}
              >
                {skill}
              </span>
            ))}
          </div>
        </motion.header>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="space-y-6"
          >
            <Section title="Experience">
              <div className="space-y-4">
                {portfolio.experience.length === 0 ? <p className="text-sm opacity-70">No experience added yet.</p> : null}
                {portfolio.experience.map((item) => (
                  <article key={item.id} className="space-y-1 border-l-2 border-white/25 pl-4">
                    <h3 className="text-sm font-semibold">{item.role}</h3>
                    <p className="text-sm opacity-90">{item.company}</p>
                    <p className="text-xs opacity-70">
                      {item.startDate} - {item.endDate || "Present"}
                    </p>
                    {item.description ? <p className="pt-1 text-sm opacity-85">{item.description}</p> : null}
                  </article>
                ))}
              </div>
            </Section>

            <Section title="Education">
              <div className="space-y-4">
                {portfolio.education.length === 0 ? <p className="text-sm opacity-70">No education added yet.</p> : null}
                {portfolio.education.map((item) => (
                  <article key={item.id} className="space-y-1 border-l-2 border-white/25 pl-4">
                    <h3 className="text-sm font-semibold">{item.degree}</h3>
                    <p className="text-sm opacity-90">{item.school}</p>
                    <p className="text-xs opacity-70">
                      {item.startDate} - {item.endDate || "Present"}
                    </p>
                    {item.description ? <p className="pt-1 text-sm opacity-85">{item.description}</p> : null}
                  </article>
                ))}
              </div>
            </Section>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.05 }}
          >
            <Section title="Projects">
              <div className="space-y-4">
                {portfolio.projects.length === 0 ? <p className="text-sm opacity-70">No projects added yet.</p> : null}
                {portfolio.projects.map((project) => (
                  <article key={project.id} className="rounded-2xl border border-white/15 bg-black/10 p-3">
                    {project.image ? (
                      <Image
                        src={project.image}
                        alt={project.name}
                        width={600}
                        height={320}
                        className="h-44 w-full rounded-lg border border-white/10 object-cover"
                      />
                    ) : null}
                    <h3 className="mt-3 text-base font-semibold">{project.name}</h3>
                    {project.description ? <p className="mt-1 text-sm opacity-85">{project.description}</p> : null}
                    {project.techStack?.length ? <p className="mt-2 text-xs opacity-70">{project.techStack.join(" • ")}</p> : null}
                    <div className="mt-3 flex flex-wrap gap-2 text-xs">
                      {project.projectUrl ? (
                        <Link
                          href={project.projectUrl}
                          target="_blank"
                          className="rounded-full border border-white/20 px-2.5 py-1 transition-transform duration-200 hover:-translate-y-0.5 hover:bg-white/10 active:scale-[0.99]"
                        >
                          Live
                        </Link>
                      ) : null}
                      {project.repoUrl ? (
                        <Link
                          href={project.repoUrl}
                          target="_blank"
                          className="rounded-full border border-white/20 px-2.5 py-1 transition-transform duration-200 hover:-translate-y-0.5 hover:bg-white/10 active:scale-[0.99]"
                        >
                          Source
                        </Link>
                      ) : null}
                    </div>
                  </article>
                ))}
              </div>
            </Section>
          </motion.div>
        </div>
      </div>
    </main>
  );
}
