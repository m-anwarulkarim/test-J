"use client";

import { Badge } from "@/components/ui/badge";
import type { TProjectStatus } from "@/types/project.types";

type Props = {
  status: TProjectStatus;
};

export function ProjectStatusBadge({ status }: Props) {
  const map: Record<TProjectStatus, string> = {
    NEW: "bg-slate-100 text-slate-700 hover:bg-slate-100",
    UNDER_REVIEW: "bg-cyan-100 text-cyan-700 hover:bg-cyan-100",
    ASSIGNED: "bg-blue-100 text-blue-700 hover:bg-blue-100",
    IN_PROGRESS: "bg-amber-100 text-amber-700 hover:bg-amber-100",
    WAITING_FOR_CLIENT: "bg-orange-100 text-orange-700 hover:bg-orange-100",
    REVIEW: "bg-violet-100 text-violet-700 hover:bg-violet-100",
    COMPLETED: "bg-emerald-100 text-emerald-700 hover:bg-emerald-100",
    ON_HOLD: "bg-yellow-100 text-yellow-800 hover:bg-yellow-100",
    CANCELLED: "bg-rose-100 text-rose-700 hover:bg-rose-100",
  };

  return <Badge className={map[status]}>{status.replaceAll("_", " ")}</Badge>;
}
