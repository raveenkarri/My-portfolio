"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useState } from "react";
import toast from "react-hot-toast";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { apiRequest } from "@/lib/client-api";

export default function AuthForm({ mode = "login" }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formError, setFormError] = useState("");
  const [form, setForm] = useState({
    name: "",
    username: "",
    email: "",
    password: "",
  });

  const isRegister = mode === "register";

  const onChange = (event) => {
    const { name, value } = event.target;
    setFormError("");
    setForm((prev) => ({ ...prev, [name]: name === "username" ? value.toLowerCase() : value }));
  };

  const validate = () => {
    if (!form.email || !form.password) {
      return "Email and password are required.";
    }

    if (isRegister) {
      if (!form.name || form.name.trim().length < 2) {
        return "Please enter your full name.";
      }

      if (!/^[a-z0-9_-]{3,24}$/.test(form.username)) {
        return "Username must be 3-24 chars with lowercase letters, numbers, _ or -.";
      }

      if (form.password.length < 8) {
        return "Password must be at least 8 characters.";
      }
    }

    return "";
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    const validationError = validate();

    if (validationError) {
      setFormError(validationError);
      toast.error(validationError);
      return;
    }

    setLoading(true);

    try {
      const endpoint = isRegister ? "/api/auth/register" : "/api/auth/login";
      const payload = isRegister
        ? {
            name: form.name,
            username: form.username,
            email: form.email,
            password: form.password,
          }
        : {
            email: form.email,
            password: form.password,
          };

      await apiRequest(endpoint, {
        method: "POST",
        body: JSON.stringify(payload),
      });

      toast.success(isRegister ? "Account created" : "Welcome back");
      router.push("/dashboard");
      router.refresh();
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-10">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(140deg,#ecfeff_0%,#f8fafc_35%,#f1f5f9_100%)]" />
      <motion.form
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        onSubmit={onSubmit}
        className="w-full max-w-md space-y-6 rounded-3xl border border-slate-200 bg-white p-7 shadow-2xl shadow-slate-900/10"
      >
        <div className="space-y-2">
          <h1 className="text-2xl font-semibold text-slate-900">{isRegister ? "Create account" : "Welcome back"}</h1>
          <p className="text-sm text-slate-600">
            {isRegister
              ? "Start building a polished public portfolio in minutes."
              : "Sign in to manage your portfolio dashboard."}
          </p>
        </div>

        <div className="space-y-4">
          {isRegister ? (
            <>
              <Input label="Full Name" name="name" value={form.name} onChange={onChange} placeholder="Ada Lovelace" required />
              <Input
                label="Username"
                name="username"
                value={form.username}
                onChange={onChange}
                placeholder="ada_lovelace"
                required
              />
            </>
          ) : null}

          <Input label="Email" type="email" name="email" value={form.email} onChange={onChange} placeholder="you@domain.com" required />
          <Input
            label="Password"
            type="password"
            name="password"
            value={form.password}
            onChange={onChange}
            placeholder="Minimum 8 characters"
            required
          />
        </div>
        {formError ? <p className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-700">{formError}</p> : null}

        <Button type="submit" className="w-full" disabled={loading}>
          {loading ? "Please wait..." : isRegister ? "Create account" : "Sign in"}
        </Button>

        <p className="text-center text-sm text-slate-600">
          {isRegister ? "Already have an account?" : "Need an account?"}{" "}
          <Link href={isRegister ? "/login" : "/register"} className="font-semibold text-cyan-700 hover:text-cyan-600">
            {isRegister ? "Sign in" : "Register"}
          </Link>
        </p>
      </motion.form>
    </main>
  );
}

