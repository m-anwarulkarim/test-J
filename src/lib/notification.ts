import type { TNotification } from "@/types/notification.types";

export const getNotificationTypeLabel = (type: string) => {
  switch (type) {
    case "NEW_MESSAGE":
      return "New Message";
    case "NEW_OFFER":
      return "New Offer";
    case "OFFER_ACCEPTED":
      return "Offer Accepted";
    case "OFFER_REJECTED":
      return "Offer Rejected";
    case "PROJECT_ASSIGNED":
      return "Project Assigned";
    case "PROJECT_STATUS_CHANGED":
      return "Project Status Changed";
    case "PROJECT_UPDATE":
      return "Project Update";
    default:
      return type;
  }
};

export const getNotificationLink = (notification: TNotification) => {
  if (notification.project?.id) {
    return `/projects/${notification.project.id}`;
  }

  if (notification.offer?.id) {
    return `/offers/${notification.offer.id}`;
  }

  return "/notifications";
};

export const formatNotificationDate = (dateString: string) => {
  const date = new Date(dateString);

  return new Intl.DateTimeFormat("en-BD", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
};

export const getNotificationToastMessage = (notification: TNotification) => {
  if (notification.body?.trim()) {
    return notification.body;
  }

  return notification.title;
};
