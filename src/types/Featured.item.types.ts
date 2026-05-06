export type TFeaturedItemFeature = {
  id: string;
  featuredItemId: string;
  text: string;
  sortOrder: number;
};

export type TFeaturedItemTech = {
  id: string;
  featuredItemId: string;
  name: string;
};

export type TFeaturedItemPackageFeature = {
  id: string;
  packageId: string;
  text: string;
  sortOrder: number;
};

export type TFeaturedItemPackage = {
  id: string;
  featuredItemId: string;
  name: string;
  price: string;
  description: string;
  deliveryDays: number;
  revisions: number;
  sortOrder: number;
  features: TFeaturedItemPackageFeature[];
};

export type TFeaturedItemImage = {
  id: string;
  featuredItemId: string;
  url: string;
  sortOrder: number;
};

export type TFeaturedItemService = {
  id: string;
  slug: string;
  title: string;
};

export type TFeaturedItem = {
  id: string;
  slug: string;
  serviceId: string | null;
  title: string;
  shortDescription: string;
  description: string;
  longDescription: string | null;
  category: string;
  image: string;
  overview: string;
  challenge: string;
  solution: string;
  result: string;
  rating: number | null;
  reviews: number | null;
  isActive: boolean;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
  service: TFeaturedItemService | null;
  features: TFeaturedItemFeature[];
  technologies: TFeaturedItemTech[];
  packages: TFeaturedItemPackage[];
  images: TFeaturedItemImage[];
};

export type TCreateFeaturedItemPayload = {
  slug: string;
  serviceId?: string;
  title: string;
  shortDescription: string;
  description: string;
  longDescription?: string;
  category: string;
  image: string;
  overview: string;
  challenge: string;
  solution: string;
  result: string;
  rating?: number;
  reviews?: number;
  isActive?: boolean;
  sortOrder?: number;
  features?: { text: string; sortOrder?: number }[];
  technologies?: { name: string }[];
  packages?: {
    name: string;
    price: number;
    description: string;
    deliveryDays: number;
    revisions: number;
    sortOrder?: number;
    features?: { text: string; sortOrder?: number }[];
  }[];
  images?: { url: string; sortOrder?: number }[];
};

export type TUpdateFeaturedItemPayload = Partial<TCreateFeaturedItemPayload>;

export type TApiResponse<T> = {
  success: boolean;
  message: string;
  data: T;
};