"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"
import { Bell, Shield, User, CreditCard } from "lucide-react"
import { toast } from "sonner"
import { useUser } from "@/hooks/use-data"
import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"

export default function SettingsPage() {
  const { profile, email, user, loading } = useUser()
  const supabase = createClient()
  
  const [formData, setFormData] = useState({
    full_name: "",
    company: ""
  })
  const [saving, setSaving] = useState(false)
  const [activeTab, setActiveTab] = useState("Profile Information")
  
  // Toggles State
  const [orderUpdates, setOrderUpdates] = useState(true)
  const [marketingEmails, setMarketingEmails] = useState(false)

  // Password Reset State
  const [showPasswordModal, setShowPasswordModal] = useState(false)
  const [newPassword, setNewPassword] = useState("")
  const [updatingPassword, setUpdatingPassword] = useState(false)

  useEffect(() => {
    if (profile) {
      setFormData({
        full_name: profile.full_name || "",
        company: profile.company || ""
      })
    }
  }, [profile])

  const handleSaveProfile = async () => {
    if (!user) return toast.error("Not authenticated")
    setSaving(true)
    
    const avatar_url = `https://ui-avatars.com/api/?name=${encodeURIComponent(formData.full_name || 'User')}&background=random`

    let error;
    if (profile) {
      const { error: updateError } = await supabase.from('profiles').update({
        full_name: formData.full_name,
        company: formData.company,
        avatar_url: avatar_url
      }).eq('id', user.id)
      error = updateError
    } else {
      const { error: insertError } = await supabase.from('profiles').insert({
        id: user.id,
        full_name: formData.full_name,
        company: formData.company,
        avatar_url: avatar_url
      })
      error = insertError
    }
    
    setSaving(false)
    if (error) {
      toast.error(error.message)
    } else {
      toast.success("Profile saved successfully")
      setTimeout(() => window.location.reload(), 500)
    }
  }

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newPassword || newPassword.length < 8) return toast.error("Password must be at least 8 characters")
    
    setUpdatingPassword(true)
    const { error } = await supabase.auth.updateUser({ password: newPassword })
    setUpdatingPassword(false)

    if (error) {
      toast.error(error.message)
    } else {
      toast.success("Password updated successfully!")
      setShowPasswordModal(false)
      setNewPassword("")
    }
  }

  return (
    <div className="flex-1 p-8 max-w-5xl mx-auto w-full">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-stone-900 mb-2">Settings</h1>
        <p className="text-stone-500">Manage your account preferences, security, and notifications.</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Settings Navigation */}
        <div className="flex flex-col gap-2">
           <button onClick={() => setActiveTab("Profile Information")} className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${activeTab === "Profile Information" ? "bg-stone-900 text-white" : "hover:bg-stone-100 text-stone-600"}`}>
             <User size={16} /> Profile Information
           </button>
           <button onClick={() => setActiveTab("Notifications")} className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${activeTab === "Notifications" ? "bg-stone-900 text-white" : "hover:bg-stone-100 text-stone-600"}`}>
             <Bell size={16} /> Notifications
           </button>
           <button onClick={() => setActiveTab("Security")} className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${activeTab === "Security" ? "bg-stone-900 text-white" : "hover:bg-stone-100 text-stone-600"}`}>
             <Shield size={16} /> Security
           </button>
           <button onClick={() => setActiveTab("Billing History")} className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${activeTab === "Billing History" ? "bg-stone-900 text-white" : "hover:bg-stone-100 text-stone-600"}`}>
             <CreditCard size={16} /> Billing History
           </button>
        </div>

        {/* Settings Content */}
        <div className="md:col-span-3 space-y-8">
          
          {/* Profile Section */}
          {activeTab === "Profile Information" && (
          <div className="bg-white border border-stone-200 rounded-2xl shadow-sm overflow-hidden">
            <div className="p-6 border-b border-stone-100">
               <h3 className="text-xl font-bold text-stone-900 mb-1">Profile Details</h3>
               <p className="text-sm text-stone-500">Update your personal information and avatar.</p>
            </div>
            <div className="p-6 space-y-6">
              <div className="flex items-center gap-6">
                <div className="w-20 h-20 rounded-full overflow-hidden bg-stone-100 border border-stone-200 shrink-0">
                  <img src={`https://ui-avatars.com/api/?name=${encodeURIComponent(profile?.full_name || 'User')}&background=random`} alt="Avatar" className="w-full h-full object-cover" />
                </div>
                <div>
                  <Button variant="outline" className="mr-3">Change Avatar</Button>
                  <Button variant="ghost" className="text-red-500 hover:text-red-600 hover:bg-red-50">Remove</Button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label>Full Name</Label>
                  <Input 
                    value={formData.full_name} 
                    onChange={e => setFormData({...formData, full_name: e.target.value})} 
                  />
                </div>
                <div className="space-y-2">
                  <Label>Email Address</Label>
                  <Input value={email || ""} disabled className="bg-stone-50 text-stone-500" />
                  <p className="text-xs text-stone-400">Email addresses cannot be changed.</p>
                </div>
                <div className="space-y-2">
                  <Label>Role</Label>
                  <Input value={profile?.role || "Administrator"} disabled className="bg-stone-50 text-stone-500" />
                </div>
                <div className="space-y-2">
                  <Label>Company</Label>
                  <Input 
                    value={formData.company} 
                    onChange={e => setFormData({...formData, company: e.target.value})} 
                  />
                </div>
              </div>
            </div>
            <div className="p-4 bg-stone-50 border-t border-stone-100 flex justify-end">
              <Button onClick={handleSaveProfile} disabled={saving || loading} className="bg-[#FF3B30] hover:bg-[#FF3B30]/90 text-white shadow-md shadow-red-500/20">
                {saving ? "Saving..." : "Save Profile"}
              </Button>
            </div>
          </div>
          )}

          {/* Preferences Section */}
          {activeTab === "Notifications" && (
          <div className="bg-white border border-stone-200 rounded-2xl shadow-sm overflow-hidden">
            <div className="p-6 border-b border-stone-100">
               <h3 className="text-xl font-bold text-stone-900 mb-1">Email Notifications</h3>
               <p className="text-sm text-stone-500">Choose what updates you want to receive.</p>
            </div>
            <div className="p-6 space-y-6">
               <div className="flex items-center justify-between">
                 <div>
                   <p className="font-medium text-stone-900">Order Updates</p>
                   <p className="text-sm text-stone-500">Receive emails when your orders change status.</p>
                 </div>
                 <Switch checked={orderUpdates} onChange={(e: any) => { setOrderUpdates(e.target.checked); toast.info(e.target.checked ? "Order updates enabled" : "Order updates disabled"); }} />
               </div>
               <Separator />
               <div className="flex items-center justify-between">
                 <div>
                   <p className="font-medium text-stone-900">Marketing & Promos</p>
                   <p className="text-sm text-stone-500">Receive emails about new features and discounts.</p>
                 </div>
                 <Switch checked={marketingEmails} onChange={(e: any) => { setMarketingEmails(e.target.checked); toast.info(e.target.checked ? "Marketing emails enabled" : "Marketing emails disabled"); }} />
               </div>
               <Separator />
               <div className="flex items-center justify-between">
                 <div>
                   <p className="font-medium text-stone-900">Security Alerts</p>
                   <p className="text-sm text-stone-500">Get notified about new logins from unknown devices.</p>
                 </div>
                 <Switch checked={true} onChange={() => toast.info("Security alerts are mandatory")} />
               </div>
             </div>
          </div>
          )}

          {activeTab === "Security" && (
            <div className="bg-white border border-stone-200 rounded-2xl shadow-sm overflow-hidden p-6">
              <h3 className="text-xl font-bold text-stone-900 mb-1">Security</h3>
              <p className="text-sm text-stone-500 mb-6">Manage your password and active sessions.</p>
              <Button onClick={() => setShowPasswordModal(true)} variant="outline">Change Password</Button>
            </div>
          )}

          {activeTab === "Billing History" && (
            <div className="bg-white border border-stone-200 rounded-2xl shadow-sm overflow-hidden p-6">
              <h3 className="text-xl font-bold text-stone-900 mb-1">Billing History</h3>
              <p className="text-sm text-stone-500 mb-6">View your invoices and receipts.</p>
              <Button onClick={() => window.location.href = '/billing'} variant="outline">Go to Billing Page</Button>
            </div>
          )}

        </div>
      </div>
      
      {showPasswordModal && (
        <div className="fixed inset-0 bg-stone-900/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in-95">
            <div className="flex justify-between items-center p-6 border-b border-stone-100">
              <h2 className="text-xl font-bold text-stone-900">Change Password</h2>
              <button onClick={() => setShowPasswordModal(false)} className="text-stone-400 hover:text-stone-700">
                <Shield className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleChangePassword} className="p-6 space-y-4">
              <div className="space-y-2">
                <Label>New Password</Label>
                <Input type="password" required value={newPassword} onChange={e => setNewPassword(e.target.value)} placeholder="Minimum 6 characters" />
              </div>
              <div className="pt-4 flex justify-end gap-3">
                <Button type="button" variant="outline" onClick={() => setShowPasswordModal(false)}>Cancel</Button>
                <Button type="submit" disabled={updatingPassword} className="bg-[#0F1115] hover:bg-stone-800 text-white">
                  {updatingPassword ? "Updating..." : "Update Password"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
