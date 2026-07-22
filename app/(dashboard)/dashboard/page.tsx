"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useData } from "@/hooks/use-data"
import { DollarSign, FileText, TrendingUp, Users } from "lucide-react"
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"

export default function DashboardPage() {
  const { metrics, chartData, recentActivity, loading } = useData()

  return (
    <div className="p-8 max-w-7xl mx-auto w-full">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-stone-900 mb-2">Dashboard Overview</h1>
        <p className="text-stone-500">Welcome back. Here is what's happening with your projects today.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="shadow-sm border-stone-200 rounded-2xl">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-stone-600">Total Revenue</CardTitle>
            <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-green-600">
              <DollarSign size={16} />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-extrabold text-stone-900">{metrics.revenue?.value || "$0"}</div>
            <p className="text-xs text-stone-500 mt-1 flex items-center gap-1 font-medium"><TrendingUp size={12} className="text-green-500" /> {metrics.revenue?.subtitle || "No data"}</p>
          </CardContent>
        </Card>
        
        <Card className="shadow-sm border-stone-200 rounded-2xl">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-stone-600">Active Orders</CardTitle>
            <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
              <FileText size={16} />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-extrabold text-stone-900">{metrics.activeOrders?.value || 0}</div>
            <p className="text-xs text-stone-500 mt-1 font-medium">{metrics.activeOrders?.subtitle || ""}</p>
          </CardContent>
        </Card>
        
        <Card className="shadow-sm border-stone-200 rounded-2xl">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-stone-600">Completed Orders</CardTitle>
            <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center text-purple-600">
              <FileText size={16} />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-extrabold text-stone-900">{metrics.completedOrders?.value || 0}</div>
            <p className="text-xs text-stone-500 mt-1 font-medium">{metrics.completedOrders?.subtitle || ""}</p>
          </CardContent>
        </Card>
        
        <Card className="shadow-sm border-stone-200 rounded-2xl">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-stone-600">Active Clients</CardTitle>
            <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center text-orange-600">
              <Users size={16} />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-extrabold text-stone-900">{metrics.activeClients?.value || 0}</div>
            <p className="text-xs text-stone-500 mt-1 font-medium">{metrics.activeClients?.subtitle || ""}</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="shadow-sm border-stone-200 rounded-2xl lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-lg text-stone-900">Revenue Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#FF3B30" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#FF3B30" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748B'}} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748B'}} tickFormatter={(value) => `$${value}`} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: '1px solid #E2E8F0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                  <Area type="monotone" dataKey="revenue" stroke="#FF3B30" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-sm border-stone-200 rounded-2xl">
          <CardHeader>
            <CardTitle className="text-lg text-stone-900">Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {recentActivity?.length > 0 ? recentActivity.map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="mt-1 w-2 h-2 rounded-full bg-blue-500 shrink-0" />
                  <div>
                    <p className="text-sm font-semibold text-stone-900">{item.title}</p>
                    <p className="text-sm text-stone-500">{item.desc}</p>
                    <p className="text-xs text-stone-400 mt-1">{item.time}</p>
                  </div>
                </div>
              )) : (
                <p className="text-sm text-stone-500">No recent activity.</p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
