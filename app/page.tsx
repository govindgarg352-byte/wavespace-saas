"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { motion, useScroll, useTransform } from "framer-motion"
import { ArrowRight, CheckCircle2, Zap, Shield, Sparkles, FileText, CheckCircle, RefreshCcw, LayoutDashboard, Users, Clock, CreditCard, Star } from "lucide-react"
import { Logo } from "@/components/ui/logo"
import { createClient } from "@/lib/supabase/client"

export default function LandingPage() {
  const { scrollY } = useScroll()
  const opacity = useTransform(scrollY, [0, 500], [1, 0])
  const y = useTransform(scrollY, [0, 500], [0, -100])
  
  const [reviews, setReviews] = useState<any[]>([])

  useEffect(() => {
    const fetchReviews = async () => {
      const supabase = createClient()
      const { data } = await supabase
        .from('reviews')
        .select('*, profiles(full_name, avatar_url)')
        .order('created_at', { ascending: false })
        .limit(3)
      
      if (data && data.length >= 3) {
        setReviews(data)
      } else {
        // Fallback dummy reviews
        setReviews([
          {
            id: '1',
            rating: 5,
            comment: "The interface is breathtaking, and the speed is unmatched. It completely transformed our content pipeline.",
            profiles: { full_name: "Sarah Jenkins", avatar_url: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop" }
          },
          {
            id: '2',
            rating: 5,
            comment: "Being able to track all our content orders in one gorgeous dashboard is an absolute game changer.",
            profiles: { full_name: "David Chen", avatar_url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop" }
          },
          {
            id: '3',
            rating: 5,
            comment: "I've never used a client portal this beautiful. It makes ordering marketing copy genuinely enjoyable.",
            profiles: { full_name: "Elena Rodriguez", avatar_url: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=200&auto=format&fit=crop" }
          }
        ])
      }
    }
    fetchReviews()
  }, [])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  }

  const itemVariants: any = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } }
  }

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 selection:bg-red-100 selection:text-red-900 overflow-x-hidden">
      
      {/* Glassmorphic Navbar */}
      <nav className="fixed top-6 left-1/2 -translate-x-1/2 w-[calc(100%-2rem)] max-w-5xl z-50 border border-stone-200/60 bg-white/80 backdrop-blur-xl rounded-full shadow-lg shadow-stone-200/20">
        <div className="px-3 md:px-6 h-14 md:h-16 flex items-center justify-between">
          <Logo textClassName="text-lg md:text-xl text-stone-900" iconClassName="w-6 h-6 md:w-8 md:h-8" />
          <div className="hidden md:flex gap-8 items-center text-sm font-medium text-stone-600">
            <Link href="#features" className="hover:text-stone-900 transition-colors">Features</Link>
            <Link href="#how-it-works" className="hover:text-stone-900 transition-colors">How it Works</Link>
            <Link href="#pricing" className="hover:text-stone-900 transition-colors">Pricing</Link>
          </div>
          <div className="flex gap-3 md:gap-4 items-center">
            <Link href="/login" className="text-xs md:text-sm font-medium text-stone-600 hover:text-stone-900 transition-colors">
              Sign In
            </Link>
            <Link href="/signup">
              <Button className="bg-stone-900 hover:bg-stone-800 text-white shadow-lg shadow-stone-900/20 rounded-full h-8 md:h-10 px-4 md:px-6 text-xs md:text-sm">
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-40 pb-32 px-6 flex flex-col items-center justify-center text-center overflow-hidden">
        
        {/* Background Video */}
        <div className="absolute inset-0 w-full h-full z-0 opacity-30 pointer-events-none">
          <video 
            autoPlay 
            loop 
            muted 
            playsInline 
            className="w-full h-full object-cover"
          >
            <source src="/just_give_me_the_video_from_.mp4" type="video/mp4" />
          </video>
          {/* Gradient Overlay so text remains readable */}
          <div className="absolute inset-0 bg-gradient-to-b from-stone-50/30 via-stone-50/60 to-stone-50"></div>
        </div>

        <div className="max-w-5xl mx-auto w-full relative z-10">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, ease: "easeOut" }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-50 border border-red-100 text-red-600 text-sm font-medium mb-8"
          >
            <Sparkles size={16} /> Introducing the new standard in content delivery
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
            className="text-5xl sm:text-6xl md:text-8xl font-extrabold tracking-tighter leading-[1.1] mb-8"
          >
            Scale your content. <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-400">Without the chaos.</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
            className="text-xl md:text-2xl text-stone-500 max-w-2xl mx-auto mb-12 font-light"
          >
            The premium client portal to request, track, and approve high-converting copy for your brand in one beautiful workspace.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-20"
          >
            <Link href="/signup">
              <Button size="lg" className="h-14 px-8 text-lg bg-[#FF3B30] hover:bg-[#FF3B30]/90 text-white rounded-full shadow-xl shadow-red-500/20 group">
                Start Your Project <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link href="/login">
              <Button size="lg" variant="outline" className="h-14 px-8 text-lg rounded-full bg-white/50 backdrop-blur-sm border-stone-200 hover:bg-stone-100 text-stone-700">
                Client Portal
              </Button>
            </Link>
          </motion.div>

          {/* Authentic Dashboard UI Mockup */}
          <div className="relative mx-auto rounded-xl shadow-2xl overflow-hidden border border-stone-200 bg-white max-w-5xl flex flex-col text-left">
             <div className="h-10 bg-stone-100 border-b border-stone-200 flex items-center px-4 gap-2 shrink-0">
                <div className="w-3 h-3 rounded-full bg-red-400"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                <div className="w-3 h-3 rounded-full bg-green-400"></div>
                <div className="mx-auto text-xs text-stone-400 font-medium bg-white px-24 py-1 rounded-md border border-stone-200 shadow-sm">wavespace.app</div>
             </div>
             
             <div className="flex h-[550px]">
                {/* Mock Sidebar */}
                <div className="hidden md:flex w-56 bg-[#0F1115] shrink-0 flex-col py-6 px-4 border-r border-stone-800">
                   <div className="mb-8 items-center gap-3 w-full">
                     <div className="w-8 h-8 bg-white/10 rounded flex items-center justify-center text-white font-bold text-xs">/ /</div>
                     <span className="text-white font-bold text-sm tracking-wide">Wavespace</span>
                   </div>
                   <div className="flex flex-col gap-4 text-stone-400 w-full">
                     <div className="flex items-center gap-3 px-2 py-2 rounded-lg bg-white/10 text-white"><LayoutDashboard size={18} /> <span className="hidden md:block text-sm font-medium">Dashboard</span></div>
                     <div className="flex items-center gap-3 px-2 py-2"><Users size={18} /> <span className="hidden md:block text-sm font-medium">Clients</span></div>
                     <div className="flex items-center gap-3 px-2 py-2"><FileText size={18} /> <span className="hidden md:block text-sm font-medium">Orders</span></div>
                     <div className="flex items-center gap-3 px-2 py-2"><Clock size={18} /> <span className="hidden md:block text-sm font-medium">Time</span></div>
                     <div className="flex items-center gap-3 px-2 py-2"><CreditCard size={18} /> <span className="hidden md:block text-sm font-medium">Billing</span></div>
                   </div>
                </div>

                {/* Mock Main Content */}
                <div className="flex-1 bg-stone-50 p-4 md:p-6 overflow-hidden pointer-events-none select-none flex flex-col gap-6">
                   <div>
                     <h2 className="text-xl md:text-2xl font-bold text-stone-900 mb-1">Dashboard Overview</h2>
                     <p className="text-xs text-stone-500 font-medium">Welcome back. Here is what's happening with your projects today.</p>
                   </div>
                   
                   <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
                     <div className="bg-white border border-stone-200 rounded-xl p-3 md:p-4 shadow-sm flex flex-col justify-between">
                       <p className="text-xs font-medium text-stone-500">Total Revenue</p>
                       <p className="text-2xl font-bold text-stone-900 mt-2">$24,500</p>
                       <p className="text-[10px] text-green-500 font-medium mt-1">+12.5% from last month</p>
                     </div>
                     <div className="bg-white border border-stone-200 rounded-xl p-3 md:p-4 shadow-sm flex flex-col justify-between">
                       <p className="text-xs font-medium text-stone-500">Active Orders</p>
                       <p className="text-2xl font-bold text-stone-900 mt-2">12</p>
                       <p className="text-[10px] text-stone-500 font-medium mt-1">+3 new in last 30 days</p>
                     </div>
                     <div className="bg-white border border-stone-200 rounded-xl p-3 md:p-4 shadow-sm flex flex-col justify-between">
                       <p className="text-xs font-medium text-stone-500">Completed Orders</p>
                       <p className="text-2xl font-bold text-stone-900 mt-2">108</p>
                       <p className="text-[10px] text-stone-500 font-medium mt-1">Total lifetime completion</p>
                     </div>
                     <div className="bg-white border border-stone-200 rounded-xl p-3 md:p-4 shadow-sm flex flex-col justify-between">
                       <p className="text-xs font-medium text-stone-500">Active Clients</p>
                       <p className="text-2xl font-bold text-stone-900 mt-2">8</p>
                       <p className="text-[10px] text-stone-500 font-medium mt-1">+2 new this month</p>
                     </div>
                   </div>

                   <div className="flex flex-col md:grid md:grid-cols-3 gap-4 md:gap-6 flex-1 pb-4">
                     <div className="w-full md:col-span-2 bg-white border border-stone-200 rounded-xl shadow-sm p-4 md:p-5 flex flex-col min-h-[200px]">
                       <div className="font-semibold text-stone-900 mb-4 text-sm">Revenue Overview</div>
                       {/* Mock Chart */}
                       <div className="flex-1 relative border-b border-l border-stone-100 flex items-end justify-between px-2 pt-8 pb-1">
                          <div className="absolute top-0 left-0 w-full border-t border-dashed border-stone-100"></div>
                          <div className="absolute top-1/2 left-0 w-full border-t border-dashed border-stone-100"></div>
                          
                          {/* Simulated SVG Area Chart */}
                          <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 100">
                            <defs>
                              <linearGradient id="mockGradient" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#FF3B30" stopOpacity="0.3"></stop>
                                <stop offset="100%" stopColor="#FF3B30" stopOpacity="0"></stop>
                              </linearGradient>
                            </defs>
                            <path d="M0,100 L0,70 Q15,60 25,80 T50,40 T75,50 T100,20 L100,100 Z" fill="url(#mockGradient)" stroke="none" />
                            <path d="M0,70 Q15,60 25,80 T50,40 T75,50 T100,20" fill="none" stroke="#FF3B30" strokeWidth="2" />
                          </svg>
                          
                          <div className="text-[9px] text-stone-400 z-10 relative">Jan</div>
                          <div className="text-[9px] text-stone-400 z-10 relative">Feb</div>
                          <div className="text-[9px] text-stone-400 z-10 relative">Mar</div>
                          <div className="text-[9px] text-stone-400 z-10 relative">Apr</div>
                          <div className="text-[9px] text-stone-400 z-10 relative">May</div>
                          <div className="text-[9px] text-stone-400 z-10 relative">Jun</div>
                       </div>
                     </div>
                     <div className="w-full md:col-span-1 bg-white border border-stone-200 rounded-xl shadow-sm p-4 md:p-5">
                       <div className="font-semibold text-stone-900 mb-4 text-sm">Recent Activity</div>
                       <div className="space-y-4">
                         <div className="flex gap-3">
                           <div className="w-2 h-2 mt-1 rounded-full bg-blue-500 shrink-0"></div>
                           <div>
                             <p className="text-xs font-semibold text-stone-900">New order submitted</p>
                             <p className="text-[10px] text-stone-500">Q3 Marketing Blog Post</p>
                           </div>
                         </div>
                         <div className="flex gap-3">
                           <div className="w-2 h-2 mt-1 rounded-full bg-green-500 shrink-0"></div>
                           <div>
                             <p className="text-xs font-semibold text-stone-900">Invoice Paid</p>
                             <p className="text-[10px] text-stone-500">Payment of $1,500 received</p>
                           </div>
                         </div>
                       </div>
                     </div>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section id="how-it-works" className="py-32 px-6 bg-stone-900 text-white relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">How it works</h2>
            <p className="text-xl text-stone-400 max-w-2xl mx-auto">Three simple steps to getting premium content.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { icon: <FileText className="w-8 h-8 text-[#FF3B30]" />, title: "1. Request", desc: "Fill out a quick brief for your content needs. Select tone, target audience, and word count." },
              { icon: <RefreshCcw className="w-8 h-8 text-[#FF3B30]" />, title: "2. Review", desc: "Track the progress in your dashboard. We'll write the content and send it for your review." },
              { icon: <CheckCircle className="w-8 h-8 text-[#FF3B30]" />, title: "3. Approve", desc: "Request revisions with one click or approve and download the final polished copy instantly." }
            ].map((step, i) => (
              <div key={i} className="text-center relative">
                {i !== 2 && <div className="hidden md:block absolute top-12 left-[60%] w-full h-[2px] bg-gradient-to-r from-stone-800 to-transparent" />}
                <div className="w-24 h-24 mx-auto bg-stone-800 rounded-full flex items-center justify-center mb-8 relative z-10 border-4 border-stone-900 shadow-xl">
                  {step.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4">{step.title}</h3>
                <p className="text-stone-400 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-32 px-6 bg-stone-50 relative z-10 border-y border-stone-200">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 text-stone-900">Built for fast-moving teams</h2>
            <p className="text-xl text-stone-500 max-w-2xl mx-auto">Everything you need to manage content pipelines, from brief to final delivery.</p>
          </div>

          <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: <Zap className="w-8 h-8 text-amber-500" />, title: "Lightning Fast Ordering", desc: "Submit detailed briefs in seconds. Our streamlined intake forms ensure we get exactly what we need to start writing." },
              { icon: <CheckCircle2 className="w-8 h-8 text-green-500" />, title: "1-Click Approvals", desc: "Review content right in the dashboard. Request revisions or approve and download files with a single click." },
              { icon: <Shield className="w-8 h-8 text-blue-500" />, title: "Enterprise Grade", desc: "Your data is secure. Role-based access, SSO ready, and fully encrypted pipelines for peace of mind." }
            ].map((feature, i) => (
              <motion.div key={i} variants={itemVariants} whileHover={{ y: -10 }} className="bg-white border border-stone-200 p-8 rounded-3xl transition-all hover:shadow-xl hover:shadow-stone-200/50">
                <div className="w-16 h-16 rounded-2xl bg-stone-50 flex items-center justify-center mb-6 shadow-sm border border-stone-100">
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4 text-stone-900">{feature.title}</h3>
                <p className="text-stone-500 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Pricing Section - Multi Tier */}
      <section id="pricing" className="py-32 px-6 bg-white relative z-10">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 text-stone-900">Simple, transparent pricing</h2>
          <p className="text-xl text-stone-500 max-w-2xl mx-auto mb-16">Start scaling your content immediately. Choose the plan that fits your needs.</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Starter */}
            <div className="bg-white border border-stone-200 rounded-3xl p-8 shadow-sm flex flex-col text-left">
               <h3 className="text-xl font-bold mb-2">Starter</h3>
               <p className="text-stone-500 text-sm mb-6 h-10">For individuals needing occasional content.</p>
               <div className="text-4xl font-extrabold mb-8">$50<span className="text-lg text-stone-500 font-medium">/asset</span></div>
               <ul className="space-y-4 text-sm mb-8 flex-1">
                 <li className="flex items-center gap-3"><CheckCircle2 className="w-4 h-4 text-green-500"/> Standard Delivery (5 days)</li>
                 <li className="flex items-center gap-3"><CheckCircle2 className="w-4 h-4 text-green-500"/> 1 Round of Revisions</li>
                 <li className="flex items-center gap-3"><CheckCircle2 className="w-4 h-4 text-green-500"/> Client Portal Access</li>
               </ul>
               <Link href="/signup">
                 <Button variant="outline" className="w-full h-12 text-md rounded-xl">Get Started</Button>
               </Link>
            </div>

            {/* Pro */}
            <div className="bg-stone-950 border border-stone-800 rounded-3xl p-8 shadow-2xl flex flex-col text-left relative transform md:-translate-y-4">
               <div className="absolute top-0 inset-x-0 h-1 bg-[#FF3B30] rounded-t-3xl" />
               <div className="absolute top-4 right-6 bg-[#FF3B30]/20 text-[#FF3B30] text-xs font-bold px-3 py-1 rounded-full">MOST POPULAR</div>
               <h3 className="text-xl font-bold mb-2 text-white">Pro</h3>
               <p className="text-stone-400 text-sm mb-6 h-10">For agencies and growing startups.</p>
               <div className="text-4xl font-extrabold mb-8 text-white">$150<span className="text-lg text-stone-400 font-medium">/asset</span></div>
               <ul className="space-y-4 text-sm mb-8 flex-1 text-stone-300">
                 <li className="flex items-center gap-3"><CheckCircle2 className="w-4 h-4 text-[#FF3B30]"/> Fast Delivery (48 hours)</li>
                 <li className="flex items-center gap-3"><CheckCircle2 className="w-4 h-4 text-[#FF3B30]"/> Unlimited Revisions</li>
                 <li className="flex items-center gap-3"><CheckCircle2 className="w-4 h-4 text-[#FF3B30]"/> SEO Optimization</li>
                 <li className="flex items-center gap-3"><CheckCircle2 className="w-4 h-4 text-[#FF3B30]"/> Native English Writers</li>
               </ul>
               <Link href="/signup">
                 <Button className="w-full h-12 text-md bg-[#FF3B30] hover:bg-[#FF3B30]/90 text-white rounded-xl">Get Started</Button>
               </Link>
            </div>

            {/* Enterprise */}
            <div className="bg-white border border-stone-200 rounded-3xl p-8 shadow-sm flex flex-col text-left">
               <h3 className="text-xl font-bold mb-2">Enterprise</h3>
               <p className="text-stone-500 text-sm mb-6 h-10">For high-volume content operations.</p>
               <div className="text-4xl font-extrabold mb-8 text-stone-900">Custom</div>
               <ul className="space-y-4 text-sm mb-8 flex-1">
                 <li className="flex items-center gap-3"><CheckCircle2 className="w-4 h-4 text-green-500"/> Volume Discounts</li>
                 <li className="flex items-center gap-3"><CheckCircle2 className="w-4 h-4 text-green-500"/> Dedicated Account Manager</li>
                 <li className="flex items-center gap-3"><CheckCircle2 className="w-4 h-4 text-green-500"/> API Access</li>
                 <li className="flex items-center gap-3"><CheckCircle2 className="w-4 h-4 text-green-500"/> Custom Strategy</li>
               </ul>
               <Link href="/signup">
                 <Button variant="outline" className="w-full h-12 text-md rounded-xl">Contact Sales</Button>
               </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-32 px-6 bg-stone-100 relative z-10 border-t border-stone-200">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 text-stone-900">Loved by the best</h2>
          <p className="text-xl text-stone-500 max-w-2xl mx-auto mb-16">See why top agencies and brands trust Wavespace.</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {reviews.map((review) => (
              <div key={review.id} className="bg-white p-8 rounded-3xl border border-stone-200 shadow-sm flex flex-col text-left relative overflow-hidden transition-all hover:shadow-md">
                <div className="flex gap-1 mb-6">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-stone-700 text-lg mb-8 italic flex-1">"{review.comment}"</p>
                <div className="flex items-center gap-4">
                  <img 
                    src={review.profiles?.avatar_url?.startsWith('https://') ? review.profiles.avatar_url : "https://ui-avatars.com/api/?name=User&background=random"} 
                    alt={review.profiles?.full_name || "User"} 
                    className="w-12 h-12 rounded-full border-2 border-stone-100 object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h4 className="text-stone-900 font-semibold">{review.profiles?.full_name || "Verified Client"}</h4>
                    <p className="text-stone-500 text-sm">Customer</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 px-6 bg-white relative z-10 border-t border-stone-200">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 text-stone-900">Get in Touch</h2>
          <p className="text-xl text-stone-500 max-w-2xl mx-auto mb-16">Have questions before you start? Our team is ready to help you scale your content strategy.</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
            <div className="bg-stone-50 p-8 rounded-3xl border border-stone-200 shadow-sm flex flex-col items-start">
              <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center mb-6">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
              </div>
              <h3 className="text-xl font-bold mb-2 text-stone-900">Email Sales</h3>
              <p className="text-stone-500 mb-6">Chat with our sales team about enterprise options or custom volume discounts.</p>
              <a href="mailto:sales@wavespace.com" className="font-semibold text-blue-600 hover:underline mt-auto">sales@wavespace.com &rarr;</a>
            </div>

            <div className="bg-stone-50 p-8 rounded-3xl border border-stone-200 shadow-sm flex flex-col items-start">
              <div className="w-12 h-12 rounded-full bg-green-100 text-green-600 flex items-center justify-center mb-6">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
              </div>
              <h3 className="text-xl font-bold mb-2 text-stone-900">Support Center</h3>
              <p className="text-stone-500 mb-6">Existing client? Log in to your portal and visit the contact page for prioritized 24/7 support.</p>
              <Link href="/login" className="font-semibold text-green-600 hover:underline mt-auto">Go to Client Portal &rarr;</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-stone-950 text-stone-500 py-12 text-center border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between">
          <Logo iconClassName="w-6 h-6 rounded" textClassName="text-white text-xl" />
          <p>&copy; {new Date().getFullYear()} Wavespace Inc. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
