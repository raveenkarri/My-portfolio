import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-slate-950 p-6 text-slate-100">
      <div className="space-y-4 text-center">
        <p className="text-cyan-400">404</p>
        <h1 className="text-3xl font-semibold">Portfolio not found</h1>
        <p className="text-sm text-slate-400">This username does not exist yet or the page was removed.</p>
        <Link href="/" className="inline-flex rounded-xl bg-white px-4 py-2 text-sm font-semibold text-slate-900 hover:bg-slate-200">
          Back home
        </Link>
      </div>
    </main>
  );
}

