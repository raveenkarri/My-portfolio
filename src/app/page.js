import LandingPage from "@/components/landing/LandingPage";
import { getServerAuthUserId } from "@/lib/server-auth";

export default async function Home() {
  const userId = await getServerAuthUserId();
  return <LandingPage isAuthenticated={Boolean(userId)} />;
}

