import AuthForm from "@/components/auth/AuthForm";

export const metadata = {
  title: "Sign In | Portfolio Builder",
};

export default function LoginPage() {
  return <AuthForm mode="login" />;
}

