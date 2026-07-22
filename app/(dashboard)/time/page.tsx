"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Clock, Play, Calendar, BarChart3, X } from "lucide-react"
import { toast } from "sonner"
import { useTimeEntries, useUser } from "@/hooks/use-data"
import { useState, useMemo } from "react"
import { createClient } from "@/lib/supabase/client"

export default function TimePage() {
  const { entries, loading } = useTimeEntries()
  const { user } = useUser()
  const supabase = createClient()
  
  const [showModal, setShowModal] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    task: "",
    client: "",
    date: new Date().toISOString().split('T')[0],
    duration: "", // e.g. "2h 30m"
    billable: true
  })

  const handleSaveEntry = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!user) return toast.error("Not authenticated")
    setSubmitting(true)
    
    const { error } = await supabase.from('time_entries').insert({
      user_id: user.id,
      task: formData.task,
      client: formData.client,
      date: formData.date,
      duration: formData.duration,
      billable: formData.billable
    })
    
    setSubmitting(false)
    if (error) {
      toast.error(error.message)
    } else {
      toast.success("Time entry saved!")
      setShowModal(false)
      setTimeout(() => window.location.reload(), 500)
    }
  }

  // Calculate stats from entries
  const stats = useMemo(() => {
    let totalMinutes = 0
    let billableMinutes = 0
    
    entries.forEach(entry => {
      // Parse duration like "2h 15m" or "1.5h"
      let mins = 0
      const durationStr = entry.duration.toLowerCase()
      const hoursMatch = durationStr.match(/(\d+(?:\.\d+)?)\s*h/)
      const minsMatch = durationStr.match(/(\d+)\s*m/)
      
      if (hoursMatch) mins += parseFloat(hoursMatch[1]) * 60
      if (minsMatch) mins += parseInt(minsMatch[1])
      if (!hoursMatch && !minsMatch) {
        // Fallback if they just typed a number, assume hours
        const num = parseFloat(durationStr)
        if (!isNaN(num)) mins += num * 60
      }
      
      totalMinutes += mins
      if (entry.billable) billableMinutes += mins
    })
    
    const formatMins = (m: number) => `${Math.floor(m / 60)}h ${Math.round(m % 60)}m`
    
    return {
      totalStr: formatMins(totalMinutes),
      billableStr: formatMins(billableMinutes),
      percentage: totalMinutes > 0 ? Math.round((billableMinutes / totalMinutes) * 100) : 0
    }
  }, [entries])

  return (
    <div className="flex-1 p-8 max-w-7xl mx-auto w-full">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-stone-900 mb-2">Time Tracking</h1>
          <p className="text-stone-500">Track hours against specific projects and clients.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="shadow-sm" onClick={() => toast.info("Date picker coming soon...")}>
            <Calendar className="w-4 h-4 mr-2" /> Select Range
          </Button>
          <Button onClick={() => setShowModal(true)} className="bg-[#0F1115] hover:bg-stone-800 text-white shadow-lg">
            <Play className="w-4 h-4 mr-2" /> Log Time
          </Button>
        </div>
      </div>
      
      {showModal && (
        <div className="fixed inset-0 bg-stone-900/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in-95">
            <div className="flex justify-between items-center p-6 border-b border-stone-100">
              <h2 className="text-xl font-bold text-stone-900">Log Time Entry</h2>
              <button onClick={() => setShowModal(false)} className="text-stone-400 hover:text-stone-700">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSaveEntry} className="p-6 space-y-4">
              <div className="space-y-2">
                <Label>Task Description</Label>
                <Input required value={formData.task} onChange={e => setFormData({...formData, task: e.target.value})} placeholder="e.g. Writing homepage copy" />
              </div>
              <div className="space-y-2">
                <Label>Client / Project</Label>
                <Input required value={formData.client} onChange={e => setFormData({...formData, client: e.target.value})} placeholder="e.g. Acme Corp" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Date</Label>
                  <Input type="date" required value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} />
                </div>
                <div className="space-y-2">
                  <Label>Duration</Label>
                  <Input required value={formData.duration} onChange={e => setFormData({...formData, duration: e.target.value})} placeholder="e.g. 2h 30m" />
                </div>
              </div>
              <div className="flex items-center gap-2 pt-2">
                <input type="checkbox" id="billable" checked={formData.billable} onChange={e => setFormData({...formData, billable: e.target.checked})} className="w-4 h-4 text-blue-600 rounded border-stone-300 focus:ring-blue-500" />
                <Label htmlFor="billable" className="font-normal cursor-pointer">This time is billable</Label>
              </div>
              <div className="pt-4 flex justify-end gap-3">
                <Button type="button" variant="outline" onClick={() => setShowModal(false)}>Cancel</Button>
                <Button type="submit" disabled={submitting} className="bg-[#FF3B30] hover:bg-[#FF3B30]/90 text-white">
                  {submitting ? "Saving..." : "Save Entry"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Stats row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
         <div className="bg-white border border-stone-200 rounded-2xl p-6 shadow-sm">
           <div className="flex items-center gap-3 mb-2 text-stone-500 font-medium">
             <Clock className="w-4 h-4" /> Total Tracked
           </div>
           <div className="text-3xl font-extrabold text-stone-900">{stats.totalStr}</div>
         </div>
         <div className="bg-white border border-stone-200 rounded-2xl p-6 shadow-sm">
           <div className="flex items-center gap-3 mb-2 text-green-600 font-medium">
             <BarChart3 className="w-4 h-4" /> Billable Hours
           </div>
           <div className="text-3xl font-extrabold text-stone-900">{stats.billableStr}</div>
         </div>
         <div className="bg-white border border-stone-200 rounded-2xl p-6 shadow-sm flex flex-col justify-center items-center text-center">
           <p className="text-stone-500 text-sm mb-2">Billable Percentage</p>
           <div className="w-full bg-stone-100 rounded-full h-3 mb-1 overflow-hidden">
             <div className="bg-[#FF3B30] h-3 rounded-full" style={{ width: `${stats.percentage}%` }}></div>
           </div>
           <p className="text-xs font-bold text-stone-900 text-right w-full">{stats.percentage}%</p>
         </div>
      </div>

      <div className="bg-white border border-stone-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="p-5 border-b border-stone-100 font-semibold text-stone-900">Recent Time Entries</div>
        
        <table className="w-full text-sm text-left">
          <thead className="bg-stone-50 text-stone-500 text-xs font-semibold border-b border-stone-100">
            <tr>
              <th className="px-6 py-4">Task Description</th>
              <th className="px-6 py-4">Client / Project</th>
              <th className="px-6 py-4">Date</th>
              <th className="px-6 py-4">Duration</th>
              <th className="px-6 py-4 text-right">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {loading ? (
              <tr><td colSpan={5} className="p-6 text-center text-stone-500">Loading time entries...</td></tr>
            ) : entries.length === 0 ? (
              <tr><td colSpan={5} className="p-6 text-center text-stone-500">No time entries found.</td></tr>
            ) : entries.map((entry) => (
              <tr key={entry.id} className="hover:bg-stone-50/50 transition-colors">
                <td className="px-6 py-4 font-medium text-stone-900">{entry.task}</td>
                <td className="px-6 py-4 text-stone-500">{entry.client}</td>
                <td className="px-6 py-4 font-medium text-stone-700">{entry.date}</td>
                <td className="px-6 py-4 font-mono font-bold text-stone-900">{entry.duration}</td>
                <td className="px-6 py-4 text-right">
                  {entry.billable ? (
                     <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100 border-none">Billable</Badge>
                  ) : (
                     <Badge variant="outline" className="text-stone-400 border-stone-200">Non-billable</Badge>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
