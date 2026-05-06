export type TProjectStatus =
  | "NEW"
  | "UNDER_REVIEW"
  | "ASSIGNED"
  | "IN_PROGRESS"
  | "WAITING_FOR_CLIENT"
  | "REVIEW"
  | "COMPLETED"
  | "ON_HOLD"
  | "CANCELLED";

export type TProjectUser = {
  id: string;
  name: string;
  email?: string | null;
  phone?: string | null;
  role?: string | null;
  image?: string | null;
};

export type TOffer = {
  id: string;
  offerId: string;
  title: string;
  description?: string;
  price?: string | number | null;
  deliveryDays?: number;
  revisions?: number | null;
  note?: string | null;
  status?: string;
  expiresAt?: string | null;
  createdAt?: string;
};

export type TAttachment = {
  id: string;
  type: "IMAGE" | "FILE" | "LINK";
  url: string;
  createdAt?: string;
};

export type TNotification = {
  id: string;
  title: string;
  body?: string | null;
  type?: string;
  isRead?: boolean;
  createdAt?: string;
};

export type TProjectUpdate = {
  id: string;
  projectId?: string;
  userId?: string;
  progress?: number | null;
  note: string;
  issue?: string | null;
  createdAt?: string;
  user?: TProjectUser;
  attachments?: TAttachment[];
};

export type TProjectCounts = {
  messages?: number;
  updates?: number;
  attachments?: number;
  notifications?: number;
};

export type TProject = {
  id: string;
  projectId: string;
  title: string;
  description: string;
  serviceCategory?: string;
  budget?: string | number | null;
  deadline?: string | null;
  status: TProjectStatus;
  clientId: string;
  assignedEmployeeId?: string | null;
  assignedByAdminId?: string | null;
  offerId?: string | null;
  createdAt?: string;
  updatedAt?: string;

  client?: TProjectUser;
  assignedEmployee?: TProjectUser | null;
  assignedByAdmin?: TProjectUser | null;
  offer?: TOffer | null;

  attachments?: TAttachment[];
  notifications?: TNotification[];
  updates?: TProjectUpdate[];
  messages?: unknown[];

  _count?: TProjectCounts;
};

export type TGetProjectsQuery = {
  searchTerm?: string;
  status?: TProjectStatus;
};

export type TAssignEmployeePayload = {
  assignedEmployeeId: string;
};

export type TChangeProjectStatusPayload = {
  status: TProjectStatus;
};

export type TApiResponse<T> = {
  success: boolean;
  statusCode?: number;
  message: string;
  data: T;
};
