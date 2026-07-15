import { PageTransition } from "@/components/ui/PageTransition";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { MessageSquare, Mail, FileText, ChevronDown } from "lucide-react";

export function Support() {
  const faqs = [
    { q: "What formats do you support?", a: "We support JPG, PNG, GIF, WEBP, and SVG formats up to 10MB per file for free users, and 50MB for Pro users." },
    { q: "How long do you keep my images?", a: "Images are kept forever as long as your account is active. If an account is inactive for 12 months on the free plan, we may remove the images." },
    { q: "Can I use custom domains?", a: "Yes, Pro users can set up a CNAME record to serve images from their own domain (e.g., cdn.yourwebsite.com)." },
    { q: "Is there an API available?", a: "We offer a RESTful API for Pro and Enterprise customers to programmatically upload and manage images." },
  ];

  return (
    <PageTransition>
      <div className="mb-8">
        <h1 className="text-2xl font-heading font-bold text-gray-900">Help & Support</h1>
        <p className="text-gray-400 mt-1">Find answers or get in touch with our team.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content - Contact Form */}
        <div className="lg:col-span-2 space-y-8">
          <Card>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-primary-50 text-primary-600 flex items-center justify-center">
                <Mail size={20} />
              </div>
              <h2 className="text-lg font-heading font-semibold text-gray-900">Contact Us</h2>
            </div>
            
            <form className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <Input label="Name" placeholder="Your name" />
                <Input label="Email address" type="email" placeholder="you@example.com" />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Topic</label>
                <div className="relative">
                  <select className="appearance-none flex h-11 w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500">
                    <option>General Inquiry</option>
                    <option>Technical Support</option>
                    <option>Billing Question</option>
                    <option>Feature Request</option>
                  </select>
                  <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Message</label>
                <textarea 
                  rows={5}
                  className="flex w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 resize-none"
                  placeholder="How can we help you?"
                ></textarea>
              </div>
              
              <Button className="w-full sm:w-auto">Send Message</Button>
            </form>
          </Card>
        </div>

        {/* Sidebar - FAQs & Resources */}
        <div className="space-y-6">
          <Card>
            <h3 className="text-lg font-heading font-semibold text-gray-900 mb-6">Frequently Asked</h3>
            <div className="space-y-6">
              {faqs.map((faq, i) => (
                <div key={i}>
                  <h4 className="text-sm font-medium text-gray-900 mb-1">{faq.q}</h4>
                  <p className="text-sm text-gray-400">{faq.a}</p>
                </div>
              ))}
            </div>
          </Card>


        </div>
      </div>
    </PageTransition>
  );
}
