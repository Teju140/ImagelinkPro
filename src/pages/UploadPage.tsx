import { useNavigate } from "react-router-dom";
import { PageTransition } from "@/components/ui/PageTransition";
import { FileUpload } from "@/components/ui/FileUpload";
import { Card } from "@/components/ui/Card";
import { Shield, Zap, Globe } from "lucide-react";

export function UploadPage() {
  const navigate = useNavigate();

  const handleUploadSuccess = (fileInfo: any) => {
    // In a real app, this would receive the actual uploaded image ID
    navigate(`/images/new`, { state: { fileInfo } });
  };

  return (
    <PageTransition>
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-heading font-bold text-gray-900 mb-3">Upload Image</h1>
          <p className="text-gray-400 max-w-lg mx-auto">
            Convert your images to public, shareable URLs instantly. Our global CDN ensures lightning-fast delivery everywhere.
          </p>
        </div>

        <Card className="mb-10 shadow-soft-lg border-primary-100">
          <FileUpload onUploadSuccess={handleUploadSuccess} />
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center p-6">
            <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 mx-auto mb-4">
              <Zap size={24} />
            </div>
            <h3 className="font-heading font-semibold text-gray-900 mb-2">Lightning Fast</h3>
            <p className="text-sm text-gray-400">Images are optimized and served via global CDN for instant loading speeds.</p>
          </div>
          <div className="text-center p-6">
            <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-600 mx-auto mb-4">
              <Globe size={24} />
            </div>
            <h3 className="font-heading font-semibold text-gray-900 mb-2">Public Links</h3>
            <p className="text-sm text-gray-400">Get clean, short URLs that can be embedded anywhere on the web.</p>
          </div>
          <div className="text-center p-6">
            <div className="w-12 h-12 bg-purple-50 rounded-xl flex items-center justify-center text-purple-600 mx-auto mb-4">
              <Shield size={24} />
            </div>
            <h3 className="font-heading font-semibold text-gray-900 mb-2">Secure Storage</h3>
            <p className="text-sm text-gray-400">Your original files are kept safe and secure with enterprise-grade encryption.</p>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
