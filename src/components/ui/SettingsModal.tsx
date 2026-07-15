import { useState, useEffect } from "react";
import { X, Key } from "lucide-react";
import { Button } from "./Button";
import { Input } from "./Input";

export function SettingsModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [apiKey, setApiKey] = useState("");

  useEffect(() => {
    if (isOpen) {
      setApiKey(localStorage.getItem('imgbb_api_key') || "");
    }
  }, [isOpen]);

  const handleSave = () => {
    localStorage.setItem('imgbb_api_key', apiKey.trim());
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl w-full max-w-md p-6 shadow-xl relative animate-in fade-in zoom-in duration-200">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-900">
          <X size={20} />
        </button>
        
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center">
            <Key size={20} />
          </div>
          <h2 className="text-xl font-heading font-bold text-gray-900">API Settings</h2>
        </div>
        
        <div className="space-y-4 mb-6">
          <p className="text-sm text-gray-500">
            Since this app is deployed on Vercel without a persistent backend, you need a free ImgBB API key to generate live, shareable image links.
          </p>
          <ol className="text-sm text-gray-600 list-decimal pl-5 space-y-1">
            <li>Go to <a href="https://api.imgbb.com/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">api.imgbb.com</a></li>
            <li>Create a free account</li>
            <li>Copy your API key and paste it below</li>
          </ol>
          
          <div className="pt-2">
            <Input 
              label="ImgBB API Key" 
              placeholder="e.g. 6d207e02198a847aa98d0a2a901485a5"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
            />
          </div>
        </div>
        
        <div className="flex justify-end gap-3">
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button onClick={handleSave}>Save Settings</Button>
        </div>
      </div>
    </div>
  );
}
