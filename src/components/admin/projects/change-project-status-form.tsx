"use client";

import * as React from "react";
import { Loader2 } from "lucide-react";
import { ProjectAction } from "@/actions/project.action";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { TProjectStatus } from "@/types/project.types";

type Props = {
  projectId: string;
  currentStatus: TProjectStatus;
  onSuccess?: () => Promise<void> | void;
};

const statuses: TProjectStatus[] = [
  "NEW",
  "UNDER_REVIEW",
  "ASSIGNED",
  "IN_PROGRESS",
  "WAITING_FOR_CLIENT",
  "REVIEW",
  "COMPLETED",
  "ON_HOLD",
  "CANCELLED",
];

export function ChangeProjectStatusForm({
  projectId,
  currentStatus,
  onSuccess,
}: Props) {
  const [status, setStatus] = React.useState<TProjectStatus>(currentStatus);
  const [submitting, setSubmitting] = React.useState(false);
  const [message, setMessage] = React.useState("");

  React.useEffect(() => {
    setStatus(currentStatus);
  }, [currentStatus]);

  const handleChangeStatus = async () => {
    if (status === currentStatus) {
      setMessage("Project is already in this status");
      return;
    }

    setSubmitting(true);
    setMessage("");

    const result = await ProjectAction.changeProjectStatusAction(projectId, {
      status,
    });

    setSubmitting(false);
    setMessage(result.message);

    if (result.success && onSuccess) {
      await onSuccess();
    }
  };

  return (
    <div className="space-y-3 rounded-2xl border p-4">
      <div>
        <h3 className="font-semibold">Change Project Status</h3>
        <p className="text-sm text-muted-foreground">
          Update project lifecycle from here.
        </p>
      </div>

      <Select
        value={status}
        onValueChange={(value) => setStatus(value as TProjectStatus)}
      >
        <SelectTrigger className="h-11">
          <SelectValue placeholder="Select status" />
        </SelectTrigger>
        <SelectContent>
          {statuses.map((item) => (
            <SelectItem key={item} value={item}>
              {item.replaceAll("_", " ")}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {message ? (
        <p className="text-sm text-muted-foreground">{message}</p>
      ) : null}

      <Button
        type="button"
        onClick={handleChangeStatus}
        disabled={submitting}
        className="w-full rounded-xl"
      >
        {submitting ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Updating...
          </>
        ) : (
          "Update Status"
        )}
      </Button>
    </div>
  );
}
