import { useState, useEffect } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { PageTransition } from "@/components/ui/PageTransition";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { 
  Copy, 
  ExternalLink, 
  Download, 
  Trash2, 
  Edit2, 
  Calendar,
  HardDrive,
  Maximize,
  Check,
  ChevronLeft
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export function ImageDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [fileInfo, setFileInfo] = useState<any>(location.state?.fileInfo || null);
  const [loading, setLoading] = useState(!location.state?.fileInfo);
  
  useEffect(() => {
    if (!fileInfo && id) {
      fetch(`/api/image/${id}`)
        .then(async res => {
          if (!res.ok) throw new Error("API failed");
          const text = await res.text();
          try {
            return JSON.parse(text);
          } catch(e) {
            throw new Error("Not JSON");
          }
        })
        .then(data => {
          if (data && !data.error) {
            setFileInfo(data);
          }
        })
        .catch(() => {
          // Fallback to local storage for static deployments
          try {
            const localImages = JSON.parse(localStorage.getItem('local_uploads') || '[]');
            const found = localImages.find((img: any) => img.id === id);
            if (found) {
              setFileInfo(found);
            }
          } catch (e) {
            console.error(e);
          }
        })
        .finally(() => setLoading(false));
    }
  }, [id, fileInfo]);
  
  const [copied, setCopied] = useState(false);
  const [imageName, setImageName] = useState(fileInfo?.name || "premium-saas-dashboard.png");
  
  useEffect(() => {
    if (fileInfo) {
      setImageName(fileInfo.name.replace(/^\d+-/, ''));
    }
  }, [fileInfo]);
  
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      const res = await fetch(`/api/image/${encodeURIComponent(id || '')}`, { method: 'DELETE' });
      if (res.ok) {
        navigate("/images");
      } else {
        console.error("Failed to delete");
        setIsDeleting(false);
      }
    } catch (err) {
      console.error(err);
      setIsDeleting(false);
    }
  };

  if (loading) {
    return <div className="p-8 text-center text-gray-500">Loading...</div>;
  }
  
  if (!fileInfo) {
    return <div className="p-8 text-center text-red-500">Image not found</div>;
  }

  // Mock data for display
  const imageUrl = fileInfo.url || "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop";
  const publicUrl = imageUrl.startsWith('data:') 
    ? 'Local browser link (Requires cloud storage to share)' 
    : `${window.location.origin}${fileInfo.url}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(publicUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <PageTransition>
      <div className="mb-6">
        <button 
          onClick={() => navigate("/images")}
          className="flex items-center text-sm font-medium text-gray-400 hover:text-gray-900 transition-colors"
        >
          <ChevronLeft size={16} className="mr-1" />
          Back to Images
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - Image Preview */}
        <div className="lg:col-span-2 space-y-6">
          <Card noPadding className="overflow-hidden bg-gray-50 flex items-center justify-center min-h-[400px] border-gray-200">
            <img 
              src={imageUrl} 
              alt={imageName} 
              className="max-w-full max-h-[600px] object-contain"
            />
          </Card>
        </div>

        {/* Right Column - Details & Actions */}
        <div className="space-y-6">
          <Card>
            <div className="flex justify-between items-start mb-6">
              <div className="flex-1 mr-4">
                <div className="flex items-center group">
                  <h2 className="text-xl font-heading font-bold text-gray-900 truncate" title={imageName}>
                    {imageName}
                  </h2>
                </div>
              </div>
            </div>

            <div className="space-y-4 mb-8">
              <div className="flex items-center text-sm">
                <Calendar size={16} className="text-gray-400 mr-3" />
                <span className="text-gray-400 w-24">Uploaded</span>
                <span className="font-medium text-gray-900">
                  {fileInfo?.date ? new Date(fileInfo.date).toLocaleString() : "Unknown"}
                </span>
              </div>
              <div className="flex items-center text-sm">
                <HardDrive size={16} className="text-gray-400 mr-3" />
                <span className="text-gray-400 w-24">Size</span>
                <span className="font-medium text-gray-900">
                  {typeof fileInfo?.size === 'number' ? (fileInfo.size / (1024*1024)).toFixed(2) + " MB" : fileInfo?.size || "Unknown"}
                </span>
              </div>
              <div className="flex items-center text-sm">
                <Maximize size={16} className="text-gray-400 mr-3" />
                <span className="text-gray-400 w-24">Dimensions</span>
                <span className="font-medium text-gray-900">2400 × 1600 px</span>
              </div>
            </div>

            <div className="mb-8">
              <label className="block text-sm font-medium text-gray-700 mb-2">Public Link</label>
              <div className="flex relative">
                <input 
                  type="text" 
                  readOnly 
                  value={publicUrl}
                  className="flex-1 block w-full rounded-l-xl border-gray-200 bg-gray-50 px-3 py-2 text-sm text-gray-700 focus:ring-0 focus:outline-none border-y border-l"
                />
                <button
                  onClick={handleCopy}
                  className={`flex items-center justify-center px-4 rounded-r-xl border border-l-0 text-sm font-medium transition-colors ${
                    copied 
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200' 
                      : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  {copied ? <Check size={16} className="mr-1.5" /> : <Copy size={16} className="mr-1.5" />}
                  {copied ? 'Copied!' : 'Copy'}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-6">
              <Button variant="outline" leftIcon={<ExternalLink size={16} />} onClick={() => window.open(publicUrl, "_blank")}>
                Open
              </Button>
              <Button variant="outline" leftIcon={<Download size={16} />} onClick={() => {
                const a = document.createElement('a');
                a.href = publicUrl;
                a.download = imageName;
                a.click();
              }}>
                Download
              </Button>
            </div>

            <div className="pt-6 border-t border-gray-100 flex justify-between items-center">
              <div className="w-24 h-24 bg-gray-50 rounded-lg flex items-center justify-center border border-gray-200 p-2 relative group cursor-pointer">
                <div className="absolute inset-0 bg-white/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity rounded-lg">
                  <Download size={20} className="text-gray-700" />
                </div>
                {/* Mock QR Code */}
                <div className="grid grid-cols-4 grid-rows-4 gap-0.5 w-full h-full opacity-60">
                  {Array.from({ length: 16 }).map((_, i) => (
                    <div key={i} className={`bg-gray-50 ${Math.random() > 0.5 ? 'opacity-100' : 'opacity-0'}`}></div>
                  ))}
                </div>
              </div>
              
              <Button variant="danger" leftIcon={<Trash2 size={16} />} onClick={handleDelete} disabled={isDeleting}>
                {isDeleting ? "Deleting..." : "Delete Image"}
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </PageTransition>
  );
}
