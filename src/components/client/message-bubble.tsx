import Image from "next/image";
import { FileText, ImageIcon } from "lucide-react";
import type { TMessage } from "@/types/message.types";
import type { TAttachment } from "@/types/attachment.types";

type Props = {
  item: TMessage;
  currentUserId?: string;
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

export function MessageBubble({ item, currentUserId }: Props) {
  const isMine = item.senderId === currentUserId;

  return (
    <div className={`flex ${isMine ? "justify-end" : "justify-start"}`}>
      <div
        className={[
          "max-w-[85%] rounded-2xl px-4 py-3 text-sm shadow-sm",
          isMine
            ? "rounded-br-md bg-gradient-to-r from-blue-600 to-sky-500 text-white"
            : "rounded-bl-md border border-blue-100 bg-background text-foreground",
        ].join(" ")}
      >
        {!isMine && (
          <p className="mb-1 text-[11px] font-semibold uppercase tracking-wide text-blue-600">
            {item.sender?.name || item.senderType}
          </p>
        )}

        <p className="whitespace-pre-wrap break-words leading-6">{item.text}</p>

        {/* attachments */}
        {item.attachments && item.attachments.length > 0 && (
          <div className="mt-2 space-y-2">
            {item.attachments.map((att: TAttachment) =>
              isImageAttachment(att) ? (
                <a
                  key={att.id}
                  href={att.url}
                  target="_blank"
                  rel="noreferrer"
                  className="relative mt-1 block h-40 overflow-hidden rounded-xl border border-white/20"
                >
                  <Image
                    src={att.url}
                    alt={att.originalName || "Attachment"}
                    fill
                    className="object-cover"
                  />
                </a>
              ) : (
                <a
                  key={att.id}
                  href={att.url}
                  target="_blank"
                  rel="noreferrer"
                  className={[
                    "flex items-center gap-2 rounded-xl px-3 py-2 text-xs transition",
                    isMine
                      ? "bg-white/15 hover:bg-white/25"
                      : "border border-blue-100 bg-blue-50/50 hover:bg-blue-50",
                  ].join(" ")}
                >
                  <FileText className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate">{att.originalName || "File"}</span>
                  {att.size && (
                    <span className="shrink-0 opacity-70">
                      {formatFileSize(att.size)}
                    </span>
                  )}
                </a>
              ),
            )}
          </div>
        )}

        <div
          className={[
            "mt-2 flex items-center justify-end gap-2 text-[11px]",
            isMine ? "text-blue-100" : "text-muted-foreground",
          ].join(" ")}
        >
          <span>{formatDateTime(item.createdAt)}</span>
          {isMine && <span>{item.isRead ? "Read" : "Sent"}</span>}
        </div>
      </div>
    </div>
  );
}
