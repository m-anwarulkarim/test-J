import { FileText, ImageIcon, X } from "lucide-react";
import { Button } from "@/components/ui/button";

type Props = {
  file: File;
  onRemove: () => void;
};

const formatFileSize = (size: number) => {
  if (size < 1024) return `${size} B`;
  if (size < 1024 * 1024) return `${(size / 1024).toFixed(1)} KB`;
  return `${(size / (1024 * 1024)).toFixed(1)} MB`;
};

export function PendingFilePreview({ file, onRemove }: Props) {
  const isImage = file.type.startsWith("image/");

  return (
    <div className="flex items-center gap-3 rounded-2xl border border-blue-100 bg-blue-50/50 px-4 py-3">
      <div className="rounded-xl bg-blue-50 p-2 text-blue-600">
        {isImage ? (
          <ImageIcon className="h-4 w-4" />
        ) : (
          <FileText className="h-4 w-4" />
        )}
      </div>

      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium">{file.name}</p>
        <p className="text-xs text-muted-foreground">
          {formatFileSize(file.size)} — will be sent with message
        </p>
      </div>

      <Button
        variant="outline"
        size="icon"
        className="h-8 w-8 rounded-full border-rose-100 text-rose-500 hover:bg-rose-50"
        onClick={onRemove}
      >
        <X className="h-3.5 w-3.5" />
      </Button>
    </div>
  );
}
