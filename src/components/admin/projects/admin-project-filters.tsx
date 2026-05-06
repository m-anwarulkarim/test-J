"use client";

import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { TProjectStatus } from "@/types/project.types";

type Props = {
  searchTerm: string;
  status: string;
  onSearchChange: (value: string) => void;
  onStatusChange: (value: string) => void;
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

export function AdminProjectFilters({
  searchTerm,
  status,
  onSearchChange,
  onStatusChange,
}: Props) {
  return (
    <div className="grid gap-3 md:grid-cols-2">
      <Input
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
        placeholder="Search by title, project id, description, category..."
        className="h-11"
      />

      <Select value={status || "ALL"} onValueChange={onStatusChange}>
        <SelectTrigger className="h-11">
          <SelectValue placeholder="Filter by status" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="ALL">All Status</SelectItem>
          {statuses.map((item) => (
            <SelectItem key={item} value={item}>
              {item.replaceAll("_", " ")}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
