"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Eye, EyeOff } from "lucide-react"
import { createClient } from "@/lib/supabase/client"
import { Logo } from "@/components/ui/logo"
import { toast } from "sonner"

export default function ResetPasswordPage() {
  const router = useRouter()
  const supabase = createClient()
  
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (password !== confirmPassword) {
      setError("Passwords do not match")
      return
    }

    if (password.length < 8) {
      setError("Password must be at least 8 characters")
      return
    }

    setLoading(true)
    setError(null)
    
    try {
      const { error } = await supabase.auth.updateUser({
        password: password
      })

      if (error) throw error
      
      toast.success("Password updated successfully!")
      router.push("/dashboard")
      
    } catch (err: any) {
      setError(err.message || "Failed to update password.")
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-stone-50 p-4">
      <Card className="w-full max-w-sm border-stone-200 shadow-xl shadow-stone-200/50 rounded-2xl">
        <CardHeader className="text-center pt-8">
          <div className="flex justify-center mb-4">
            <Logo showText={false} iconClassName="w-12 h-12 rounded-xl" />
          </div>
          <CardTitle className="text-2xl font-bold">Reset Password</CardTitle>
          <CardDescription>Please enter your new password</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6 pb-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="password">New Password</Label>
              <div className="relative">
                <Input 
                  id="password" type={showPassword ? "text" : "password"} required 
                  value={password} onChange={e => setPassword(e.target.value)} className="h-11 pr-10" 
                />
                <button 
                  type="button" 
                  onClick={() => setShowPassword(!showPassword)} 
                  className="absolute right-3 top-1/2 -transtone-y-1/2 text-stone-400 hover:text-stone-600 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="confirmPassword">Confirm Password</Label>
              <Input 
                id="confirmPassword" type={showPassword ? "text" : "password"} required 
                value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} className="h-11" 
              />
            </div>
            
            {error && <div className="text-sm text-red-500 font-medium">{error}</div>}

            <Button type="submit" isLoading={loading} className="w-full h-11 bg-[#FF3B30] hover:bg-[#FF3B30]/90 text-white rounded-lg mt-2">
              Update Password
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
