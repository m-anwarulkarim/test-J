"use client";

import * as React from "react";
import { Loader2 } from "lucide-react";
import { ProjectUpdateAction } from "@/actions/project-update.action";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

type Props = {
  projectId: string;
  onSuccess?: () => Promise<void> | void;
};

export function CreateProjectUpdateForm({ projectId, onSuccess }: Props) {
  const [note, setNote] = React.useState("");
  const [progress, setProgress] = React.useState("");
  const [issue, setIssue] = React.useState("");
  const [message, setMessage] = React.useState("");
  const [submitting, setSubmitting] = React.useState(false);

  const handleSubmit = async () => {
    if (!note.trim()) {
      setMessage("Update note is required");
      return;
    }

    const parsedProgress =
      progress.trim() === "" ? undefined : Number(progress.trim());

    if (
      parsedProgress !== undefined &&
      (Number.isNaN(parsedProgress) ||
        parsedProgress < 0 ||
        parsedProgress > 100)
    ) {
      setMessage("Progress must be between 0 and 100");
      return;
    }

    setSubmitting(true);
    setMessage("");

    const result = await ProjectUpdateAction.createProjectUpdateAction({
      projectId,
      note: note.trim(),
      progress: parsedProgress,
      issue: issue.trim() || undefined,
    });

    setSubmitting(false);
    setMessage(result.message);

    if (!result.success) return;

    setNote("");
    setProgress("");
    setIssue("");

    if (onSuccess) {
      await onSuccess();
    }
  };

  return (
    <div className="space-y-4 rounded-2xl border p-4">
      <div>
        <h3 className="font-semibold">Create Project Update</h3>
        <p className="text-sm text-muted-foreground">
          Add progress, work note, or issue for this project.
        </p>
      </div>

      <Textarea
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder="Write update note..."
        className="min-h-[120px]"
      />

      <Input
        type="number"
        min={0}
        max={100}
        value={progress}
        onChange={(e) => setProgress(e.target.value)}
        placeholder="Progress percentage (0-100)"
        className="h-11"
      />

      <Textarea
        value={issue}
        onChange={(e) => setIssue(e.target.value)}
        placeholder="Any issue/blocker? (optional)"
        className="min-h-[100px]"
      />

      {message ? (
        <p className="text-sm text-muted-foreground">{message}</p>
      ) : null}

      <Button
        type="button"
        onClick={handleSubmit}
        disabled={submitting}
        className="w-full rounded-xl"
      >
        {submitting ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Submitting...
          </>
        ) : (
          "Submit Update"
        )}
      </Button>
    </div>
  );
}
