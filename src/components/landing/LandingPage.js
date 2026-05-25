"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const features = [
  {
    title: "Built for creators",
    text: "Craft a polished developer portfolio with real project depth, social proof, and a custom public URL.",
  },
  {
    title: "Theme control",
    text: "Tune background, typography tone, and accent style so your personal brand feels intentional.",
  },
  {
    title: "Fast iteration",
    text: "Edit content in a SaaS-style dashboard and publish updates instantly without touching deployment settings.",
  },
];

export default function LandingPage({ isAuthenticated = false }) {
  const primaryHref = isAuthenticated ? "/dashboard" : "/register";
  const primaryLabel = isAuthenticated ? "Go to dashboard" : "Start building";
  const headerActionHref = isAuthenticated ? "/dashboard" : "/register";
  const headerActionLabel = isAuthenticated ? "Dashboard" : "Get started";

  return (
    <div className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_20%,#06b6d433,transparent_40%),radial-gradient(circle_at_80%_10%,#0f172a22,transparent_30%),linear-gradient(120deg,#f8fafc_20%,#ecfeff_60%,#f8fafc_100%)]" />
      <main className="mx-auto flex w-full max-w-6xl flex-col gap-20 px-6 pb-20 pt-10 md:px-10">
        <header className="flex items-center justify-between">
          <Link href="/" className="text-lg font-bold tracking-tight text-slate-900">
            Portfolio Builder
          </Link>
          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="rounded-xl px-4 py-2 text-sm font-semibold text-slate-700 transition-transform duration-200 hover:-translate-y-0.5 hover:bg-white active:scale-[0.99]"
            >
              Sign in
            </Link>
            <Link
              href={headerActionHref}
              className="rounded-xl bg-slate-400 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-slate-900/20 transition-transform duration-200 hover:-translate-y-0.5 hover:bg-slate-400 active:scale-[0.99]"
            >
              {headerActionLabel}
            </Link>
          </div>
        </header>

        <section className="grid items-center gap-10 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="space-y-7"
          >
            <span className="inline-flex rounded-full border border-cyan-200 bg-cyan-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-cyan-700">
              SaaS-Style Portfolio Platform
            </span>
            <h1 className="text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
              Build a portfolio that feels premium and converts opportunities.
            </h1>
            <p className="max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
              Launch a personalized portfolio with secure auth, project media uploads, custom themes, and a public profile URL under your username.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href={primaryHref}
                className="rounded-xl bg-cyan-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-500/25 transition-transform duration-200 hover:-translate-y-0.5 hover:bg-cyan-400 active:scale-[0.99]"
              >
                {primaryLabel}
              </Link>
              <Link
                href="/portfolio/demo"
                className="rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 shadow-sm transition-transform duration-200 hover:-translate-y-0.5 hover:bg-slate-50 active:scale-[0.99]"
              >
                View demo route
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="rounded-3xl border border-slate-200 bg-white/90 p-6 shadow-2xl shadow-slate-900/10 backdrop-blur"
          >
            <div className="space-y-4">
              <div className="h-10 w-2/3 rounded-lg bg-slate-100" />
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="h-24 rounded-lg bg-cyan-50" />
                <div className="h-24 rounded-lg bg-slate-100" />
                <div className="h-24 rounded-lg bg-slate-100" />
                <div className="h-24 rounded-lg bg-cyan-50" />
              </div>
              <div className="h-11 w-full rounded-xl bg-slate-400" />
            </div>
          </motion.div>
        </section>

        <section className="grid gap-5 md:grid-cols-3">
          {features.map((feature, index) => (
            <motion.article
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow duration-300 hover:shadow-lg hover:shadow-slate-900/10"
            >
              <h2 className="text-lg font-semibold text-slate-900">{feature.title}</h2>
              <p className="mt-3 text-sm leading-6 text-slate-600">{feature.text}</p>
            </motion.article>
          ))}
        </section>
      </main>
    </div>
  );
}
