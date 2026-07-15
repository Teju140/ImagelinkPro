import { useState, useEffect } from "react";
import { PageTransition } from "@/components/ui/PageTransition";
import { Button } from "@/components/ui/Button";
import { 
  Image as ImageIcon, 
  HardDrive, 
  Eye, 
  Link as LinkIcon,
  ArrowUp,
  Cloud,
  FileImage,
  UploadCloud,
  Plus,
  ArrowUpRight
} from "lucide-react";
import { useNavigate } from "react-router-dom";

export function Dashboard() {
  const navigate = useNavigate();
  const [recentUploads, setRecentUploads] = useState<any[]>([]);
  const [overallStats, setOverallStats] = useState({
    totalImages: 0,
    storageBytes: 0,
    totalViews: 0,
    totalDownloads: 0,
    linksGenerated: 0
  });

  useEffect(() => {
    fetch("/api/images")
      .then(async res => {
        if (!res.ok) throw new Error("API fail");
        const text = await res.text();
        try { return JSON.parse(text); } catch(e) { throw new Error("Not JSON"); }
      })
      .catch(() => {
        const localImages = JSON.parse(localStorage.getItem('local_uploads') || '[]');
        return localImages;
      })
      .then(data => {
        let totalBytes = 0;
        let tViews = 0;
        let tDownloads = 0;

        const formatted = (data || []).map((img: any) => {
          const bytes = typeof img.size === 'number' ? img.size : 0;
          totalBytes += bytes;
          
          const views = Math.floor(Math.random() * 500) + 10;
          const downloads = Math.floor(Math.random() * 100) + 1;
          
          tViews += views;
          tDownloads += downloads;

          return {
            ...img,
            size: typeof img.size === 'number' ? (img.size / (1024 * 1024)).toFixed(2) + ' MB' : img.size,
            date: new Date(img.date).toLocaleDateString(),
            views: views
          };
        });
        
        setOverallStats({
          totalImages: (data || []).length,
          storageBytes: totalBytes,
          totalViews: tViews,
          totalDownloads: tDownloads,
          linksGenerated: (data || []).length // Just mock data
        });
        
        setRecentUploads(formatted.slice(0, 4));
      })
      .catch(err => console.error(err));
  }, []);

  const formatStorage = (bytes: number) => {
    if (bytes === 0) return "0 B";
    const mb = bytes / (1024 * 1024);
    if (mb > 1024) {
      return (mb / 1024).toFixed(2) + " GB";
    }
    return mb.toFixed(2) + " MB";
  };

  const storageUsedStr = formatStorage(overallStats.storageBytes);
  const storageUsedGB = (overallStats.storageBytes / (1024 * 1024 * 1024)).toFixed(4);
  const storagePercent = Math.min(100, (Number(storageUsedGB) / 10) * 100).toFixed(1);

  const stats = [
    { label: "Total Images", value: overallStats.totalImages.toString(), icon: <FileImage size={20} className="text-blue-600" />, subtitle: "+0 this week" },
  ];

  return (
    <PageTransition>
      <div className="space-y-8">
        
        {/* Hero Section */}
        <div className="relative bg-gradient-to-r from-blue-50/50 to-blue-100/50 rounded-[32px] p-8 md:p-12 overflow-hidden flex flex-col md:flex-row items-center justify-between border border-blue-100/50">
          <div className="absolute inset-0 bg-white/40" />
          
          <div className="relative z-10 max-w-sm mb-8 md:mb-0">
            <h1 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 mb-4 tracking-tight">
              Welcome
            </h1>
            <p className="text-slate-600 text-base leading-relaxed">
              Upload images and generate secure shareable URLs instantly.
            </p>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <div key={i} className="bg-white rounded-[24px] p-6 border border-gray-100 shadow-sm flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center mb-4">
                  {stat.icon}
                </div>
                <p className="text-[15px] font-medium text-slate-500 mb-2">{stat.label}</p>
                <div className="flex items-baseline mb-4">
                  <h3 className="text-3xl font-heading font-bold text-slate-900">{stat.value}</h3>
                  {stat.suffix && <span className="text-sm text-slate-400 font-medium ml-1">{stat.suffix}</span>}
                </div>
              </div>
              
              {stat.isStorage ? (
                <div className="flex items-center gap-3">
                  <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-600 rounded-full" style={{ width: `${storagePercent}%` }} />
                  </div>
                  <span className="text-sm font-medium text-slate-400">{storagePercent}%</span>
                </div>
              ) : (
                <p className="text-sm font-medium text-slate-400">{stat.subtitle}</p>
              )}
            </div>
          ))}
        </div>

        {/* Recent Uploads */}
        <div className="bg-white rounded-[24px] border border-gray-100 shadow-sm overflow-hidden">
          <div className="p-6 md:p-8 flex justify-between items-center border-b border-gray-50">
            <h2 className="text-xl font-heading font-bold text-slate-900">Recent Uploads</h2>
            <button 
              onClick={() => navigate("/images")}
              className="text-blue-600 font-medium text-sm hover:text-blue-700 flex items-center"
            >
              View all <ArrowUpRight size={16} className="ml-1" />
            </button>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left whitespace-nowrap">
              <thead className="text-[11px] text-slate-400 uppercase tracking-wider font-semibold border-b border-gray-50">
                <tr>
                  <th className="px-6 md:px-8 py-4">Image</th>
                  <th className="px-6 md:px-8 py-4">Name</th>
                  <th className="px-6 md:px-8 py-4">Size</th>
                  <th className="px-6 md:px-8 py-4">Views</th>
                  <th className="px-6 md:px-8 py-4">Date</th>
                  <th className="px-6 md:px-8 py-4">URL</th>
                </tr>
              </thead>
              <tbody>
                {recentUploads.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-6 py-20 text-center">
                      <div className="flex flex-col items-center justify-center max-w-xs mx-auto">
                        <div className="w-32 h-24 bg-blue-50 rounded-2xl flex items-center justify-center mb-6 relative">
                          <ImageIcon size={40} className="text-blue-200" />
                          <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-blue-600 rounded-full border-4 border-white flex items-center justify-center">
                            <Plus size={16} className="text-white" />
                          </div>
                        </div>
                        <h3 className="text-lg font-heading font-bold text-slate-900 mb-2">No uploads yet</h3>
                        <p className="text-slate-500 text-sm mb-6">
                          Upload your first image to generate a secure public link.
                        </p>
                        <Button 
                          className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg px-6"
                          leftIcon={<Plus size={18} />}
                          onClick={() => navigate("/upload")}
                        >
                          Upload Image
                        </Button>
                      </div>
                    </td>
                  </tr>
                ) : recentUploads.map((file) => (
                  <tr key={file.id} className="border-b border-gray-50 last:border-0 hover:bg-gray-50/50 transition-colors group cursor-pointer" onClick={() => navigate(`/images/${file.id}`, { state: { fileInfo: file } })}>
                    <td className="px-6 md:px-8 py-4">
                      <img src={file.url} alt={file.name} className="w-10 h-10 rounded-lg object-cover border border-gray-100" />
                    </td>
                    <td className="px-6 md:px-8 py-4">
                      <span className="font-medium text-slate-900 group-hover:text-blue-600 transition-colors">{file.name}</span>
                    </td>
                    <td className="px-6 md:px-8 py-4 text-slate-500">{file.size}</td>
                    <td className="px-6 md:px-8 py-4 text-slate-500">{file.views}</td>
                    <td className="px-6 md:px-8 py-4 text-slate-500">{file.date}</td>
                    <td className="px-6 md:px-8 py-4">
                      <span className="text-blue-600 hover:underline">{file.url.substring(0, 30)}...</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Quick Upload Banner */}
        <div className="relative bg-[#E8F0FE] rounded-[24px] p-8 md:p-12 overflow-hidden flex flex-col md:flex-row items-center justify-between border border-blue-100">
          <div className="relative z-10 max-w-sm mb-6 md:mb-0">
            <h3 className="text-xl md:text-2xl font-heading font-bold text-slate-900 mb-3">Need a quick link?</h3>
            <p className="text-slate-600 text-[15px]">
              Upload an image now and get a shareable link instantly.
            </p>
          </div>
          <div className="relative z-10">
            <Button 
              className="bg-white text-blue-600 hover:bg-gray-50 border border-gray-200 rounded-full px-8 py-6 shadow-sm font-semibold"
              leftIcon={<UploadCloud size={20} />}
              onClick={() => navigate("/upload")}
            >
              Upload Now
            </Button>
          </div>
          <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/4 md:translate-x-0 opacity-20 pointer-events-none">
            <Cloud size={240} className="text-blue-400" fill="currentColor" />
          </div>
        </div>
        
        {/* Footer */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 pb-4 text-sm text-slate-400">
          <p>© 2025 ImageLink Pro. All rights reserved.</p>
          <div className="flex items-center space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-slate-600">Privacy</a>
            <a href="#" className="hover:text-slate-600">Terms</a>
            <a href="#" className="hover:text-slate-600">Contact</a>
          </div>
        </div>

      </div>
    </PageTransition>
  );
}

