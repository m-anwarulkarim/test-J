import FeaturedDevelopmentSection from "@/data/development/featured-development-section";
import DigitalMarketingPage from "../digital-marketing/page";
import CreativePage from "../creative-design/page";
import SEOPage from "../seo/page";
import WordPressPage from "../wordpress/page";

export default function ServicesPage() {
  return (
    <main className="bg-background">
      <FeaturedDevelopmentSection />
      <DigitalMarketingPage />
      <CreativePage />
      <SEOPage />
      <WordPressPage />
    </main>
  );
}
