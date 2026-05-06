import type {
  TApiResponse,
  TAttachment,
  TProject,
  TProjectUser,
} from "./project.types";

export type TCreateProjectUpdatePayload = {
  projectId: string;
  note: string;
  progress?: number;
  issue?: string;
};

export type TGetProjectUpdatesQuery = {
  projectId?: string;
};

export type TProjectUpdate = {
  id: string;
  projectId: string;
  userId: string;
  progress?: number | null;
  note: string;
  issue?: string | null;
  createdAt?: string;
  user?: TProjectUser;
  project?: Pick<TProject, "id" | "projectId" | "title" | "status">;
  attachments?: TAttachment[];
};

export type TProjectUpdateApiResponse = TApiResponse<TProjectUpdate>;
export type TProjectUpdatesApiResponse = TApiResponse<TProjectUpdate[]>;
