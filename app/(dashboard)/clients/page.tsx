"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, Plus, MoreHorizontal, X } from "lucide-react"
import { toast } from "sonner"
import { useClients, useUser } from "@/hooks/use-data"
import { useState } from "react"
import { createClient } from "@/lib/supabase/client"

export default function ClientsPage() {
  const { clients, loading } = useClients()
  const { user } = useUser()
  const supabase = createClient()
  
  const [showModal, setShowModal] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [clientData, setClientData] = useState({ name: "", email: "" })
  
  const [showInvoiceModal, setShowInvoiceModal] = useState(false)
  const [submittingInvoice, setSubmittingInvoice] = useState(false)
  const [invoiceData, setInvoiceData] = useState({ client_id: "", amount: "" })

  const handleCreateClient = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!user) return toast.error("Not authenticated")
    
    setSubmitting(true)
    const { error } = await supabase.from('clients').insert({
      user_id: user.id,
      name: clientData.name,
      email: clientData.email,
      status: 'Active',
      projects_count: 0,
      revenue: 0
    })
    setSubmitting(false)

    if (error) {
      toast.error(error.message)
    } else {
      toast.success("Client created!")
      setShowModal(false)
      setClientData({ name: "", email: "" })
      setTimeout(() => window.location.reload(), 500)
    }
  }

  const handleCreateInvoice = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!user) return toast.error("Not authenticated")
    
    setSubmittingInvoice(true)
    const { error } = await supabase.from('invoices').insert({
      id: crypto.randomUUID(),
      user_id: user.id,
      client_id: invoiceData.client_id,
      amount: `$${invoiceData.amount}`,
      status: 'Paid',
      date: new Date().toISOString().split('T')[0]
    })
    setSubmittingInvoice(false)

    if (error) {
      toast.error(error.message)
    } else {
      toast.success("Invoice added! Revenue has been updated.")
      setShowInvoiceModal(false)
      setInvoiceData({ client_id: "", amount: "" })
      setTimeout(() => window.location.reload(), 500)
    }
  }

  const handleDeleteClient = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this client?")) return;
    
    toast.loading("Deleting client...")
    const { error } = await supabase.from('clients').delete().eq('id', id)
    toast.dismiss()
    
    if (error) {
      toast.error(error.message)
    } else {
      toast.success("Client deleted successfully!")
      setTimeout(() => window.location.reload(), 500)
    }
  }

  const handleExportCSV = () => {
    if (clients.length === 0) return toast.error("No clients to export")
    
    // Sanitize cell values to prevent CSV injection (formula injection)
    // Characters =, +, -, @, \t, \r can trigger formula execution in Excel/Sheets
    const sanitizeCell = (val: string) => {
      const s = String(val ?? '')
      if (/^[=+\-@\t\r]/.test(s)) return `'${s}`
      // Escape double quotes and wrap in quotes if contains comma
      const escaped = s.replace(/"/g, '""')
      return s.includes(',') ? `"${escaped}"` : escaped
    }
    
    const headers = ["ID,Name,Email,Status,Projects,Revenue\n"]
    const rows = clients.map((c: any) => `${sanitizeCell(c.id)},${sanitizeCell(c.name)},${sanitizeCell(c.email || '')},${sanitizeCell(c.status)},${c.projects_count},${c.revenue}\n`)
    const csvContent = "data:text/csv;charset=utf-8," + headers.concat(rows).join("")
    
    const encodedUri = encodeURI(csvContent)
    const link = document.createElement("a")
    link.setAttribute("href", encodedUri)
    link.setAttribute("download", "clients_export.csv")
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    toast.success("CSV Exported successfully")
  }

  return (
    <div className="flex-1 p-8 max-w-7xl mx-auto w-full">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-stone-900 mb-2">Clients</h1>
          <p className="text-stone-500">Manage your client roster and view historical data.</p>
        </div>
        <div className="flex gap-3">
          <Button onClick={() => setShowInvoiceModal(true)} variant="outline" className="shadow-sm bg-white hover:bg-stone-50">
            <Plus className="w-4 h-4 mr-2" /> Add Invoice
          </Button>
          <Button onClick={() => setShowModal(true)} className="bg-[#FF3B30] hover:bg-[#FF3B30]/90 text-white shadow-lg shadow-red-500/20">
            <Plus className="w-4 h-4 mr-2" /> New Client
          </Button>
        </div>
      </div>

      {showInvoiceModal && (
        <div className="fixed inset-0 bg-stone-900/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in-95">
            <div className="flex justify-between items-center p-6 border-b border-stone-100">
              <h2 className="text-xl font-bold text-stone-900">Add Invoice (Revenue)</h2>
              <button onClick={() => setShowInvoiceModal(false)} className="text-stone-400 hover:text-stone-700">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleCreateInvoice} className="p-6 space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-stone-900">Client</label>
                <select 
                  className="flex h-10 w-full rounded-md border border-stone-200 bg-white px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-950"
                  required
                  value={invoiceData.client_id}
                  onChange={e => setInvoiceData({...invoiceData, client_id: e.target.value})}
                >
                  <option value="">Select client...</option>
                  {clients.map((c: any) => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-stone-900">Amount ($)</label>
                <Input 
                  type="number"
                  required 
                  placeholder="e.g. 500" 
                  value={invoiceData.amount}
                  onChange={e => setInvoiceData({...invoiceData, amount: e.target.value})}
                />
              </div>
              <div className="pt-4 flex justify-end gap-3">
                <Button type="button" variant="outline" onClick={() => setShowInvoiceModal(false)}>Cancel</Button>
                <Button type="submit" disabled={submittingInvoice} className="bg-stone-900 hover:bg-stone-800 text-white">
                  {submittingInvoice ? "Saving..." : "Save Invoice"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 bg-stone-900/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in-95">
            <div className="flex justify-between items-center p-6 border-b border-stone-100">
              <h2 className="text-xl font-bold text-stone-900">Add New Client</h2>
              <button onClick={() => setShowModal(false)} className="text-stone-400 hover:text-stone-700">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleCreateClient} className="p-6 space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-stone-900">Client Name</label>
                <Input 
                  required 
                  placeholder="e.g. Acme Corp" 
                  value={clientData.name}
                  onChange={e => setClientData({...clientData, name: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-stone-900">Email Address (Optional)</label>
                <Input 
                  type="email" 
                  placeholder="e.g. contact@acmecorp.com" 
                  value={clientData.email}
                  onChange={e => setClientData({...clientData, email: e.target.value})}
                />
              </div>
              <div className="pt-4 flex justify-end gap-3">
                <Button type="button" variant="outline" onClick={() => setShowModal(false)}>Cancel</Button>
                <Button type="submit" disabled={submitting} className="bg-[#FF3B30] hover:bg-[#FF3B30]/90 text-white">
                  {submitting ? "Saving..." : "Save Client"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
      
      <div className="bg-white border border-stone-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="p-4 border-b border-stone-100 flex items-center justify-between">
           <div className="relative w-64">
             <Search className="absolute left-3 top-1/2 -transtone-y-1/2 w-4 h-4 text-stone-400" />
             <Input placeholder="Search clients..." className="pl-9 h-9 text-sm" />
           </div>
           <Button variant="outline" size="sm" onClick={handleExportCSV}>Export CSV</Button>
        </div>
        
        <table className="w-full text-sm text-left">
          <thead className="bg-stone-50 text-stone-500 text-xs font-semibold border-b border-stone-100">
            <tr>
              <th className="px-6 py-4">Client Name</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Active Projects</th>
              <th className="px-6 py-4">Total Revenue</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {loading ? (
              <tr><td colSpan={5} className="p-6 text-center text-stone-500">Loading clients...</td></tr>
            ) : clients.length === 0 ? (
              <tr><td colSpan={5} className="p-6 text-center text-stone-500">No clients found.</td></tr>
            ) : clients.map((client) => (
              <tr key={client.id} className="hover:bg-stone-50/50 transition-colors">
                <td className="px-6 py-4">
                  <div className="font-medium text-stone-900">{client.name}</div>
                  <div className="text-stone-500 text-xs">{client.email}</div>
                </td>
                <td className="px-6 py-4">
                  <Badge variant={client.status === "Active" ? "default" : client.status === "Inactive" ? "secondary" : "outline"}
                         className={client.status === "Active" ? "bg-green-100 text-green-700 hover:bg-green-100 border-green-200" : ""}>
                    {client.status}
                  </Badge>
                </td>
                <td className="px-6 py-4 font-medium text-stone-700">{client.projects_count}</td>
                <td className="px-6 py-4 font-bold text-stone-900">${client.revenue}</td>
                <td className="px-6 py-4 text-right">
                  <button onClick={() => handleDeleteClient(client.id)} className="text-red-500 hover:underline text-xs">
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
