"use client";

import { Toaster } from "react-hot-toast";

export default function ToastProvider() {
  return (
    <Toaster
      position="top-right"
      toastOptions={{
        style: {
          borderRadius: "14px",
          border: "1px solid rgba(148, 163, 184, 0.3)",
          background: "rgba(15, 23, 42, 0.92)",
          color: "#f8fafc",
          backdropFilter: "blur(12px)",
          boxShadow: "0 16px 40px rgba(2, 6, 23, 0.35)",
        },
      }}
    />
  );
}

