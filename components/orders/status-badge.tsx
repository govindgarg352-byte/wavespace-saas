import { Badge } from "@/components/ui/badge"
import { OrderStatus } from "@/types"

export function StatusBadge({ status }: { status: OrderStatus }) {
  const statusConfig: Record<OrderStatus, { label: string; color: string }> = {
    draft: { label: "Draft", color: "bg-stone-100 text-stone-800" },
    pending_review: { label: "Pending Review", color: "bg-yellow-100 text-yellow-800" },
    in_progress: { label: "In Progress", color: "bg-blue-100 text-blue-800" },
    review: { label: "In Review", color: "bg-purple-100 text-purple-800" },
    revision_requested: { label: "Revision Requested", color: "bg-orange-100 text-orange-800" },
    completed: { label: "Completed", color: "bg-green-100 text-green-800" },
    cancelled: { label: "Cancelled", color: "bg-red-100 text-red-800" },
  }

  const config = statusConfig[status]

  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${config.color}`}>
      {config.label}
    </span>
  )
}
