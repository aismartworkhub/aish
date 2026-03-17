import { cn } from "@/lib/utils";
import { PROGRAM_STATUS_LABELS, PROGRAM_STATUS_COLORS } from "@/lib/constants";

interface StatusBadgeProps {
  status: string;
  className?: string;
}

export default function StatusBadge({ status, className }: StatusBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold",
        PROGRAM_STATUS_COLORS[status] || "bg-gray-100 text-gray-800",
        className
      )}
    >
      {PROGRAM_STATUS_LABELS[status] || status}
    </span>
  );
}
