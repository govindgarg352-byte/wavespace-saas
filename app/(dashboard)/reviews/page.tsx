"use client"

import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Loader2, Star, Quote, MessageSquarePlus } from "lucide-react"
import { toast } from "sonner"
import { motion, AnimatePresence } from "framer-motion"

export default function ReviewsPage() {
  const supabase = createClient()
  const [reviews, setReviews] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [user, setUser] = useState<any>(null)
  const [isFormOpen, setIsFormOpen] = useState(false)
  
  // Form State
  const [rating, setRating] = useState(5)
  const [comment, setComment] = useState("")

  useEffect(() => {
    const fetchUserAndReviews = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      setUser(user)
      
      const { data, error } = await supabase
        .from('reviews')
        .select('*, profiles(full_name, avatar_url)')
        .order('created_at', { ascending: false })
      
      if (error) {
        console.error("Error fetching reviews:", error)
        setReviews([])
      } else if (data) {
        setReviews(data)
      }
      setLoading(false)
    }
    
    fetchUserAndReviews()
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!user) return toast.error("You must be logged in to review")
    if (!comment) return toast.error("Please provide a comment")

    setSubmitting(true)
    
    const { data, error } = await supabase
      .from('reviews')
      .insert([
        { user_id: user.id, rating, comment }
      ])
      .select('*, profiles(full_name, avatar_url)')
      .single()

    setSubmitting(false)

    if (error) {
      console.error(error)
      toast.error("Failed to submit review: " + error.message)
    } else {
      toast.success("Thank you! Your review has been published.")
      setComment("")
      setIsFormOpen(false)
      if (data) setReviews([data, ...reviews])
    }
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-12">
      
      {/* Premium Header */}
      <div className="relative bg-white rounded-3xl border border-stone-200 overflow-hidden shadow-sm">
        <div className="absolute inset-0 bg-gradient-to-r from-[#FF3B30]/5 to-orange-500/5"></div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#FF3B30]/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2"></div>
        
        <div className="relative p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-stone-900 tracking-tight mb-3">Client Reviews</h1>
            <p className="text-stone-500 text-lg max-w-xl">See what others are saying about their experience, or share your own thoughts to help us improve.</p>
          </div>
          <Button 
            onClick={() => setIsFormOpen(!isFormOpen)} 
            className="shrink-0 bg-stone-900 hover:bg-stone-800 text-white shadow-lg h-12 px-6 rounded-xl flex items-center gap-2"
          >
            <MessageSquarePlus className="w-5 h-5" />
            Write a Review
          </Button>
        </div>
      </div>

      {/* Expandable Form */}
      <AnimatePresence>
        {isFormOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="bg-white border border-stone-200 rounded-3xl p-8 shadow-md relative">
              <div className="absolute top-8 right-8 text-stone-200">
                <Star className="w-24 h-24 opacity-20" />
              </div>
              <h2 className="text-2xl font-bold text-stone-900 mb-6">Leave your feedback</h2>
              
              <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl relative z-10">
                <div className="space-y-4">
                  <Label className="text-stone-700 font-semibold">How would you rate your experience?</Label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        className={`p-1 transition-all transform hover:scale-110 ${rating >= star ? 'text-amber-400 drop-shadow-sm' : 'text-stone-200 hover:text-amber-300'}`}
                      >
                        <Star className="w-10 h-10 fill-current" />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <Label htmlFor="comment" className="text-stone-700 font-semibold">Your thoughts</Label>
                  <textarea
                    id="comment"
                    rows={4}
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Tell us about the quality of the content, the speed of delivery, or anything else..."
                    className="w-full rounded-2xl border border-stone-200 bg-stone-50 px-5 py-4 text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-[#FF3B30]/20 focus:border-[#FF3B30] transition-all resize-none"
                    required
                  />
                </div>

                <div className="flex justify-end gap-3 pt-2">
                  <Button type="button" variant="ghost" onClick={() => setIsFormOpen(false)} className="h-12 px-6 rounded-xl">
                    Cancel
                  </Button>
                  <Button type="submit" disabled={submitting} className="bg-[#FF3B30] hover:bg-[#FF3B30]/90 text-white shadow-lg shadow-[#FF3B30]/20 h-12 px-8 rounded-xl font-semibold transition-all">
                    {submitting ? <Loader2 className="w-5 h-5 animate-spin mr-2" /> : null}
                    {submitting ? "Publishing..." : "Publish Review"}
                  </Button>
                </div>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Feed */}
      <div>
        {loading ? (
          <div className="flex justify-center p-20">
            <Loader2 className="w-10 h-10 animate-spin text-stone-300" />
          </div>
        ) : reviews.length === 0 ? (
          <div className="flex flex-col items-center justify-center text-center p-20 border-2 border-dashed border-stone-200 rounded-3xl bg-white/50">
            <div className="w-20 h-20 bg-stone-100 rounded-full flex items-center justify-center mb-6 text-stone-300">
              <Star className="w-10 h-10" />
            </div>
            <h3 className="text-xl font-bold text-stone-900 mb-2">No reviews yet</h3>
            <p className="text-stone-500 max-w-sm mb-6">Looks like it's quiet here. Be the first to share your experience with the community!</p>
            <Button onClick={() => setIsFormOpen(true)} variant="outline" className="rounded-full">
              Write the first review
            </Button>
          </div>
        ) : (
          <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
            {reviews.map((review, i) => (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                key={review.id} 
                className="bg-white p-6 rounded-3xl border border-stone-200 shadow-sm hover:shadow-md transition-shadow break-inside-avoid"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="flex gap-1">
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <Quote className="text-stone-100 w-8 h-8 -mt-2 -mr-1" />
                </div>
                
                <p className="text-stone-700 leading-relaxed italic mb-6">"{review.comment}"</p>
                
                <div className="flex items-center gap-3">
                  <img 
                    src={review.profiles?.avatar_url?.startsWith('https://') ? review.profiles.avatar_url : "https://ui-avatars.com/api/?name=User&background=random"} 
                    alt={review.profiles?.full_name || "User"} 
                    className="w-10 h-10 rounded-full border border-stone-100 object-cover bg-stone-50"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h4 className="text-stone-900 font-bold text-sm">{review.profiles?.full_name || "Verified Client"}</h4>
                    <p className="text-stone-500 text-xs font-medium">{new Date(review.created_at).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

    </div>
  )
}

