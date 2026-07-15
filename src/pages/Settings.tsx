import { useState } from "react";
import { PageTransition } from "@/components/ui/PageTransition";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { User, Lock, Bell, Trash2, Shield } from "lucide-react";

export function Settings() {
  const [activeTab, setActiveTab] = useState("profile");

  const tabs = [
    { id: "profile", label: "Profile", icon: <User size={18} /> },
    { id: "security", label: "Security", icon: <Lock size={18} /> },
    { id: "notifications", label: "Notifications", icon: <Bell size={18} /> },
  ];

  return (
    <PageTransition>
      <div className="mb-8">
        <h1 className="text-2xl font-heading font-bold text-gray-900">Settings</h1>
        <p className="text-gray-400 mt-1">Manage your account preferences and personal information.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        <div className="w-full md:w-64 flex-shrink-0">
          <Card noPadding className="overflow-hidden">
            <div className="flex flex-col">
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-3 px-6 py-4 text-sm font-medium transition-colors border-l-2 ${
                    activeTab === tab.id 
                      ? 'border-primary-600 bg-primary-50 text-primary-700' 
                      : 'border-transparent text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                >
                  {tab.icon}
                  {tab.label}
                </button>
              ))}
            </div>
          </Card>
        </div>

        <div className="flex-1 max-w-3xl">
          {activeTab === 'profile' && (
            <div className="space-y-6">
              <Card>
                <h2 className="text-lg font-heading font-semibold text-gray-900 mb-6">Profile Information</h2>
                
                <div className="flex items-center gap-6 mb-8">
                  <img 
                    src="https://i.pravatar.cc/150?u=a042581f4e29026024d" 
                    alt="Profile" 
                    className="w-20 h-20 rounded-full object-cover border-2 border-white shadow-soft"
                  />
                  <div>
                    <div className="flex gap-3 mb-2">
                      <Button variant="outline" size="sm">Change Photo</Button>
                      <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700 hover:bg-red-50">Remove</Button>
                    </div>
                    <p className="text-xs text-gray-400">JPG, GIF or PNG. 1MB max.</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <Input label="First Name" defaultValue="Alex" />
                  <Input label="Last Name" defaultValue="Rivera" />
                </div>
                <div className="mb-6">
                  <Input label="Email Address" type="email" defaultValue="alex.rivera@example.com" />
                </div>
                
                <div className="flex justify-end pt-4 border-t border-gray-100">
                  <Button>Save Changes</Button>
                </div>
              </Card>

              <Card className="border-red-100 bg-red-50/30">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-red-100 text-red-600 flex items-center justify-center flex-shrink-0">
                    <Trash2 size={20} />
                  </div>
                  <div>
                    <h3 className="text-lg font-heading font-semibold text-gray-900 mb-1">Delete Account</h3>
                    <p className="text-sm text-gray-600 mb-4">
                      Once you delete your account, there is no going back. Please be certain.
                    </p>
                    <Button variant="danger">Delete my account</Button>
                  </div>
                </div>
              </Card>
            </div>
          )}

          {activeTab === 'security' && (
            <div className="space-y-6">
              <Card>
                <h2 className="text-lg font-heading font-semibold text-gray-900 mb-6">Change Password</h2>
                <div className="space-y-4 mb-6">
                  <Input label="Current Password" type="password" />
                  <Input label="New Password" type="password" />
                  <Input label="Confirm New Password" type="password" />
                </div>
                <div className="flex justify-end pt-4 border-t border-gray-100">
                  <Button>Update Password</Button>
                </div>
              </Card>

              <Card>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center flex-shrink-0">
                    <Shield size={20} />
                  </div>
                  <div>
                    <h3 className="text-lg font-heading font-semibold text-gray-900 mb-1">Two-Factor Authentication</h3>
                    <p className="text-sm text-gray-600 mb-4">
                      Add an extra layer of security to your account by enabling two-factor authentication.
                    </p>
                    <Button variant="outline">Enable 2FA</Button>
                  </div>
                </div>
              </Card>
            </div>
          )}
          
          {activeTab === 'notifications' && (
            <Card>
              <h2 className="text-lg font-heading font-semibold text-gray-900 mb-6">Notification Preferences</h2>
              <div className="space-y-6">
                {[
                  { title: "Storage Alerts", desc: "Get notified when you're approaching your storage limit" },
                  { title: "Weekly Report", desc: "Receive a weekly summary of your image views and bandwidth" },
                  { title: "Product Updates", desc: "Hear about new features, improvements, and updates" }
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0 last:pb-0">
                    <div>
                      <h4 className="text-sm font-medium text-gray-900">{item.title}</h4>
                      <p className="text-sm text-gray-400 mt-0.5">{item.desc}</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" defaultChecked={i !== 1} />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                    </label>
                  </div>
                ))}
              </div>
            </Card>
          )}
        </div>
      </div>
    </PageTransition>
  );
}
