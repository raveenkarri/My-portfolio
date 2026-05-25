import AuthForm from "@/components/auth/AuthForm";
import { redirect } from "next/navigation";
import { getServerAuthUserId } from "@/lib/server-auth";

export const metadata = {
  title: "Register | Portfolio Builder",
};

export default async function RegisterPage() {
  const userId = await getServerAuthUserId();

  if (userId) {
    redirect("/dashboard");
  }

  return <AuthForm mode="register" />;
}

