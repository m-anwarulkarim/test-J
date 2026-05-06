"use client";

import { Loader2, SendHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

type Props = {
  value: string;
  onChange: (value: string) => void;
  onSend: () => Promise<void> | void;
  sending?: boolean;
};

export function AdminPublicReplyBox({
  value,
  onChange,
  onSend,
  sending = false,
}: Props) {
  return (
    <div className="border-t bg-background p-4">
      <div className="space-y-3">
        <Textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Write your reply..."
          className="min-h-[110px] resize-none rounded-2xl"
        />

        <Button
          type="button"
          disabled={sending || !value.trim()}
          onClick={() => onSend()}
          className="h-11 rounded-2xl"
        >
          {sending ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Sending...
            </>
          ) : (
            <>
              Send Reply
              <SendHorizontal className="ml-2 h-4 w-4" />
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
