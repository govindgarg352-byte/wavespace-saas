import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select } from "@/components/ui/select"
import { ChevronRight, Clock, DollarSign, Languages, FileText } from "lucide-react"

export default function NewClientPage() {
  return (
    <div className="p-8 max-w-6xl w-full mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-stone-900">Clients</h1>
        <div className="text-sm text-stone-500 mt-2 font-medium">
          Clients / <span className="text-stone-900 font-semibold">New Client</span>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Main Form Area */}
        <div className="xl:col-span-2">
          <Card className="border-stone-200 shadow-sm rounded-xl">
            <CardHeader className="pb-6">
              <CardTitle className="text-xl">Welcome To The New Client Page</CardTitle>
              <CardDescription className="text-stone-500 mt-1">
                Enter First and Last Name or Company Name Is Required To Save This Client.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="firstName">First Name</Label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                      <svg className="w-4 h-4 text-stone-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                    </div>
                    <Input id="firstName" placeholder="Shahid" className="pl-9" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name</Label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                      <svg className="w-4 h-4 text-stone-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                    </div>
                    <Input id="lastName" placeholder="Miah" className="pl-9" />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="company">Add a Company Name</Label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                    <div className="w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center text-[10px] font-bold text-white">W</div>
                  </div>
                  <Select id="company" className="pl-10">
                    <option value="wavespace">Wavespace</option>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                      <svg className="w-4 h-4 text-stone-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <Input id="email" type="email" placeholder="wavespace.agency" className="pl-9" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="mobile">Mobile Number</Label>
                  <div className="flex">
                    <div className="w-24 shrink-0">
                      <Select className="rounded-r-none border-r-0">
                        <option>🇺🇸</option>
                      </Select>
                    </div>
                    <Input id="mobile" placeholder="+1 (360) 972-3394" className="rounded-l-none" />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="address">Address (Optional)</Label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                    <svg className="w-4 h-4 text-stone-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <Input id="address" placeholder="169 Rocky River Dr. Fresno, CA 93727" className="pl-9" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="country">Country</Label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                      <span>🇺🇸</span>
                    </div>
                    <Select id="country" className="pl-9">
                      <option>United States</option>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="state">State / Province</Label>
                  <Input id="state" placeholder="Alaska" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="postalCode">Postal Code</Label>
                  <Input id="postalCode" placeholder="99950" />
                </div>
              </div>

              <div className="pt-4 flex gap-4">
                <Button className="w-24 bg-[#FF3B30] hover:bg-[#FF3B30]/90">Save</Button>
                <Button variant="outline" className="w-24 text-stone-700">Cancel</Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar Settings Area */}
        <div className="xl:col-span-1 space-y-4">
          <Card className="border-stone-200 shadow-sm rounded-xl">
            <CardHeader>
              <CardTitle className="text-xl">Client Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              
              <button className="w-full flex items-center justify-between p-4 border border-stone-100 rounded-xl hover:bg-stone-50 transition-colors bg-white">
                <div className="flex items-center gap-4 text-left">
                  <div className="w-10 h-10 rounded-full bg-stone-100 flex items-center justify-center text-stone-600 border border-stone-200">
                    <Clock size={18} />
                  </div>
                  <div>
                    <div className="font-semibold text-stone-900 text-sm">Send Payment Reminders</div>
                    <div className="text-xs text-stone-500">At Customizable Intervals</div>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-sm font-semibold text-stone-900">
                  No <ChevronRight size={16} className="text-stone-400" />
                </div>
              </button>

              <button className="w-full flex items-center justify-between p-4 border border-stone-100 rounded-xl hover:bg-stone-50 transition-colors bg-white">
                <div className="flex items-center gap-4 text-left">
                  <div className="w-10 h-10 rounded-full bg-stone-100 flex items-center justify-center text-stone-600 border border-stone-200">
                    <DollarSign size={18} />
                  </div>
                  <div>
                    <div className="font-semibold text-stone-900 text-sm">Charge Late Fees</div>
                    <div className="text-xs text-stone-500">Percentage or Flat-Rate Fees</div>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-sm font-semibold text-stone-900">
                  No <ChevronRight size={16} className="text-stone-400" />
                </div>
              </button>

              <button className="w-full flex items-center justify-between p-4 border border-stone-100 rounded-xl hover:bg-stone-50 transition-colors bg-white">
                <div className="flex items-center gap-4 text-left">
                  <div className="w-10 h-10 rounded-full bg-stone-100 flex items-center justify-center text-stone-600 border border-stone-200">
                    <Languages size={18} />
                  </div>
                  <div>
                    <div className="font-semibold text-stone-900 text-sm">Currency & Language</div>
                    <div className="text-xs text-stone-500">USD, English</div>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-sm font-semibold text-stone-900">
                  No <ChevronRight size={16} className="text-stone-400" />
                </div>
              </button>

              <button className="w-full flex items-center justify-between p-4 border border-stone-100 rounded-xl hover:bg-stone-50 transition-colors bg-white">
                <div className="flex items-center gap-4 text-left">
                  <div className="w-10 h-10 rounded-full bg-stone-100 flex items-center justify-center text-stone-600 border border-stone-200">
                    <FileText size={18} />
                  </div>
                  <div>
                    <div className="font-semibold text-stone-900 text-sm">Invoice Attachments</div>
                    <div className="text-xs text-stone-500">Attach PDF Copy To Emails</div>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-sm font-semibold text-stone-900">
                  No <ChevronRight size={16} className="text-stone-400" />
                </div>
              </button>

            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
