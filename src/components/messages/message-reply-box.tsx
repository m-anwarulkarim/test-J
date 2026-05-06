"use client";

import { useRef, useState } from "react";
import {
  FileText,
  ImageIcon,
  Loader2,
  Paperclip,
  SendHorizontal,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

type Props = {
  value: string;
  onChange: (value: string) => void;
  onSend: (file?: File | null) => Promise<void> | void;
  sending?: boolean;
  uploading?: boolean;
  placeholder?: string;
  allowAttach?: boolean;
};

const formatFileSize = (size: number) => {
  if (size < 1024) return `${size} B`;
  if (size < 1024 * 1024) return `${(size / 1024).toFixed(1)} KB`;
  return `${(size / (1024 * 1024)).toFixed(1)} MB`;
};

export function ConversationReplyBox({
  value,
  onChange,
  onSend,
  sending = false,
  uploading = false,
  placeholder = "Write your message...",
  allowAttach = true,
}: Props) {
  const [pendingFile, setPendingFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handlePickFile = () => {
    if (uploading || sending) return;
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) setPendingFile(file);
    e.target.value = "";
  };

  const handleSend = async () => {
    await onSend(pendingFile);
    setPendingFile(null);
  };

  const isImage = pendingFile?.type.startsWith("image/");
  const busy = sending || uploading;
  const canSend = (!!value.trim() || !!pendingFile) && !busy;

  return (
    <div className="border-t border-blue-100 bg-background p-4">
      <div className="mx-auto max-w-3xl space-y-3">
        {/* pending file preview */}
        {pendingFile && (
          <div className="flex items-center gap-3 rounded-2xl border border-blue-100 bg-blue-50/50 px-4 py-3">
            <div className="rounded-xl bg-blue-50 p-2 text-blue-600">
              {isImage ? (
                <ImageIcon className="h-4 w-4" />
              ) : (
                <FileText className="h-4 w-4" />
              )}
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium">{pendingFile.name}</p>
              <p className="text-xs text-muted-foreground">
                {formatFileSize(pendingFile.size)} — will be sent with message
              </p>
            </div>

            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8 rounded-full border-rose-100 text-rose-500 hover:bg-rose-50"
              onClick={() => setPendingFile(null)}
            >
              <X className="h-3.5 w-3.5" />
            </Button>
          </div>
        )}

        <Textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="min-h-[110px] resize-none rounded-2xl border-blue-100 bg-card p-4 text-sm focus-visible:ring-1 focus-visible:ring-blue-500"
        />

        <input
          ref={fileInputRef}
          type="file"
          className="hidden"
          onChange={handleFileChange}
          accept=".jpg,.jpeg,.png,.webp,.gif,.pdf,.zip,.doc,.docx,.txt"
        />

        <div className="flex gap-3">
          {allowAttach && (
            <Button
              type="button"
              variant="outline"
              onClick={handlePickFile}
              disabled={busy}
              className="h-11 rounded-2xl border-blue-200 text-blue-600 hover:bg-blue-50"
            >
              {uploading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Uploading...
                </>
              ) : (
                <>
                  <Paperclip className="mr-2 h-4 w-4" />
                  Attach File
                </>
              )}
            </Button>
          )}

          <Button
            type="button"
            disabled={!canSend}
            onClick={handleSend}
            className="h-11 flex-1 rounded-2xl bg-gradient-to-r from-blue-600 to-sky-500 text-white hover:from-blue-700 hover:to-sky-600"
          >
            {sending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Sending...
              </>
            ) : (
              <>
                Send Message
                <SendHorizontal className="ml-2 h-4 w-4" />
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
