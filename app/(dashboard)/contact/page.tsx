import { Mail, Phone, MapPin, Clock } from "lucide-react"

export default function ContactPage() {
  return (
    <div className="flex-1 p-8 max-w-4xl mx-auto w-full">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-stone-900 mb-2">Contact Support</h1>
        <p className="text-stone-500">We're here to help you with any questions or issues.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white border border-stone-200 rounded-2xl shadow-sm p-8">
          <h2 className="text-xl font-bold text-stone-900 mb-6">Get in Touch</h2>
          
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <h3 className="font-semibold text-stone-900">Email Us</h3>
                <p className="text-sm text-stone-500 mb-1">Our friendly team is here to help.</p>
                <a href="mailto:support@wavespace.com" className="text-sm font-medium text-blue-600 hover:underline">support@wavespace.com</a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <h3 className="font-semibold text-stone-900">Call Us</h3>
                <p className="text-sm text-stone-500 mb-1">Mon-Fri from 8am to 5pm.</p>
                <a href="tel:+15551234567" className="text-sm font-medium text-blue-600 hover:underline">+1 (555) 123-4567</a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-purple-50 flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <h3 className="font-semibold text-stone-900">Office</h3>
                <p className="text-sm text-stone-500 mb-1">Come say hello at our HQ.</p>
                <p className="text-sm font-medium text-stone-900">100 Innovation Drive<br/>San Francisco, CA 94103</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-stone-900 rounded-2xl shadow-sm p-8 text-white flex flex-col justify-between">
          <div>
            <h2 className="text-xl font-bold mb-4">Support Hours</h2>
            <p className="text-stone-300 text-sm mb-6 leading-relaxed">
              Our support team is distributed globally to ensure you get help when you need it. We aim to respond to all inquiries within 2 hours during regular business hours.
            </p>
            
            <div className="space-y-4">
              <div className="flex justify-between items-center border-b border-stone-700 pb-3">
                <span className="text-sm text-stone-400">Monday - Friday</span>
                <span className="text-sm font-medium">8:00 AM - 8:00 PM EST</span>
              </div>
              <div className="flex justify-between items-center border-b border-stone-700 pb-3">
                <span className="text-sm text-stone-400">Saturday</span>
                <span className="text-sm font-medium">10:00 AM - 4:00 PM EST</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-stone-400">Sunday</span>
                <span className="text-sm font-medium text-stone-500">Closed</span>
              </div>
            </div>
          </div>
          
          <div className="mt-8 pt-6 border-t border-stone-800 flex items-center gap-3">
            <Clock className="w-5 h-5 text-blue-400" />
            <span className="text-sm font-medium text-stone-300">Current response time: ~15 mins</span>
          </div>
        </div>
      </div>
    </div>
  )
}
