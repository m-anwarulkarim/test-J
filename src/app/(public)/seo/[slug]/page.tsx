import ServiceDetailsPage from "@/components/sheare/service-details-page";
import { featuredSeoData } from "@/data/SEO/featured-seo-data";
import { notFound } from "next/navigation";
type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function SeoDetailsPage({ params }: Props) {
  const { slug } = await params;

  const item = featuredSeoData.find((service) => service.slug === slug);

  if (!item) {
    notFound();
  }
  const relatedPosts = featuredSeoData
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
    item={item} backHref="/seo"
    backLabel="Back to SEO"
    relatedPosts={relatedPosts} />
  );
}
