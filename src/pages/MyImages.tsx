import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { PageTransition } from "@/components/ui/PageTransition";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { 
  Search, 
  Filter, 
  MoreVertical, 
  Copy, 
  Download, 
  Trash2, 
  Edit2,
  ChevronLeft,
  ChevronRight,
  Image as ImageIcon
} from "lucide-react";

interface ImageInfo {
  id: string;
  name: string;
  url: string;
  size: number | string;
  date: string;
  views?: number;
  downloads?: number;
}

export function MyImages() {
  const navigate = useNavigate();
  const [viewMode, setViewMode] = useState<"grid" | "list">("list");
  const [searchQuery, setSearchQuery] = useState("");
  const [images, setImages] = useState<ImageInfo[]>([]);

  useEffect(() => {
    fetch("/api/images")
      .then(async res => {
        if (!res.ok) throw new Error("API fail");
        const text = await res.text();
        try { return JSON.parse(text); } catch(e) { throw new Error("Not JSON"); }
      })
      .catch(() => {
        return JSON.parse(localStorage.getItem('local_uploads') || '[]');
      })
      .then(data => {
        // Format size and date for display
        const formatted = (data || []).map((img: any) => ({
          ...img,
          size: typeof img.size === 'number' ? (img.size / (1024 * 1024)).toFixed(2) + ' MB' : img.size,
          date: new Date(img.date).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' }),
          views: Math.floor(Math.random() * 5000),
          downloads: Math.floor(Math.random() * 500)
        }));
        setImages(formatted);
      })
      .catch(err => console.error("Failed to fetch images", err));
  }, []);

  const filteredImages = images.filter(img => img.name.toLowerCase().includes(searchQuery.toLowerCase()));

  const handleCopy = (e: React.MouseEvent, img: ImageInfo) => {
    e.stopPropagation();
    const publicUrl = img.url.startsWith('data:') 
      ? 'Local browser link (Requires cloud storage to share)' 
      : `${window.location.origin}${img.url}`;
    navigator.clipboard.writeText(publicUrl);
  };

  return (
    <PageTransition>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-heading font-bold text-gray-900">My Images</h1>
          <p className="text-gray-400 mt-1">Manage and organize your uploaded images.</p>
        </div>
        <Button onClick={() => navigate("/upload")}>Upload New</Button>
      </div>

      <Card className="mb-6 p-4">
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
          <div className="relative w-full sm:max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <Input 
              placeholder="Search by name..." 
              className="pl-10 h-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <Button variant="outline" size="sm" leftIcon={<Filter size={16} />} className="flex-1 sm:flex-none">
              Filter
            </Button>
            
            <div className="flex items-center bg-gray-50 rounded-lg p-1">
              <button 
                onClick={() => setViewMode("list")}
                className={`p-1.5 rounded-md transition-colors ${viewMode === 'list' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-400 hover:text-gray-700'}`}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="8" y1="6" x2="21" y2="6"></line><line x1="8" y1="12" x2="21" y2="12"></line><line x1="8" y1="18" x2="21" y2="18"></line><line x1="3" y1="6" x2="3.01" y2="6"></line><line x1="3" y1="12" x2="3.01" y2="12"></line><line x1="3" y1="18" x2="3.01" y2="18"></line></svg>
              </button>
              <button 
                onClick={() => setViewMode("grid")}
                className={`p-1.5 rounded-md transition-colors ${viewMode === 'grid' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-400 hover:text-gray-700'}`}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>
              </button>
            </div>
          </div>
        </div>
      </Card>

      {/* List View */}
      {viewMode === 'list' && (
        <Card noPadding className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left whitespace-nowrap">
              <thead className="text-xs text-gray-400 uppercase bg-gray-50/80 border-b border-gray-100">
                <tr>
                  <th className="px-6 py-4 font-medium">Name</th>
                  <th className="px-6 py-4 font-medium">Date</th>
                  <th className="px-6 py-4 font-medium">Size</th>
                  <th className="px-6 py-4 font-medium">Stats</th>
                  <th className="px-6 py-4 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredImages.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-6 py-12 text-center text-gray-500">
                      No images found
                    </td>
                  </tr>
                ) : filteredImages.map((img) => (
                  <tr key={img.id} className="hover:bg-gray-50/50 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate(`/images/${img.id}`, { state: { fileInfo: img } })}>
                        <img src={img.url} alt="" className="w-10 h-10 rounded-lg object-cover border border-gray-200" />
                        <span className="font-medium text-gray-900 group-hover:text-primary-600 transition-colors">{img.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-gray-400">{img.date}</td>
                    <td className="px-6 py-4 text-gray-400">{img.size}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-4 text-gray-400 text-xs">
                        <span title="Views">{img.views} v</span>
                        <span title="Downloads">{img.downloads} d</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className="p-1.5 text-gray-400 hover:text-gray-900 hover:bg-gray-50 rounded-md" title="Copy Link" onClick={(e) => handleCopy(e, img)}>
                          <Copy size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {/* Grid View */}
      {viewMode === 'grid' && (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {filteredImages.length === 0 ? (
            <div className="col-span-full py-12 text-center text-gray-500">
              No images found
            </div>
          ) : filteredImages.map((img) => (
            <Card key={img.id} noPadding className="overflow-hidden group cursor-pointer" onClick={() => navigate(`/images/${img.id}`, { state: { fileInfo: img } })}>
              <div className="aspect-square relative overflow-hidden bg-gray-50">
                <img src={img.url} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                <div className="absolute inset-0 bg-gray-50/50/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                  <button className="p-2 bg-white text-gray-900 rounded-full hover:bg-primary-50 hover:text-primary-600 transition-colors" title="Copy Link" onClick={(e) => handleCopy(e, img)}>
                    <Copy size={16} />
                  </button>
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-medium text-gray-900 truncate text-sm mb-1">{img.name}</h3>
                <div className="flex justify-between items-center text-xs text-gray-400">
                  <span>{img.size}</span>
                  <span>{img.date}</span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Pagination */}
      <div className="flex items-center justify-between mt-8 text-sm">
        <p className="text-gray-400">Showing <span className="font-medium text-gray-900">{filteredImages.length > 0 ? 1 : 0}</span> to <span className="font-medium text-gray-900">{filteredImages.length}</span> of <span className="font-medium text-gray-900">{images.length}</span> results</p>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon" disabled>
            <ChevronLeft size={16} />
          </Button>
          <Button variant="primary" className="w-10 h-10 p-0 text-sm">1</Button>
          <Button variant="outline" size="icon" disabled>
            <ChevronRight size={16} />
          </Button>
        </div>
      </div>
    </PageTransition>
  );
}
