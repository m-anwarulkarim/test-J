export type TMessageSenderType = "ADMIN" | "EMPLOYEE" | "CLIENT";

export type TMessageType = "TEXT" | "ISSUE" | "UPDATE" | "FEEDBACK" | "SYSTEM";

export type TConversationType = "ADMIN_CLIENT" | "ADMIN_EMPLOYEE" | "DIRECT";

export type TMessageSender = {
  id: string;
  name: string;
  role: TMessageSenderType;
  image?: string | null;
};

export type TMessageProject = {
  id: string;
  projectId: string;
  title: string;
  clientId: string;
  assignedEmployeeId: string | null;
  assignedByAdminId: string | null;
};

export type TMessageAttachment = {
  id: string;
  type: "IMAGE" | "FILE" | "LINK";
  url: string;
  uploadedById?: string | null;
  createdAt: string;
  messageId?: string | null;
  projectId?: string | null;
  offerId?: string | null;
  projectUpdateId?: string | null;
};

export type TMessage = {
  id: string;
  projectId: string;
  senderId: string;
  senderType: TMessageSenderType;
  conversationType: TConversationType;
  type: TMessageType;
  text: string;
  isRead: boolean;
  createdAt: string;
  sender: TMessageSender;
  attachments: TMessageAttachment[];
  project: TMessageProject;
};

export type TCreateMessagePayload = {
  projectId: string;
  conversationType: TConversationType;
  text: string;
  type?: TMessageType;
};

export type TGetMessagesQuery = {
  projectId: string;
  conversationType: TConversationType;
  userId?: string;
};

export type TMessageReadEvent = {
  messageId: string;
  isRead: boolean;
  projectId: string;
  conversationType: TConversationType;
  readByUserId: string;
};

export type TApiResponse<T> = {
  success: boolean;
  message: string;
  data: T;
};

// নতুন type
export type TCreateDirectMessagePayload = {
  text: string;
  receiverId: string;
};
