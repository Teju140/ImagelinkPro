import { useState, useRef } from "react";
import { UploadCloud, FileImage, X, CheckCircle, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

interface FileUploadProps {
  onUploadSuccess?: (fileInfo: any) => void;
  className?: string;
}

export function FileUpload({ onUploadSuccess, className }: FileUploadProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const validateFile = (file: File) => {
    const validTypes = ["image/jpeg", "image/png", "image/gif", "image/webp", "image/svg+xml"];
    if (!validTypes.includes(file.type)) {
      setError("Please upload a valid image file (JPG, PNG, GIF, WEBP, SVG)");
      return false;
    }
    if (file.size > 10 * 1024 * 1024) { // 10MB
      setError("File size must be less than 10MB");
      return false;
    }
    setError(null);
    return true;
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const droppedFile = e.dataTransfer.files[0];
      if (validateFile(droppedFile)) {
        processFile(droppedFile);
      }
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const selectedFile = e.target.files[0];
      if (validateFile(selectedFile)) {
        processFile(selectedFile);
      }
    }
  };

  const processFile = (file: File) => {
    setFile(file);
    const reader = new FileReader();
    reader.onload = (e) => {
      setPreview(e.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  const cancelUpload = () => {
    setFile(null);
    setPreview(null);
    setError(null);
    setProgress(0);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const performUpload = async () => {
    if (!file) return;
    
    setIsUploading(true);
    setProgress(0);
    setError(null);
    
    const apiKey = localStorage.getItem('imgbb_api_key');
    
    if (apiKey) {
      try {
        const formData = new FormData();
        formData.append("image", file);
        
        const xhr = new XMLHttpRequest();
        xhr.open("POST", `https://api.imgbb.com/1/upload?key=${apiKey}`, true);
        
        xhr.upload.onprogress = (e) => {
          if (e.lengthComputable) {
            const percentComplete = (e.loaded / e.total) * 100;
            setProgress(percentComplete);
          }
        };
        
        xhr.onload = () => {
          if (xhr.status === 200) {
            try {
              const response = JSON.parse(xhr.responseText);
              const imgUrl = response.data.url;
              const id = response.data.id;
              
              // Save to local history
              const images = JSON.parse(localStorage.getItem('local_uploads') || '[]');
              images.unshift({
                id,
                name: file.name,
                size: file.size,
                url: imgUrl,
                date: new Date().toISOString()
              });
              localStorage.setItem('local_uploads', JSON.stringify(images));
              
              setIsUploading(false);
              setProgress(100);
              
              if (onUploadSuccess) {
                setTimeout(() => {
                  onUploadSuccess({
                    id,
                    name: file.name,
                    size: file.size,
                    url: imgUrl,
                    date: new Date().toISOString()
                  });
                }, 500);
              }
            } catch (e) {
              setIsUploading(false);
              setError("Failed to parse ImgBB response.");
            }
          } else {
            setIsUploading(false);
            try {
              const errRes = JSON.parse(xhr.responseText);
              setError(`Upload failed: ${errRes.error?.message || errRes.status_txt || xhr.statusText}`);
            } catch (e) {
              setError(`ImgBB upload failed (${xhr.status}). Check your API key in Settings.`);
            }
          }
        };
        
        xhr.onerror = () => {
          setIsUploading(false);
          setError("Network error during upload to ImgBB.");
        };
        
        xhr.send(formData);
      } catch (e) {
        setIsUploading(false);
        setError("Error preparing upload.");
      }
      return;
    }

    try {
      const formData = new FormData();
      formData.append("image", file);
      
      const xhr = new XMLHttpRequest();
      xhr.open("POST", "/api/upload", true);
      
      xhr.upload.onprogress = (e) => {
        if (e.lengthComputable) {
          const percentComplete = (e.loaded / e.total) * 100;
          setProgress(percentComplete);
        }
      };
      
      xhr.onload = () => {
        if (xhr.status === 200) {
          try {
            const response = JSON.parse(xhr.responseText);
            setIsUploading(false);
            setProgress(100);
            if (onUploadSuccess) {
              setTimeout(() => {
                onUploadSuccess(response);
              }, 500);
            }
            return;
          } catch (e) {
            // JSON parse failed, fallback below
          }
        }
        
        // Fallback for static hosting (e.g. Vercel without serverless functions)
        const reader = new FileReader();
        reader.onloadend = () => {
          const base64data = reader.result as string;
          const id = Date.now().toString() + "-" + file.name.replace(/[^a-zA-Z0-9.-]/g, '');
          
          try {
            const images = JSON.parse(localStorage.getItem('local_uploads') || '[]');
            images.unshift({
              id,
              name: file.name,
              size: file.size,
              url: base64data,
              date: new Date().toISOString()
            });
            localStorage.setItem('local_uploads', JSON.stringify(images));
          } catch (err) {
            console.error("Storage full");
            setError("Local storage is full. Please add an ImgBB API key in Settings to upload directly to the cloud.");
          }
          
          setIsUploading(false);
          setProgress(100);
          if (onUploadSuccess) {
            setTimeout(() => {
              onUploadSuccess({
                id,
                name: file.name,
                size: file.size,
                url: base64data,
                date: new Date().toISOString()
              });
            }, 500);
          }
        };
        reader.readAsDataURL(file);
      };
      
      xhr.onerror = () => {
        setIsUploading(false);
        setError("Upload failed. Please try again.");
      };
      
      xhr.send(formData);
    } catch (err) {
      setIsUploading(false);
      setError("An error occurred during upload.");
    }
  };

  return (
    <div className={cn("w-full", className)}>
      {!file ? (
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={cn(
            "border-2 border-dashed rounded-2xl p-10 text-center cursor-pointer transition-all duration-200 bg-gray-50/50 hover:bg-gray-50 flex flex-col items-center justify-center min-h-[300px]",
            isDragging ? "border-primary-500 bg-primary-50" : "border-gray-200 hover:border-primary-300",
            error ? "border-red-300 bg-red-50" : ""
          )}
        >
          <input
            type="file"
            ref={fileInputRef}
            className="hidden"
            accept="image/jpeg, image/png, image/gif, image/webp, image/svg+xml"
            onChange={handleFileSelect}
          />
          <div className="w-16 h-16 bg-white rounded-full shadow-sm flex items-center justify-center mb-4 text-primary-600">
            <UploadCloud size={32} />
          </div>
          <h3 className="font-heading text-lg font-semibold text-gray-900 mb-1">
            Drag & drop your image here
          </h3>
          <p className="text-sm text-gray-400 mb-6 max-w-xs mx-auto">
            Support JPG, PNG, GIF, WEBP, SVG up to 10MB
          </p>
          
          {!localStorage.getItem('imgbb_api_key') && (
            <div className="mb-6 bg-amber-50 border border-amber-200 text-amber-800 text-sm px-4 py-3 rounded-lg flex items-start text-left max-w-md mx-auto">
              <AlertCircle size={18} className="mr-2 mt-0.5 flex-shrink-0 text-amber-600" />
              <div>
                <strong>Missing API Key:</strong> You are currently using local browser storage. To generate live shareable links, please add your free ImgBB API key in the Settings (top right).
              </div>
            </div>
          )}

          <Button variant="outline" type="button" className="pointer-events-none">
            Browse Files
          </Button>
          
          {error && (
            <div className="mt-4 flex items-center text-red-600 text-sm font-medium bg-red-100/50 px-4 py-2 rounded-lg">
              <AlertCircle size={16} className="mr-2" />
              {error}
            </div>
          )}
        </div>
      ) : (
        <div className="border border-gray-200 rounded-2xl p-6 bg-white shadow-soft">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="w-40 h-40 rounded-xl overflow-hidden bg-gray-50 border border-gray-200 flex-shrink-0 flex items-center justify-center">
              {preview ? (
                <img src={preview} alt="Preview" className="w-full h-full object-cover" />
              ) : (
                <FileImage size={40} className="text-gray-600" />
              )}
            </div>
            
            <div className="flex-1 w-full">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h4 className="font-semibold text-gray-900 truncate max-w-[200px] sm:max-w-xs">{file.name}</h4>
                  <p className="text-sm text-gray-400">{(file.size / (1024 * 1024)).toFixed(2)} MB</p>
                </div>
                {!isUploading && progress === 0 && (
                  <button onClick={cancelUpload} className="text-gray-400 hover:text-gray-600 p-1">
                    <X size={20} />
                  </button>
                )}
              </div>
              
              {isUploading || progress > 0 ? (
                <div className="mt-6">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="font-medium text-gray-700">
                      {progress === 100 ? "Upload complete!" : "Uploading..."}
                    </span>
                    <span className="font-semibold text-primary-600">{progress}%</span>
                  </div>
                  <div className="w-full bg-gray-50 rounded-full h-2.5 overflow-hidden">
                    <div 
                      className="bg-primary-600 h-2.5 rounded-full transition-all duration-300 ease-out" 
                      style={{ width: `${progress}%` }}
                    ></div>
                  </div>
                </div>
              ) : (
                <div className="flex gap-3 mt-6">
                  <Button variant="outline" onClick={cancelUpload} className="flex-1">
                    Cancel
                  </Button>
                  <Button onClick={performUpload} className="flex-1">
                    Upload File
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
