import { redirect } from "next/navigation";
import DashboardEditor from "@/components/dashboard/DashboardEditor";
import { getServerAuthUserId } from "@/lib/server-auth";

export const metadata = {
  title: "Dashboard | Portfolio Builder",
};

export default async function DashboardPage() {
  const userId = await getServerAuthUserId();

  if (!userId) {
    redirect("/login");
  }

  return <DashboardEditor />;
}

