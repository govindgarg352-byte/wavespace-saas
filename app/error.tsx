"use client"

import { useEffect } from "react"
import { Button } from "@/components/ui/button"

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="min-h-screen flex items-center justify-center bg-stone-50 p-4">
      <div className="text-center space-y-4">
        <h2 className="text-2xl font-bold text-stone-900">Something went wrong!</h2>
        <p className="text-stone-500 max-w-md mx-auto">
          We encountered an unexpected error while trying to load this page.
        </p>
        <Button onClick={() => reset()} className="bg-[#FF3B30] hover:bg-[#FF3B30]/90 text-white">
          Try again
        </Button>
      </div>
    </div>
  )
}
