"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { AttachmentAction } from "@/actions/attachment.action";
import type {
  TAttachment,
  TAttachmentRelationPayload,
} from "@/types/attachment.types";

type TUseAttachmentsReturn = {
  attachments: TAttachment[];
  loading: boolean;
  uploading: boolean;
  deleting: boolean;
  error: string;
  refetchAttachments: () => Promise<void>;
  uploadAttachment: (file: File) => Promise<{
    success: boolean;
    message: string;
    data?: TAttachment | null;
  }>;
  deleteAttachment: (attachmentId: string) => Promise<{
    success: boolean;
    message: string;
  }>;
};

const hasValidRelation = (relation: TAttachmentRelationPayload) => {
  return Boolean(
    relation.messageId ||
    relation.projectId ||
    relation.offerId ||
    relation.projectUpdateId,
  );
};

export const useAttachments = (
  relation: TAttachmentRelationPayload = {},
): TUseAttachmentsReturn => {
  const [attachments, setAttachments] = useState<TAttachment[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");

  const sortAttachments = useCallback((items: TAttachment[]) => {
    return [...items].sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );
  }, []);

  const refetchAttachments = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      if (!hasValidRelation(relation)) {
        setAttachments([]);
        return;
      }

      const result = await AttachmentAction.getAttachmentsAction(relation);

      if (!result.success) {
        throw new Error(result.message || "Failed to fetch attachments");
      }

      setAttachments(sortAttachments(result.data || []));
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to fetch attachments",
      );
    } finally {
      setLoading(false);
    }
  }, [
    relation.messageId,
    relation.projectId,
    relation.offerId,
    relation.projectUpdateId,
    sortAttachments,
  ]);

  useEffect(() => {
    refetchAttachments();
  }, [refetchAttachments]);

  const uploadAttachment = useCallback(
    async (file: File) => {
      try {
        if (!hasValidRelation(relation)) {
          throw new Error("A valid relation id is required");
        }

        setUploading(true);
        setError("");

        const result = await AttachmentAction.uploadAttachmentAction({
          ...relation,
          file,
        });

        if (!result.success || !result.data) {
          throw new Error(result.message || "Failed to upload attachment");
        }

        const uploadedAttachment = result.data;

        setAttachments((prev) => {
          const exists = prev.some((item) => item.id === uploadedAttachment.id);
          if (exists) return prev;
          return sortAttachments([uploadedAttachment, ...prev]);
        });

        return {
          success: true,
          message: result.message || "Attachment uploaded successfully",
          data: uploadedAttachment,
        };
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "Failed to upload attachment";

        setError(message);

        return {
          success: false,
          message,
          data: null,
        };
      } finally {
        setUploading(false);
      }
    },
    [
      relation.messageId,
      relation.projectId,
      relation.offerId,
      relation.projectUpdateId,
      sortAttachments,
    ],
  );

  const deleteAttachment = useCallback(async (attachmentId: string) => {
    try {
      setDeleting(true);
      setError("");

      const result =
        await AttachmentAction.deleteAttachmentAction(attachmentId);

      if (!result.success) {
        throw new Error(result.message || "Failed to delete attachment");
      }

      setAttachments((prev) => prev.filter((item) => item.id !== attachmentId));

      return {
        success: true,
        message: result.message || "Attachment deleted successfully",
      };
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Failed to delete attachment";

      setError(message);

      return {
        success: false,
        message,
      };
    } finally {
      setDeleting(false);
    }
  }, []);

  return useMemo(
    () => ({
      attachments,
      loading,
      uploading,
      deleting,
      error,
      refetchAttachments,
      uploadAttachment,
      deleteAttachment,
    }),
    [
      attachments,
      loading,
      uploading,
      deleting,
      error,
      refetchAttachments,
      uploadAttachment,
      deleteAttachment,
    ],
  );
};
