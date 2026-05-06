import { FolderKanban, MessageCircle } from "lucide-react";

type TChatMode = "project" | "direct";

type Props = {
  mode: TChatMode;
  onChange: (mode: TChatMode) => void;
};

export function ChatModeToggle({ mode, onChange }: Props) {
  return (
    <div className="flex rounded-2xl border border-blue-100 bg-card p-1">
      <button
        type="button"
        onClick={() => onChange("project")}
        className={[
          "flex-1 rounded-xl px-4 py-2 text-sm font-medium transition",
          mode === "project"
            ? "bg-blue-600 text-white shadow-sm"
            : "text-muted-foreground hover:text-foreground",
        ].join(" ")}
      >
        <FolderKanban className="mr-2 inline-block h-4 w-4" />
        Project Chat
      </button>

      <button
        type="button"
        onClick={() => onChange("direct")}
        className={[
          "flex-1 rounded-xl px-4 py-2 text-sm font-medium transition",
          mode === "direct"
            ? "bg-blue-600 text-white shadow-sm"
            : "text-muted-foreground hover:text-foreground",
        ].join(" ")}
      >
        <MessageCircle className="mr-2 inline-block h-4 w-4" />
        Do you have any questions?
      </button>
    </div>
  );
}
