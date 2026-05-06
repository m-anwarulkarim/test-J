import ServiceDetailsPage from "@/components/sheare/service-details-page";
import { featuredWordPressData } from "@/data/wordpress/featured-wordpress-data";
import { notFound } from "next/navigation";
type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function WordPressDetailsPage({ params }: Props) {
  const { slug } = await params;

  const item = featuredWordPressData.find((service) => service.slug === slug);

  if (!item) {
    notFound();
  }

  const relatedPosts = featuredWordPressData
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
      backHref="/wordpress"
      backLabel="Back to WordPress"
      relatedPosts={relatedPosts}
    />
  );
}
