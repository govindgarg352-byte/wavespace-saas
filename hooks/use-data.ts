import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'

const supabase = createClient()

export function useOrders() {
  const [orders, setOrders] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchOrders() {
      const { data } = await supabase.from('orders').select('*').order('created_at', { ascending: false })
      setOrders(data || [])
      setLoading(false)
    }
    fetchOrders()
  }, [])

  return { orders, loading }
}

export function useUser() {
  const [profile, setProfile] = useState<any>(null)
  const [email, setEmail] = useState<string | null>(null)
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchUser() {
      const { data: { user } } = await supabase.auth.getUser()
      if (user) {
        setUser(user)
        setEmail(user.email || null)
        const { data } = await supabase.from('profiles').select('*').eq('id', user.id).single()
        setProfile(data)
      }
      setLoading(false)
    }
    fetchUser()
  }, [])

  return { profile, email, user, loading }
}

export function useClients() {
  const [clients, setClients] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchClients() {
      const { data } = await supabase.from('clients').select('*').order('created_at', { ascending: false })
      setClients(data || [])
      setLoading(false)
    }
    fetchClients()
  }, [])

  return { clients, loading }
}

export function useTimeEntries() {
  const [entries, setEntries] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchTime() {
      const { data } = await supabase.from('time_entries').select('*').order('created_at', { ascending: false })
      setEntries(data || [])
      setLoading(false)
    }
    fetchTime()
  }, [])

  return { entries, loading }
}

export function useInvoices() {
  const [invoices, setInvoices] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchInvoices() {
      const { data } = await supabase.from('invoices').select('*').order('created_at', { ascending: false })
      setInvoices(data || [])
      setLoading(false)
    }
    fetchInvoices()
  }, [])

  return { invoices, loading }
}

// Add the missing useData hook for the Dashboard!
export function useData() {
  const [metrics, setMetrics] = useState<any>({
    revenue: { value: "$0", subtitle: "" },
    activeOrders: { value: 0, subtitle: "" },
    completedOrders: { value: 0, subtitle: "" },
    activeClients: { value: 0, subtitle: "" }
  })
  const [chartData, setChartData] = useState<any[]>([])
  const [recentActivity, setRecentActivity] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchMetrics() {
      // Fetch some real metrics from Supabase
      const { data: orders } = await supabase.from('orders').select('*').order('created_at', { ascending: false })
      const { data: invoices } = await supabase.from('invoices').select('*').order('created_at', { ascending: false })
      const { count: clientsCount } = await supabase.from('clients').select('*', { count: 'exact', head: true })
      
      const active = orders?.filter(o => o.status !== 'completed' && o.status !== 'accepted').length || 0
      const completed = orders?.filter(o => o.status === 'completed' || o.status === 'accepted').length || 0
      
      // Calculate revenue from invoices (assuming amount is a string like "$150.00")
      let rev = 0
      invoices?.forEach(inv => {
        if (inv.status === 'Paid') {
          const num = parseFloat(inv.amount.replace(/[^0-9.-]+/g,""))
          if (!isNaN(num)) rev += num
        }
      })

      // Generate Chart Data from Paid invoices by month
      const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
      const monthlyData: Record<string, { revenue: number, orders: number }> = {}
      
      // Initialize with 0
      const currentMonthIndex = new Date().getMonth()
      for(let i = 5; i >= 0; i--) {
        const d = new Date()
        d.setMonth(currentMonthIndex - i)
        monthlyData[months[d.getMonth()]] = { revenue: 0, orders: 0 }
      }

      invoices?.forEach(inv => {
        if (inv.status === 'Paid') {
          const date = new Date(inv.created_at)
          const month = months[date.getMonth()]
          if (monthlyData[month]) {
            const num = parseFloat(inv.amount.replace(/[^0-9.-]+/g,""))
            if (!isNaN(num)) monthlyData[month].revenue += num
          }
        }
      })
      
      orders?.forEach(order => {
        const date = new Date(order.created_at)
        const month = months[date.getMonth()]
        if (monthlyData[month]) {
          monthlyData[month].orders += 1
        }
      })

      const finalChartData = Object.keys(monthlyData).map(k => ({
        name: k,
        ...monthlyData[k]
      }))

      // Generate Recent Activity
      const activities: any[] = []
      
      orders?.slice(0, 5).forEach(o => {
        activities.push({
          date: new Date(o.created_at),
          time: new Date(o.created_at).toLocaleDateString(),
          title: o.status === 'completed' || o.status === 'accepted' ? 'Order Completed' : 'New order submitted',
          desc: `${o.title}`
        })
      })

      invoices?.slice(0, 5).forEach(i => {
        if (i.status === 'Paid') {
          activities.push({
            date: new Date(i.created_at),
            time: new Date(i.created_at).toLocaleDateString(),
            title: 'Invoice Paid',
            desc: `Payment of ${i.amount} received`
          })
        }
      })

      activities.sort((a, b) => b.date.getTime() - a.date.getTime())

      // Calculate Recent activity counts for subtitles
      const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)
      const recentOrders = orders?.filter(o => new Date(o.created_at) > thirtyDaysAgo).length || 0
      const recentClients = (await supabase.from('clients').select('*').gte('created_at', thirtyDaysAgo.toISOString())).data?.length || 0
      
      const revCurrentMonth = monthlyData[months[currentMonthIndex]]?.revenue || 0
      const revLastMonth = monthlyData[months[currentMonthIndex === 0 ? 11 : currentMonthIndex - 1]]?.revenue || 0
      
      let revGrowth = "+0%"
      if (revLastMonth > 0) {
        const growth = ((revCurrentMonth - revLastMonth) / revLastMonth) * 100
        revGrowth = `${growth > 0 ? '+' : ''}${growth.toFixed(1)}%`
      } else if (revCurrentMonth > 0) {
        revGrowth = "+100%"
      }

      setMetrics({
        revenue: { value: `$${rev.toLocaleString()}`, subtitle: `${revGrowth} from last month` },
        activeOrders: { value: active, subtitle: `+${recentOrders} new in last 30 days` },
        completedOrders: { value: completed, subtitle: "Total lifetime completion" },
        activeClients: { value: clientsCount || 0, subtitle: `+${recentClients} new this month` }
      })
      setChartData(finalChartData)
      setRecentActivity(activities.slice(0, 4))
      setLoading(false)
    }
    fetchMetrics()
  }, [])

  return { metrics, chartData, recentActivity, loading }
}
