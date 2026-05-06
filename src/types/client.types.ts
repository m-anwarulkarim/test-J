export type TClientOption = {
  id: string;
  name: string;
  email?: string | null;
  phone?: string | null;
};

export type TGetAllUsersQuery = {
  searchTerm?: string;
  role?: "ADMIN" | "EMPLOYEE" | "CLIENT";
  isActive?: "true" | "false";
};

export type TUserListItem = {
  id: string;
  name: string;
  email?: string | null;
  phone?: string | null;
  role: "ADMIN" | "EMPLOYEE" | "CLIENT";
  image?: string | null;
  bio?: string | null;
  isActive: boolean;
  emailVerified: boolean;
  createdAt?: string;
  updatedAt?: string;
};

export type TUserListResponse = {
  success: boolean;
  statusCode?: number;
  message: string;
  data: TUserListItem[];
};
