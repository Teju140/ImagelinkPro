import { PageTransition } from "@/components/ui/PageTransition";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Check, Zap } from "lucide-react";

export function Billing() {
  return (
    <PageTransition>
      <div className="text-center max-w-2xl mx-auto mb-12">
        <h1 className="text-3xl font-heading font-bold text-gray-900 mb-4">Simple, transparent pricing</h1>
        <p className="text-lg text-gray-400">
          Upgrade your plan to get more storage, premium CDN features, and remove all watermarks.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-16">
        {/* Free Plan */}
        <Card className="p-8 relative">
          <h3 className="text-2xl font-heading font-semibold text-gray-900 mb-2">Starter</h3>
          <p className="text-gray-400 mb-6">Perfect for side projects and personal use.</p>
          <div className="mb-6 flex items-baseline text-gray-900">
            <span className="text-5xl font-extrabold tracking-tight">$0</span>
            <span className="ml-1 text-xl font-medium text-gray-400">/mo</span>
          </div>
          <Button variant="outline" className="w-full mb-8">Current Plan</Button>
          
          <ul className="space-y-4 text-sm text-gray-600">
            {[
              "1 GB Storage",
              "100 Uploads per day",
              "Standard Support",
              "Basic Analytics"
            ].map((feature, i) => (
              <li key={i} className="flex items-center">
                <Check size={18} className="text-emerald-500 mr-3 flex-shrink-0" />
                {feature}
              </li>
            ))}
          </ul>
        </Card>

        {/* Pro Plan */}
        <Card className="p-8 border-primary-500 shadow-soft-lg relative overflow-hidden">
          <div className="absolute top-0 right-0 bg-primary-500 text-white text-xs font-bold px-3 py-1 rounded-bl-lg uppercase tracking-wider">
            Most Popular
          </div>
          <div className="flex items-center gap-2 mb-2">
            <h3 className="text-2xl font-heading font-semibold text-gray-900">Pro</h3>
          </div>
          <p className="text-gray-400 mb-6">For professionals and growing businesses.</p>
          <div className="mb-6 flex items-baseline text-gray-900">
            <span className="text-5xl font-extrabold tracking-tight">$5</span>
            <span className="ml-1 text-xl font-medium text-gray-400">/mo</span>
          </div>
          <Button className="w-full mb-8 shadow-md hover:shadow-lg transition-shadow">
            Upgrade to Pro
          </Button>
          
          <ul className="space-y-4 text-sm text-gray-600">
            {[
              "10 GB Storage",
              "Unlimited Uploads",
              "Priority 24/7 Support",
              "Advanced Analytics & Tracking",
              "Custom Domains (CNAME)",
              "No Watermarks"
            ].map((feature, i) => (
              <li key={i} className="flex items-center">
                <Check size={18} className="text-primary-500 mr-3 flex-shrink-0" />
                <span className="font-medium text-gray-900">{feature}</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <div className="max-w-4xl mx-auto">
        <h2 className="text-xl font-heading font-semibold text-gray-900 mb-6">Billing History</h2>
        <Card noPadding className="overflow-hidden">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-gray-400 uppercase bg-gray-50">
              <tr>
                <th className="px-6 py-4 font-medium">Invoice Date</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium">Amount</th>
                <th className="px-6 py-4 font-medium text-right">Invoice</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-gray-600">
              <tr className="bg-white">
                <td className="px-6 py-4">You have no previous invoices on this account.</td>
                <td className="px-6 py-4"></td>
                <td className="px-6 py-4"></td>
                <td className="px-6 py-4"></td>
              </tr>
            </tbody>
          </table>
        </Card>
      </div>
    </PageTransition>
  );
}
