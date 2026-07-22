"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Loader2, Eye, EyeOff, Quote } from "lucide-react"
import { createClient } from "@/lib/supabase/client"
import { Logo } from "@/components/ui/logo"
import { toast } from "sonner"

export default function LoginPage() {
  const router = useRouter()
  const supabase = createClient()
  
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [attempts, setAttempts] = useState(0)
  const [lockoutUntil, setLockoutUntil] = useState<number | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    // Client-side rate limiting: lock out after 5 failed attempts for 60 seconds
    if (lockoutUntil && Date.now() < lockoutUntil) {
      const secs = Math.ceil((lockoutUntil - Date.now()) / 1000)
      setError(`Too many attempts. Please try again in ${secs} seconds.`)
      return
    }
    
    setLoading(true)
    setError(null)
    
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      })

      if (error) throw error
      
      setAttempts(0)
      window.location.href = "/dashboard"
      
    } catch (err: any) {
      const newAttempts = attempts + 1
      setAttempts(newAttempts)
      if (newAttempts >= 5) {
        setLockoutUntil(Date.now() + 60000)
        setError("Too many failed attempts. Please try again in 60 seconds.")
      } else {
        // Normalize error messages to prevent user enumeration
        setError("Invalid email or password. Please try again.")
      }
      setLoading(false)
    }
  }

  const handleForgotPassword = async () => {
    if (!email) {
      toast.error("Please enter your email address first")
      return
    }

    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/reset-password`,
      })
      
      if (error) throw error
      toast.success("Password reset email sent!")
    } catch (err: any) {
      toast.error(err.message || "Failed to send reset email")
    }
  }

  return (
    <div className="relative min-h-screen w-full flex items-center overflow-hidden bg-stone-900">
      
      {/* Seamless Fullscreen Video Background */}
      <video 
        autoPlay 
        loop 
        muted 
        playsInline
        className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-screen"
      >
        <source src="/login-bg.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-gradient-to-r from-stone-900 via-stone-900/80 to-stone-900/40"></div>
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>

      <Link href="/" className="absolute top-8 left-8 z-20 text-sm font-medium text-white/70 hover:text-white transition-colors flex items-center gap-2 drop-shadow-md">
        &larr; Back to Home
      </Link>

      {/* Main Content Container */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-12 flex flex-col lg:flex-row items-center justify-between gap-16 py-12">
        
        {/* Left Side: Floating Glassmorphic Auth Form */}
        <div className="w-full max-w-md bg-white/10 backdrop-blur-xl border border-white/20 p-10 rounded-3xl shadow-[0_8px_32px_0_rgba(0,0,0,0.3)]">
          <div className="mb-8">
            <Logo showText={true} iconClassName="w-10 h-10 rounded-xl bg-white text-stone-900" textClassName="text-2xl text-white drop-shadow-md" />
          </div>
          
          <h1 className="text-3xl font-bold tracking-tight text-white mb-2 drop-shadow-sm">Welcome back</h1>
          <p className="text-white/70 mb-8">Enter your credentials to access your workspace.</p>
          
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-white font-medium">Email Address</Label>
              <Input 
                id="email" type="email" placeholder="name@company.com" required 
                value={email} onChange={e => setEmail(e.target.value)} 
                className="h-12 bg-black/20 border-white/20 text-white placeholder:text-white/40 focus-visible:ring-white focus-visible:border-white rounded-xl px-4 backdrop-blur-md" 
              />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password" className="text-white font-medium">Password</Label>
                <button 
                  type="button" 
                  onClick={handleForgotPassword}
                  className="text-xs font-semibold text-white/80 hover:text-white transition-colors underline"
                >
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <Input 
                  id="password" type={showPassword ? "text" : "password"} placeholder="••••••••" required 
                  value={password} onChange={e => setPassword(e.target.value)} 
                  className="h-12 bg-black/20 border-white/20 text-white placeholder:text-white/40 focus-visible:ring-white focus-visible:border-white rounded-xl px-4 pr-12 backdrop-blur-md" 
                />
                <button 
                  type="button" 
                  onClick={() => setShowPassword(!showPassword)} 
                  className="absolute right-4 top-1/2 -transtone-y-1/2 text-white/60 hover:text-white transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>
            
            {error && <div className="p-3 bg-red-500/20 border border-red-500/30 rounded-lg text-sm text-white font-medium backdrop-blur-sm">{error}</div>}

            <Button type="submit" disabled={loading} className="w-full h-12 bg-white hover:bg-white/90 text-stone-900 rounded-xl shadow-xl font-bold text-base mt-4 transition-all hover:-transtone-y-0.5">
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Sign In"}
            </Button>
          </form>
          
          <div className="mt-8 text-center text-sm font-medium text-white/70">
            Don't have an account?{" "}
            <Link href="/signup" className="text-white font-semibold hover:underline">
              Sign up for free
            </Link>
          </div>
        </div>

        {/* Right Side: Showcase */}
        <div className="hidden lg:flex flex-col justify-center w-full max-w-lg">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/20 backdrop-blur-md flex items-center justify-center shadow-lg shadow-black/20">
              <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <span className="text-white/90 font-semibold tracking-wide text-sm uppercase drop-shadow-md">Wavespace Premium</span>
          </div>

          <div className="bg-black/20 backdrop-blur-2xl border border-white/10 rounded-3xl p-8 shadow-2xl">
            <Quote className="text-white/40 w-12 h-12 mb-6 drop-shadow-md" />
            <p className="text-white/95 text-3xl font-medium leading-relaxed mb-8 drop-shadow-sm">
              "Switching to Wavespace transformed how we manage our content pipelines. The interface is breathtaking, and the speed is unmatched."
            </p>
            <div className="flex items-center gap-4">
              <img 
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop" 
                alt="Sarah Jenkins" 
                className="w-14 h-14 rounded-full border-2 border-white/20 object-cover shadow-lg"
              />
              <div>
                <h4 className="text-white text-lg font-semibold drop-shadow-md">Sarah Jenkins</h4>
                <p className="text-white/70 text-sm drop-shadow-md">Marketing Director @ TechFlow</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}
