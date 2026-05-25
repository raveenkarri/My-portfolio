import AuthForm from "@/components/auth/AuthForm";
import { redirect } from "next/navigation";
import { getServerAuthUserId } from "@/lib/server-auth";

export const metadata = {
  title: "Sign In | Portfolio Builder",
};

export default async function LoginPage() {
  const userId = await getServerAuthUserId();

  if (userId) {
    redirect("/dashboard");
  }

  return <AuthForm mode="login" />;
}

