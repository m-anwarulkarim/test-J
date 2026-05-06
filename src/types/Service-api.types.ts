export type TServiceFeature = {
  id: string;
  serviceId: string;
  text: string;
  sortOrder: number;
};

export type TPackageFeature = {
  id: string;
  packageId: string;
  text: string;
  sortOrder: number;
};

export type TServicePackage = {
  id: string;
  serviceId: string;
  name: string;
  price: string;
  description: string;
  deliveryDays: number;
  revisions: number;
  sortOrder: number;
  features: TPackageFeature[];
};

export type TServiceRelatedPost = {
  id: string;
  serviceId: string;
  title: string;
  description: string;
  category: string;
  image: string;
  href: string;
  sortOrder: number;
};

export type TServiceFeaturedItem = {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  category: string;
  image: string;
  rating: number | null;
  reviews: number | null;
};

export type TService = {
  id: string;
  slug: string;
  title: string;
  description: string;
  longDescription: string | null;
  icon: string | null;
  image: string | null;
  tag: string | null;
  projects: string | null;
  isActive: boolean;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
  features: TServiceFeature[];
  packages: TServicePackage[];
  relatedPosts: TServiceRelatedPost[];
  featuredItems?: TServiceFeaturedItem[];
  _count?: {
    featuredItems: number;
  };
};

export type TCreateServicePayload = {
  slug: string;
  title: string;
  description: string;
  longDescription?: string;
  icon?: string;
  image?: string;
  tag?: string;
  projects?: string;
  isActive?: boolean;
  sortOrder?: number;
  features?: { text: string; sortOrder?: number }[];
  packages?: {
    name: string;
    price: number;
    description: string;
    deliveryDays: number;
    revisions: number;
    sortOrder?: number;
    features?: { text: string; sortOrder?: number }[];
  }[];
  relatedPosts?: {
    title: string;
    description: string;
    category: string;
    image: string;
    href: string;
    sortOrder?: number;
  }[];
};

export type TUpdateServicePayload = Partial<TCreateServicePayload>;

export type TApiResponse<T> = {
  success: boolean;
  message: string;
  data: T;
};