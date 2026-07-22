"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Mail } from "lucide-react"

export default function VerifyPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-stone-50 p-4">
      <Card className="w-full max-w-sm border-stone-200 shadow-xl shadow-stone-200/50 rounded-2xl text-center">
        <CardHeader className="pt-8">
          <div className="w-16 h-16 rounded-full bg-stone-100 flex items-center justify-center text-stone-600 mx-auto mb-4 border border-stone-200">
            <Mail size={32} />
          </div>
          <CardTitle className="text-2xl font-bold">Check your email</CardTitle>
          <CardDescription>We sent a magic link to your email address. Click the link to securely sign in.</CardDescription>
        </CardHeader>
        <CardContent className="pb-8">
          <Link href="/login">
            <Button variant="outline" className="w-full h-11 rounded-lg">
              Back to login
            </Button>
          </Link>
        </CardContent>
      </Card>
    </div>
  )
}
