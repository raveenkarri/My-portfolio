export default function TextArea({ label, className = "", ...props }) {
  return (
    <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
      {label ? <span>{label}</span> : null}
      <textarea
        className={`min-h-28 w-full resize-y rounded-xl border border-slate-200/90 bg-white/90 px-3 py-2.5 text-sm text-slate-800 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100 ${className}`}
        {...props}
      />
    </label>
  );
}

