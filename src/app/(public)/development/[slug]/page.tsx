import ServiceDetailsPage from "@/components/sheare/service-details-page";
import { featuredDevelopmentData } from "@/data/development/eatured-development-data";
import { notFound } from "next/navigation";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function DevelopmentDetailsPage({ params }: Props) {
  const { slug } = await params;

  const item = featuredDevelopmentData.find((service) => service.slug === slug);

  if (!item) {
    notFound();
  }

  const relatedPosts = featuredDevelopmentData
    .filter((p) => p.id !== item.id)
    .slice(0, 3)
    .map((p) => ({
      id: p.id,
      title: p.title,
      description: p.shortDescription,
      category: p.category,
      image: p.image,
      href: p.href,
    }));


  return (
    <ServiceDetailsPage
      item={item}
      backHref="/development"
      backLabel="Back to Development"
      relatedPosts={relatedPosts}
    />
  );
}
