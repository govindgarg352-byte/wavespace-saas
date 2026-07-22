"use client"

import { useState, useEffect } from "react"
import { ReactNode } from "react"
import { LayoutDashboard, Users, FileText, Clock, CreditCard, Settings, LogOut, Star, Menu, X } from "lucide-react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { toast } from "sonner"
import { useUser } from "@/hooks/use-data"
import { Button } from "@/components/ui/button"
import { Logo } from "@/components/ui/logo"

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()
  const [showMenu, setShowMenu] = useState(false)
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const supabase = createClient()
  const { profile, email } = useUser()

  const handleLogout = async () => {
    toast.loading("Signing out...")
    await supabase.auth.signOut()
    toast.dismiss()
    router.replace("/login")
    router.refresh()
  }

  const navItems = [
    { href: "/dashboard", icon: <LayoutDashboard size={20} />, label: "Dashboard" },
    { href: "/clients", icon: <Users size={20} />, label: "Clients" },
    { href: "/orders", icon: <FileText size={20} />, label: "Orders" },
    { href: "/time", icon: <Clock size={20} />, label: "Time" },
    { href: "/billing", icon: <CreditCard size={20} />, label: "Billing" },
    { href: "/reviews", icon: <Star size={20} />, label: "Reviews" },
  ]

  return (
    <div className="flex h-screen bg-stone-50 overflow-hidden">
      {/* Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="md:hidden fixed inset-0 bg-black/60 z-40 backdrop-blur-sm animate-in fade-in" 
          onClick={() => setIsSidebarOpen(false)} 
        />
      )}

      {/* Sidebar */}
      <aside className={`fixed md:relative top-0 left-0 z-50 h-full w-64 flex flex-col bg-[#0F1115] py-6 px-4 border-r border-stone-800 shrink-0 transition-transform duration-300 ${isSidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}`}>
        <button onClick={() => setIsSidebarOpen(false)} className="md:hidden absolute top-5 right-4 text-stone-400 hover:text-white transition-colors">
          <X size={24} />
        </button>

        <div className="mb-8 px-2 flex items-center gap-3">
          <Logo iconClassName="w-8 h-8 rounded text-white" textClassName="text-white text-lg tracking-wide" />
        </div>
        
        <div className="text-xs font-semibold text-stone-500 uppercase tracking-wider mb-4 px-2 mt-4">Main Menu</div>
        <nav className="flex-1 w-full flex flex-col gap-2">
          {navItems.map((item) => {
            const isActive = pathname.startsWith(item.href)
            return (
              <Link 
                key={item.href} 
                href={item.href} 
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors text-sm font-medium ${isActive ? 'text-white bg-white/10' : 'text-stone-400 hover:text-white hover:bg-white/5'}`}
              >
                {item.icon}
                {item.label}
              </Link>
            )
          })}
        </nav>

        <div className="mt-auto flex flex-col gap-2">
          <div className="bg-white/5 p-4 rounded-xl mb-4 border border-white/10">
            <h4 className="text-white text-sm font-semibold mb-1">Need Help?</h4>
            <p className="text-stone-400 text-xs mb-3">Contact our support team for any inquiries.</p>
            <Link href="/contact" className="w-full text-stone-300 border border-stone-600 bg-transparent hover:bg-white/10 hover:text-white text-xs h-8 rounded-md flex items-center justify-center transition-colors">
              Contact Support
            </Link>
          </div>

          <Link 
            href="/settings" 
            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors text-sm font-medium ${pathname.startsWith('/settings') ? 'text-white bg-white/10' : 'text-stone-400 hover:text-white hover:bg-white/5'}`}
          >
            <Settings size={20} />
            Settings
          </Link>
          
          <div className="relative mt-2 px-1">
            <button 
              onClick={() => setShowMenu(!showMenu)}
              className={`w-full flex items-center gap-3 rounded-lg overflow-hidden transition-all cursor-pointer border-none py-2 px-2 focus:outline-none ${pathname.startsWith('/settings') ? 'bg-white/10' : 'hover:bg-white/5'} text-left`}
            >
              <img src={profile?.avatar_url || "https://ui-avatars.com/api/?name=User&background=random"} alt="Avatar" className="w-8 h-8 rounded-full bg-stone-800" />
              <div className="flex-1 overflow-hidden">
                <p className="text-sm font-medium text-white truncate">{profile?.full_name || "User"}</p>
                <p className="text-xs text-stone-400 truncate">{email || "Loading..."}</p>
              </div>
            </button>
            
            {showMenu && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setShowMenu(false)}></div>
                <div className="absolute bottom-14 left-2 w-[calc(100%-16px)] bg-white rounded-lg shadow-xl border border-stone-200 py-1 z-50 overflow-hidden animate-in fade-in slide-in-from-bottom-2">
                  <button 
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2 transition-colors"
                  >
                    <LogOut size={16} /> Sign out
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </aside>

      {/* Main Wrapper */}
      <div className="flex-1 flex flex-col min-w-0 h-full relative">
        {/* Mobile Header */}
        <div className="md:hidden flex items-center justify-between bg-white border-b border-stone-200 px-4 h-16 shrink-0 z-30">
          <Logo iconClassName="w-8 h-8 rounded text-stone-900" textClassName="text-stone-900 text-lg tracking-wide" />
          <button onClick={() => setIsSidebarOpen(true)} className="text-stone-900 p-2">
            <Menu size={24} />
          </button>
        </div>

        {/* Main Content */}
        <main className="flex-1 overflow-auto flex flex-col relative">
          {children}
        </main>
      </div>
    </div>
  )
}
