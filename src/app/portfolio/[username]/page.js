import { notFound } from "next/navigation";
import PublicPortfolioView from "@/components/portfolio/PublicPortfolioView";
import { getPortfolioByUsername } from "@/services/portfolio-service";

export async function generateMetadata({ params }) {
  const { username } = await params;
  const portfolio = await getPortfolioByUsername(username);

  if (!portfolio) {
    return {
      title: "Portfolio not found",
      description: "This portfolio does not exist.",
    };
  }

  return {
    title: `${portfolio.name} | Portfolio`,
    description: portfolio.bio,
    openGraph: {
      title: `${portfolio.name} | Portfolio`,
      description: portfolio.bio,
      images: portfolio.profileImage ? [portfolio.profileImage] : [],
    },
  };
}

export default async function PublicPortfolioPage({ params }) {
  const { username } = await params;
  const portfolio = await getPortfolioByUsername(username);

  if (!portfolio) {
    notFound();
  }

  return <PublicPortfolioView portfolio={portfolio} />;
}

