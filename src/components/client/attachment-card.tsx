import Image from "next/image";
import { Download, FileText, ImageIcon, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { TAttachment } from "@/types/attachment.types";

type Props = {
  attachment: TAttachment;
  onDelete: (attachmentId: string) => Promise<void> | void;
  deleting: boolean;
};

const formatDateTime = (dateString: string) => {
  try {
    return new Date(dateString).toLocaleString([], {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return "";
  }
};

const formatFileSize = (size?: number | null) => {
  if (!size) return "";
  if (size < 1024) return `${size} B`;
  if (size < 1024 * 1024) return `${(size / 1024).toFixed(1)} KB`;
  return `${(size / (1024 * 1024)).toFixed(1)} MB`;
};

const isImageAttachment = (attachment: TAttachment) => {
  return (
    attachment.type === "IMAGE" ||
    attachment.mimeType?.startsWith("image/") ||
    /\.(jpg|jpeg|png|webp|gif|svg)$/i.test(attachment.url)
  );
};

const isPdfAttachment = (attachment: TAttachment) => {
  return (
    attachment.mimeType === "application/pdf" || /\.pdf$/i.test(attachment.url)
  );
};

export function AttachmentCard({ attachment, onDelete, deleting }: Props) {
  const image = isImageAttachment(attachment);
  const pdf = isPdfAttachment(attachment);

  return (
    <Card className="rounded-2xl border-blue-100 shadow-none">
      <CardContent className="p-3">
        <div className="flex items-start gap-3">
          <div className="rounded-xl bg-blue-50 p-2 text-blue-600">
            {image ? (
              <ImageIcon className="h-4 w-4" />
            ) : (
              <FileText className="h-4 w-4" />
            )}
          </div>

          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-foreground">
              {attachment.originalName || "Uploaded file"}
            </p>
            <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
              {attachment.mimeType && <span>{attachment.mimeType}</span>}
              {attachment.size && (
                <span>• {formatFileSize(attachment.size)}</span>
              )}
              <span>• {formatDateTime(attachment.createdAt)}</span>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8 rounded-full border-blue-100 text-blue-600 hover:bg-blue-50"
              asChild
            >
              <a href={attachment.url} target="_blank" rel="noreferrer">
                <Download className="h-3.5 w-3.5" />
              </a>
            </Button>

            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8 rounded-full border-rose-100 text-rose-600 hover:bg-rose-50"
              disabled={deleting}
              onClick={() => onDelete(attachment.id)}
            >
              <Trash2 className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>

        {image && (
          <a
            href={attachment.url}
            target="_blank"
            rel="noreferrer"
            className="relative mt-3 block h-40 overflow-hidden rounded-xl border border-blue-100"
          >
            <Image
              src={attachment.url}
              alt={attachment.originalName || "Attachment"}
              fill
              className="object-cover"
            />
          </a>
        )}

        {pdf && (
          <a
            href={attachment.url}
            target="_blank"
            rel="noreferrer"
            className="mt-3 flex h-20 items-center justify-center rounded-xl border border-dashed border-blue-100 bg-blue-50 text-sm font-medium text-blue-700"
          >
            Open PDF
          </a>
        )}
      </CardContent>
    </Card>
  );
}
