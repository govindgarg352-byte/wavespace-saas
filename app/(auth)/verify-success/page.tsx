"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { CheckCircle2 } from "lucide-react"

export default function VerifySuccessPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-stone-50 p-4">
      <Card className="w-full max-w-sm border-stone-200 shadow-xl shadow-stone-200/50 rounded-2xl text-center">
        <CardHeader className="pt-8">
          <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center text-green-500 mx-auto mb-4">
            <CheckCircle2 size={32} />
          </div>
          <CardTitle className="text-2xl font-bold">Email Verified!</CardTitle>
          <CardDescription>Your account has been successfully confirmed.</CardDescription>
        </CardHeader>
        <CardContent className="pb-8">
          <Link href="/dashboard">
            <Button className="w-full h-11 bg-stone-900 hover:bg-stone-800 text-white rounded-lg">
              Go to Dashboard
            </Button>
          </Link>
        </CardContent>
      </Card>
    </div>
  )
}
