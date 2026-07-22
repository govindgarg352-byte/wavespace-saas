"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { toast } from "sonner"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { useClients, useUser } from "@/hooks/use-data"

export default function NewOrderPage() {
  const router = useRouter()
  const { clients } = useClients()
  const { user } = useUser()
  const supabase = createClient()
  
  const [formData, setFormData] = useState({
    title: "",
    content_type: "blog_post",
    word_count: "",
    brief: "",
    client_id: "",
    deadline: ""
  })

  const [submitting, setSubmitting] = useState(false)

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!user) {
      toast.error("Not authenticated")
      return
    }
    setSubmitting(true)

    const { error } = await supabase.from('orders').insert({
      user_id: user.id,
      title: formData.title,
      content_type: formData.content_type,
      word_count: parseInt(formData.word_count),
      brief: formData.brief,
      status: 'draft',
      client_id: formData.client_id || null, // Assumes we add client_id to orders table later or it ignores it
      deadline: formData.deadline ? new Date(formData.deadline).toISOString() : null
    })

    setSubmitting(false)

    if (error) {
      toast.error(`Error: ${error.message}`)
    } else {
      toast.success("New order created successfully!")
      router.push("/orders")
    }
  }

  return (
    <div className="flex-1 p-8 max-w-3xl mx-auto w-full">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-stone-900 mb-2">Create New Order</h1>
        <p className="text-stone-500">Submit a new request for content creation.</p>
      </div>
      
      <form onSubmit={handleSave} className="bg-white border border-stone-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="p-6 space-y-6">
           
           <div className="space-y-2">
             <Label>Client Settings (Assign to)</Label>
             <select 
               className="flex h-10 w-full rounded-md border border-stone-200 bg-white px-3 py-2 text-sm ring-offset-white file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-stone-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-950 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
               value={formData.client_id}
               onChange={e => setFormData({...formData, client_id: e.target.value})}
             >
               <option value="">Select a client...</option>
               {clients.map((c: any) => (
                 <option key={c.id} value={c.id}>{c.name}</option>
               ))}
             </select>
           </div>

           <div className="space-y-2">
             <Label>Order Title</Label>
             <Input 
               placeholder="e.g. Q4 Marketing Campaign Blog" 
               required 
               value={formData.title}
               onChange={e => setFormData({...formData, title: e.target.value})}
             />
           </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <Label>Content Type</Label>
                <select 
                  className="flex h-10 w-full rounded-md border border-stone-200 bg-white px-3 py-2 text-sm ring-offset-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-950 focus-visible:ring-offset-2"
                  value={formData.content_type}
                  onChange={e => setFormData({...formData, content_type: e.target.value})}
                >
                  <option value="blog_post">Blog Post</option>
                  <option value="landing_page">Landing Page</option>
                  <option value="email_sequence">Email Sequence</option>
                  <option value="social_media">Social Media Copy</option>
                </select>
              </div>
              <div className="space-y-2">
                <Label>Estimated Word Count</Label>
                <Input 
                  type="number" 
                  placeholder="e.g. 1500" 
                  required 
                  value={formData.word_count}
                  onChange={e => setFormData({...formData, word_count: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <Label>Deadline</Label>
                <Input 
                  type="date" 
                  required 
                  min={new Date().toISOString().split('T')[0]}
                  value={formData.deadline}
                  onChange={e => setFormData({...formData, deadline: e.target.value})}
                />
              </div>
            </div>

           <div className="space-y-2">
             <Label>Content Brief & Instructions</Label>
             <textarea 
               className="flex min-h-[120px] w-full rounded-md border border-stone-200 bg-white px-3 py-2 text-sm ring-offset-white placeholder:text-stone-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-950 focus-visible:ring-offset-2 p-3"
               placeholder="Provide details about tone, target audience, and key points..."
               value={formData.brief}
               onChange={e => setFormData({...formData, brief: e.target.value})}
             />
           </div>
        </div>
        
        <div className="p-4 bg-stone-50 border-t border-stone-100 flex justify-end gap-3">
          <Button type="button" variant="outline" onClick={() => router.push('/orders')} disabled={submitting}>Cancel</Button>
          <Button type="submit" className="bg-[#FF3B30] hover:bg-[#FF3B30]/90 text-white shadow-md shadow-red-500/20" disabled={submitting}>
            {submitting ? "Submitting..." : "Submit Order"}
          </Button>
        </div>
      </form>
    </div>
  )
}
