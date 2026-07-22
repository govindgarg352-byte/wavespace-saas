"use client"

import { Card, CardContent } from "@/components/ui/card"
import { useOrders } from "@/hooks/use-data"
import { StatusBadge } from "@/components/orders/status-badge"
import Link from "next/link"
import { toast } from "sonner"
import { createClient } from "@/lib/supabase/client"

export default function OrdersPage() {
  const { orders, loading } = useOrders()
  const supabase = createClient()

  const handleDeleteOrder = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this order?")) return;
    
    toast.loading("Deleting order...")
    const { error } = await supabase.from('orders').delete().eq('id', id)
    toast.dismiss()
    
    if (error) {
      toast.error(error.message)
    } else {
      toast.success("Order deleted successfully!")
      window.location.reload()
    }
  }

  return (
    <div className="p-8 max-w-6xl w-full mx-auto">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-stone-900">Orders</h1>
        </div>
        <Link href="/orders/new" className="bg-[#FF3B30] text-white px-4 py-2 rounded-md font-medium text-sm hover:bg-[#FF3B30]/90">
          New Order
        </Link>
      </div>

      <Card>
        <CardContent className="p-0">
          {loading ? (
            <div className="p-6 text-sm text-stone-500 text-center">Loading orders...</div>
          ) : orders.length === 0 ? (
            <div className="p-6 text-sm text-stone-500 text-center">No orders found.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-stone-50 text-stone-500">
                  <tr>
                    <th className="px-6 py-3 font-medium">Order Title</th>
                    <th className="px-6 py-3 font-medium">Content Type</th>
                    <th className="px-6 py-3 font-medium">Words</th>
                    <th className="px-6 py-3 font-medium">Status</th>
                    <th className="px-6 py-3 font-medium">Deadline</th>
                    <th className="px-6 py-3 font-medium">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100">
                  {orders.map(order => (
                    <tr key={order.id} className="hover:bg-stone-50/50">
                      <td className="px-6 py-4 font-medium text-stone-900">{order.title}</td>
                      <td className="px-6 py-4 text-stone-500 capitalize">{order.content_type.replace('_', ' ')}</td>
                      <td className="px-6 py-4 text-stone-500">{order.word_count}</td>
                      <td className="px-6 py-4"><StatusBadge status={order.status} /></td>
                      <td className="px-6 py-4 text-stone-500">{new Date(order.deadline!).toLocaleDateString()}</td>
                      <td className="px-6 py-4">
                        <div className="flex gap-4 items-center">
                          <Link href={`/orders/${order.id}`} className="text-blue-600 hover:underline">
                            View
                          </Link>
                          <button onClick={() => handleDeleteOrder(order.id)} className="text-red-500 hover:underline text-xs">
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
