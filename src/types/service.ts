
export type TPackage = {
  name: string;
  price: number;
  description: string;
  deliveryDays: number;
  revisions: number;
  features: string[];
};

export type ServiceDetailItem = {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  longDescription?: string; // optional long description for detailed page
  category: string;
  image: string;
  images?: string[]; // multiple images for gallery
  href: string;
  overview: string;
  challenge: string;
  solution: string;
  result: string;
  features: string[];
  technologies: string[];
  rating?: number;
  reviews?: number;
  packages?: TPackage[];
};

export type FeaturedWordPressCardItem = Omit<
  ServiceDetailItem,
  "overview" | "challenge" | "solution" | "result" | "features" | "technologies"
>;
