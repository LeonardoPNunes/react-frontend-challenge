import type { ShelfStatus } from "@/features/shelf/model/shelf-store";
import { getShelfStatusLabel } from "@/features/shelf/model/shelf-store";
import { Badge } from "@/shared/ui/badge";

const statusClassMap: Record<ShelfStatus, string> = {
  "want-to-read": "bg-sky-100 text-sky-700 dark:bg-sky-950 dark:text-sky-200",
  reading: "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-200",
  finished:
    "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-200",
};

export const ShelfStatusBadge = ({ status }: { status: ShelfStatus }) => (
  <Badge className={`${statusClassMap[status]} whitespace-nowrap`}>
    {getShelfStatusLabel(status)}
  </Badge>
);
