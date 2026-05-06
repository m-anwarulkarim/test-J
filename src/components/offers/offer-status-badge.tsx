"use client";

import { Badge } from "@/components/ui/badge";
import type { TOfferStatus } from "@/types/offer.types";

type Props = {
  status: TOfferStatus;
};

export function OfferStatusBadge({ status }: Props) {
  const map: Record<TOfferStatus, string> = {
    PENDING: "bg-amber-100 text-amber-700 hover:bg-amber-100",
    ACCEPTED: "bg-emerald-100 text-emerald-700 hover:bg-emerald-100",
    REJECTED: "bg-rose-100 text-rose-700 hover:bg-rose-100",
    EXPIRED: "bg-slate-100 text-slate-700 hover:bg-slate-100",
    CANCELLED: "bg-zinc-100 text-zinc-700 hover:bg-zinc-100",
  };

  return <Badge className={map[status]}>{status}</Badge>;
}
