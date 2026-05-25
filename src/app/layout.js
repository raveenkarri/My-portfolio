import "./globals.css";
import ToastProvider from "@/components/providers/ToastProvider";

export const metadata = {
  title: "Portfolio Builder | SaaS Portfolio Platform",
  description:
    "Create and manage a custom developer portfolio with secure auth, media uploads, theme controls, and public username URLs.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased">
        {children}
        <ToastProvider />
      </body>
    </html>
  );
}
