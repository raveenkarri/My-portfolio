"use client";

import { motion } from "framer-motion";

export default function Button({
  children,
  type = "button",
  variant = "primary",
  className = "",
  ...props
}) {
  const variants = {
    primary:
      "bg-slate-900 text-white shadow-lg shadow-slate-900/20 hover:bg-slate-800 focus-visible:ring-slate-400",
    secondary:
      "border border-slate-200 bg-white/90 text-slate-900 hover:bg-white focus-visible:ring-cyan-300",
    danger: "bg-rose-600 text-white shadow-lg shadow-rose-500/30 hover:bg-rose-500 focus-visible:ring-rose-300",
  };

  const isDisabled = Boolean(props.disabled);

  return (
    <motion.button
      type={type}
      whileHover={isDisabled ? undefined : { y: -1, scale: 1.01 }}
      whileTap={isDisabled ? undefined : { scale: 0.985 }}
      className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 disabled:cursor-not-allowed disabled:opacity-60 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
}
