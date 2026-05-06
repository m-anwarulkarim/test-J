import ServiceDetailsPage from "@/components/sheare/service-details-page";
import { featuredCreativeData } from "@/data/creative-design/featured-creative-data";
import { notFound } from "next/navigation";
type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function CreativeDesignDetailsPage({ params }: Props) {
  const { slug } = await params;

  const item = featuredCreativeData.find((service) => service.slug === slug);

  if (!item) {
    notFound();
  }

  // same data থেকে related items — current item বাদে
  const relatedPosts = featuredCreativeData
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
      backHref="/creative-design"
      backLabel="Back to Creative & Design"
      relatedPosts={relatedPosts}
    />
  );
}