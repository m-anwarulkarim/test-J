import ServiceDetailsPage from "@/components/sheare/service-details-page";
import { featuredDigitalMarketingData } from "@/data/digital-marketing/featured-digital-marketing-data";
import { notFound } from "next/navigation";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function DigitalMarketingDetailsPage({ params }: Props) {
  const { slug } = await params;

  const item = featuredDigitalMarketingData.find(
    (service) => service.slug === slug,
  );

  if (!item) {
    notFound();
  }

  const relatedPosts = featuredDigitalMarketingData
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
      backHref="/digital-marketing"
      backLabel="Back to Digital Marketing"
      relatedPosts={relatedPosts}
    />
  );
}
