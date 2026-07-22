"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { useOrders } from "@/hooks/use-data"
import { StatusBadge } from "@/components/orders/status-badge"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { useState } from "react"

export default function OrderDetailPage({ params }: { params: { id: string } }) {
  const { orders, loading } = useOrders()
  const router = useRouter()
  const supabase = createClient()
  const [accepting, setAccepting] = useState(false)
  
  if (loading) return <div className="p-8 text-center text-stone-500">Loading...</div>

  const order = orders.find(o => o.id === params.id)
  
  if (!order) return <div className="p-8 text-center text-stone-500">Order not found</div>

  const handleAcceptDelivery = async () => {
    setAccepting(true)
    const { error } = await supabase.from('orders').update({ status: 'completed' }).eq('id', order.id)
    setAccepting(false)
    
    if (error) {
      toast.error(error.message)
    } else {
      toast.success("Delivery accepted! Redirecting...")
      setTimeout(() => router.push('/orders'), 1000)
    }
  }

  return (
    <div className="p-8 max-w-4xl w-full mx-auto space-y-8">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold text-stone-900 mb-2">{order.title}</h1>
          <div className="flex items-center gap-3">
            <StatusBadge status={order.status} />
            <span className="text-sm text-stone-500">Due {new Date(order.deadline!).toLocaleDateString()}</span>
          </div>
        </div>
        <div className="space-x-3">
          <Button variant="outline" onClick={() => toast.success("Revision requested successfully")}>Request Revision</Button>
          <Button disabled={accepting} onClick={handleAcceptDelivery}>
            {accepting ? "Accepting..." : "Accept Delivery"}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Content Brief</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-stone-700 whitespace-pre-wrap">{order.brief}</p>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="text-xs text-stone-500 font-medium">Type</div>
                <div className="text-sm capitalize">{order.content_type.replace('_', ' ')}</div>
              </div>
              <div>
                <div className="text-xs text-stone-500 font-medium">Word Count</div>
                <div className="text-sm">{order.word_count} words</div>
              </div>
              <div>
                <div className="text-xs text-stone-500 font-medium">Target Audience</div>
                <div className="text-sm">{order.target_audience}</div>
              </div>
              <div>
                <div className="text-xs text-stone-500 font-medium">Keywords</div>
                <div className="flex flex-wrap gap-2 mt-1">
                  {order.keywords?.map((kw: string) => (
                    <span key={kw} className="bg-stone-100 text-stone-700 px-2 py-1 rounded text-xs">
                      {kw}
                    </span>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
