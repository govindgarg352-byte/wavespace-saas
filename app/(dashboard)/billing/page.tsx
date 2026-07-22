"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { CreditCard, Download, ExternalLink, X } from "lucide-react"
import { toast } from "sonner"
import { useInvoices, useUser } from "@/hooks/use-data"
import { useState } from "react"
import { createClient } from "@/lib/supabase/client"

export default function BillingPage() {
  const { invoices, loading: invoicesLoading } = useInvoices()
  const { profile, user, loading: userLoading } = useUser()
  const supabase = createClient()
  
  const [showPlanModal, setShowPlanModal] = useState(false)
  const [showPaymentModal, setShowPaymentModal] = useState(false)
  const [activePlan, setActivePlan] = useState("Pro Plan")
  const [updatingPayment, setUpdatingPayment] = useState(false)
  const [newPaymentMethod, setNewPaymentMethod] = useState("")

  const handleUpdatePayment = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newPaymentMethod) return
    if (!user) return toast.error("Not authenticated")
    
    setUpdatingPayment(true)
    let error;
    if (profile) {
      const { error: updateError } = await supabase.from('profiles').update({ payment_method: newPaymentMethod }).eq('id', user.id)
      error = updateError;
    } else {
      const { error: insertError } = await supabase.from('profiles').insert({ id: user.id, payment_method: newPaymentMethod, full_name: 'User' })
      error = insertError;
    }
    setUpdatingPayment(false)
    
    if (error) {
      toast.error(error.message)
    } else {
      toast.success("Payment method updated!")
      setShowPaymentModal(false)
      setTimeout(() => window.location.reload(), 500)
    }
  }

  const handleDownloadInvoice = (inv: any) => {
    const textContent = `
WAVESPACE INVOICE
===================
Invoice ID: ${inv.id}
Date: ${inv.date}
Status: ${inv.status}
Amount: ${inv.amount}
===================
Thank you for your business!
    `.trim()
    const blob = new Blob([textContent], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `invoice_${inv.id}.txt`
    a.click()
    URL.revokeObjectURL(url)
    toast.success('Invoice downloaded!')
  }

  const loading = invoicesLoading || userLoading

  return (
    <div className="flex-1 p-8 max-w-5xl mx-auto w-full">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-stone-900 mb-2">Billing & Plans</h1>
        <p className="text-stone-500">Manage your subscription, payment methods, and billing history.</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        
        {/* Current Plan */}
        <div className="bg-white border border-stone-200 rounded-2xl shadow-sm p-6 relative overflow-hidden">
           <div className="absolute top-0 inset-x-0 h-1 bg-[#FF3B30]" />
           <div className="flex justify-between items-start mb-6">
             <div>
               <h3 className="text-lg font-bold text-stone-900">{activePlan}</h3>
               <p className="text-sm text-stone-500">Billed monthly</p>
             </div>
             <Badge className="bg-[#FF3B30]/10 text-[#FF3B30] hover:bg-[#FF3B30]/10 border-none">Active</Badge>
           </div>
           <div className="text-4xl font-extrabold text-stone-900 mb-6">{activePlan === "Pro Plan" ? "$150" : activePlan === "Enterprise Plan" ? "$499" : "$49"}<span className="text-lg text-stone-500 font-medium">/mo</span></div>
           <div className="flex gap-3">
             <Button onClick={() => setShowPlanModal(true)} className="bg-stone-900 hover:bg-stone-800 text-white flex-1">Manage Plan</Button>
             <Button onClick={() => toast.info("Contact support to cancel")} variant="outline" className="flex-1 text-stone-600">Cancel</Button>
           </div>
        </div>

        {/* Plan Modal (Simulated) */}
        {showPlanModal && (
          <div className="fixed inset-0 bg-stone-900/50 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in-95">
              <div className="flex justify-between items-center p-6 border-b border-stone-100">
                <h2 className="text-xl font-bold text-stone-900">Change Plan</h2>
                <button onClick={() => setShowPlanModal(false)} className="text-stone-400 hover:text-stone-700">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-6 space-y-4">
                {["Starter Plan", "Pro Plan", "Enterprise Plan"].map(plan => (
                  <div 
                    key={plan}
                    onClick={() => {
                      setActivePlan(plan)
                      setShowPlanModal(false)
                      toast.success(`Plan updated to ${plan}!`)
                    }}
                    className={`p-4 border rounded-xl cursor-pointer transition-all ${activePlan === plan ? 'border-[#FF3B30] bg-red-50' : 'border-stone-200 hover:border-stone-300'}`}
                  >
                    <div className="flex justify-between items-center">
                      <span className="font-semibold text-stone-900">{plan}</span>
                      {activePlan === plan && <Badge className="bg-[#FF3B30]">Current</Badge>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Payment Method */}
        <div className="bg-white border border-stone-200 rounded-2xl shadow-sm p-6 flex flex-col justify-between">
           <div>
             <h3 className="text-lg font-bold text-stone-900 mb-1">Payment Method</h3>
             <p className="text-sm text-stone-500 mb-6">Your primary payment method.</p>
             <div className="flex items-center gap-4 p-4 border border-stone-100 rounded-xl bg-stone-50">
               <div className="w-12 h-8 bg-stone-200 rounded flex items-center justify-center shrink-0">
                 <CreditCard className="w-5 h-5 text-stone-600" />
               </div>
               <div>
                 <p className="font-semibold text-stone-900 text-sm">
                   {profile?.payment_method ? profile.payment_method : "No payment method set"}
                 </p>
                 {profile?.payment_method && <p className="text-xs text-stone-500">Active primary method</p>}
               </div>
             </div>
           </div>
           <Button disabled={updatingPayment} onClick={() => setShowPaymentModal(true)} variant="outline" className="w-full mt-6 text-stone-700">
             Update Method
           </Button>
        </div>
      </div>

      {showPaymentModal && (
        <div className="fixed inset-0 bg-stone-900/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in-95">
            <div className="flex justify-between items-center p-6 border-b border-stone-100">
              <h2 className="text-xl font-bold text-stone-900">Update Payment Method</h2>
              <button onClick={() => setShowPaymentModal(false)} className="text-stone-400 hover:text-stone-700">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleUpdatePayment} className="p-6 space-y-4">
              <div className="space-y-2">
                <Label>New Payment Details</Label>
                <Input required value={newPaymentMethod} onChange={e => setNewPaymentMethod(e.target.value)} placeholder="e.g. MasterCard ending in 1234" />
                <p className="text-xs text-stone-500">In a real app, this would use a secure payment element like Stripe.</p>
              </div>
              <div className="pt-4 flex justify-end gap-3">
                <Button type="button" variant="outline" onClick={() => setShowPaymentModal(false)}>Cancel</Button>
                <Button type="submit" disabled={updatingPayment} className="bg-[#FF3B30] hover:bg-[#FF3B30]/90 text-white">
                  {updatingPayment ? "Saving..." : "Save Payment Method"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Invoice History */}
      <div className="bg-white border border-stone-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="p-6 border-b border-stone-100 flex items-center justify-between">
           <div>
             <h3 className="text-lg font-bold text-stone-900">Invoice History</h3>
             <p className="text-sm text-stone-500">Download previous invoices.</p>
           </div>
        </div>
        
        <table className="w-full text-sm text-left">
          <thead className="bg-stone-50 text-stone-500 text-xs font-semibold border-b border-stone-100">
            <tr>
              <th className="px-6 py-4">Invoice</th>
              <th className="px-6 py-4">Date</th>
              <th className="px-6 py-4">Amount</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4 text-right">Receipt</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {loading ? (
              <tr><td colSpan={5} className="p-6 text-center text-stone-500">Loading invoices...</td></tr>
            ) : invoices.length === 0 ? (
              <tr><td colSpan={5} className="p-6 text-center text-stone-500">No invoices found.</td></tr>
            ) : invoices.map((inv) => (
              <tr key={inv.id} className="hover:bg-stone-50/50 transition-colors">
                <td className="px-6 py-4 font-medium text-stone-900">{inv.id}</td>
                <td className="px-6 py-4 text-stone-500">{inv.date}</td>
                <td className="px-6 py-4 font-medium text-stone-700">{inv.amount}</td>
                <td className="px-6 py-4">
                  <Badge className="bg-green-100 text-green-700 hover:bg-green-100 border-green-200 font-semibold">{inv.status}</Badge>
                </td>
                <td className="px-6 py-4 text-right">
                  <Button onClick={() => handleDownloadInvoice(inv)} variant="ghost" size="sm" className="text-blue-600 hover:text-blue-700 hover:bg-blue-50">
                    <Download className="w-4 h-4 mr-2" /> PDF
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
