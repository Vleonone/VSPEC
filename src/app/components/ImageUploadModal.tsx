import { useState, useRef } from 'react';
import { X, Upload, Image as ImageIcon, Link as LinkIcon, Crown, AlertCircle, Info, FolderOpen } from 'lucide-react';
import { Button } from './ui/button';
import { useNavigate } from 'react-router-dom';

// 图片尺寸限制配置
const IMAGE_LIMITS = {
  maxFileSize: 5 * 1024 * 1024, // 5MB
  maxDimensions: { width: 4096, height: 4096 },
  recommended: {
    header: { width: 1200, height: 400, label: 'Header Image' },
    content: { width: 800, height: 600, label: 'Content Image' },
    thumbnail: { width: 400, height: 300, label: 'Thumbnail' },
  },
  formats: ['PNG', 'JPG', 'JPEG', 'GIF', 'WebP'],
};

interface ImageUploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onInsert: (imageUrl: string, alt: string) => void;
  isHeaderImage?: boolean;
  isPro?: boolean; // 是否为PRO用户
}

export function ImageUploadModal({ isOpen, onClose, onInsert, isHeaderImage = false, isPro = false }: ImageUploadModalProps) {
  const navigate = useNavigate();
  const [uploadMethod, setUploadMethod] = useState<'upload' | 'url' | 'gallery'>('url'); // 默认选择免费的URL
  const [imageUrl, setImageUrl] = useState('');
  const [altText, setAltText] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [showSizeGuide, setShowSizeGuide] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const validateFile = (file: File): { valid: boolean; error?: string } => {
    // 检查文件大小
    if (file.size > IMAGE_LIMITS.maxFileSize) {
      return { valid: false, error: `File size exceeds 5MB limit. Your file: ${(file.size / 1024 / 1024).toFixed(2)}MB` };
    }

    // 检查文件格式
    const extension = file.name.split('.').pop()?.toUpperCase();
    if (!extension || !IMAGE_LIMITS.formats.includes(extension)) {
      return { valid: false, error: `Unsupported format. Allowed: ${IMAGE_LIMITS.formats.join(', ')}` };
    }

    return { valid: true };
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // 验证文件
      const validation = validateFile(file);
      if (!validation.valid) {
        setError(validation.error || 'Invalid file');
        return;
      }

      setError(null);

      // 创建图片对象检查尺寸
      const img = new window.Image();
      const reader = new FileReader();

      reader.onload = (event) => {
        const result = event.target?.result as string;
        img.onload = () => {
          // 检查尺寸
          if (img.width > IMAGE_LIMITS.maxDimensions.width || img.height > IMAGE_LIMITS.maxDimensions.height) {
            setError(`Image dimensions exceed ${IMAGE_LIMITS.maxDimensions.width}x${IMAGE_LIMITS.maxDimensions.height}px limit`);
            return;
          }
          onInsert(result, altText || file.name);
          onClose();
        };
        img.src = result;
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUrlInsert = () => {
    if (imageUrl) {
      // 简单的URL验证
      if (!imageUrl.match(/^https?:\/\/.+/)) {
        setError('Please enter a valid URL starting with http:// or https://');
        return;
      }
      setError(null);
      onInsert(imageUrl, altText || 'Image');
      onClose();
    }
  };

  const handleUpgradeToPro = () => {
    onClose();
    navigate('/pricing');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full mx-4 overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-gray-900" style={{ fontFamily: 'Inter, sans-serif' }}>
              {isHeaderImage ? 'Insert Header Image' : 'Insert Image'}
            </h2>
            <p className="text-xs text-gray-500 mt-1" style={{ fontFamily: 'Inter, sans-serif' }}>
              {isHeaderImage
                ? 'Recommended: 1200×400px, max 5MB'
                : 'Choose your upload method • Max 5MB • Up to 4096×4096px'}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowSizeGuide(!showSizeGuide)}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              title="Size Guide"
            >
              <Info className="w-4 h-4 text-gray-400" />
            </button>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              aria-label="Close modal"
              title="Close"
            >
              <X className="w-5 h-5 text-gray-500" />
            </button>
          </div>
        </div>

        {/* Size Guide Panel */}
        {showSizeGuide && (
          <div className="px-6 py-3 bg-blue-50 border-b border-blue-100">
            <p className="text-xs font-medium text-blue-800 mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>
              📐 Recommended Image Sizes
            </p>
            <div className="grid grid-cols-3 gap-2 text-xs text-blue-700" style={{ fontFamily: 'Inter, sans-serif' }}>
              <div className="bg-white/50 rounded px-2 py-1">
                <span className="font-medium">Header:</span> 1200×400px
              </div>
              <div className="bg-white/50 rounded px-2 py-1">
                <span className="font-medium">Content:</span> 800×600px
              </div>
              <div className="bg-white/50 rounded px-2 py-1">
                <span className="font-medium">Thumbnail:</span> 400×300px
              </div>
            </div>
            <p className="text-xs text-blue-600 mt-2" style={{ fontFamily: 'Inter, sans-serif' }}>
              💡 Tip: Use descriptive alt text for better SEO and accessibility
            </p>
          </div>
        )}

        {/* Content */}
        <div className="p-6">
          {/* Upload method tabs */}
          {!isHeaderImage && (
            <div className="flex gap-2 mb-6">
              {/* External URL - FREE */}
              <button
                onClick={() => {
                  setUploadMethod('url');
                  setError(null);
                }}
                className={`flex-1 py-3 px-4 rounded-xl border-2 transition-all ${
                  uploadMethod === 'url'
                    ? 'border-[#7C85ED] bg-[#7C85ED]/5'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <LinkIcon className="w-5 h-5 mx-auto mb-1 text-gray-600" />
                <p className="text-sm font-medium" style={{ fontFamily: 'Inter, sans-serif' }}>
                  External URL
                </p>
                <p className="text-xs text-green-600 font-medium" style={{ fontFamily: 'Inter, sans-serif' }}>
                  Free • Link to image
                </p>
              </button>

              {/* Direct Upload - PRO */}
              <button
                onClick={() => {
                  setUploadMethod('upload');
                  setError(null);
                }}
                className={`flex-1 py-3 px-4 rounded-xl border-2 transition-all ${
                  uploadMethod === 'upload'
                    ? 'border-[#7C85ED] bg-[#7C85ED]/5'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <Upload className="w-5 h-5 mx-auto mb-1 text-[#7C85ED]" />
                <p className="text-sm font-medium" style={{ fontFamily: 'Inter, sans-serif' }}>
                  Direct Upload
                </p>
                <p className="text-xs text-[#7C85ED] font-medium" style={{ fontFamily: 'Inter, sans-serif' }}>
                  PRO • Upload files
                </p>
              </button>

              {/* My Gallery - PRO */}
              <button
                onClick={() => {
                  setUploadMethod('gallery');
                  setError(null);
                }}
                className={`flex-1 py-3 px-4 rounded-xl border-2 transition-all ${
                  uploadMethod === 'gallery'
                    ? 'border-[#7C85ED] bg-[#7C85ED]/5'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <FolderOpen className="w-5 h-5 mx-auto mb-1 text-[#7C85ED]" />
                <p className="text-sm font-medium" style={{ fontFamily: 'Inter, sans-serif' }}>
                  My Gallery
                </p>
                <p className="text-xs text-[#7C85ED] font-medium" style={{ fontFamily: 'Inter, sans-serif' }}>
                  PRO • Your media
                </p>
              </button>
            </div>
          )}

          {/* Error message */}
          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-red-700" style={{ fontFamily: 'Inter, sans-serif' }}>
                {error}
              </p>
            </div>
          )}

          {/* External URL - FREE */}
          {uploadMethod === 'url' && (
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-700 mb-2 block" style={{ fontFamily: 'Inter, sans-serif' }}>
                  Image URL
                </label>
                <input
                  type="url"
                  value={imageUrl}
                  onChange={(e) => {
                    setImageUrl(e.target.value);
                    setError(null);
                  }}
                  placeholder="https://example.com/image.jpg"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#7C85ED]"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 mb-2 block" style={{ fontFamily: 'Inter, sans-serif' }}>
                  Alt Text <span className="text-gray-400 font-normal">(Recommended for SEO)</span>
                </label>
                <input
                  type="text"
                  value={altText}
                  onChange={(e) => setAltText(e.target.value)}
                  placeholder="e.g., Product screenshot showing dashboard"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#7C85ED]"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                />
                <p className="text-xs text-gray-400 mt-1" style={{ fontFamily: 'Inter, sans-serif' }}>
                  Describe what the image shows for screen readers and search engines
                </p>
              </div>
              <Button
                onClick={handleUrlInsert}
                disabled={!imageUrl}
                className="w-full bg-[#7C85ED] hover:bg-[#6B74DC]"
              >
                Insert Image
              </Button>
              <p className="text-xs text-gray-500 text-center" style={{ fontFamily: 'Inter, sans-serif' }}>
                Make sure you have permission to use the linked image
              </p>
            </div>
          )}

          {/* Direct Upload - PRO Only */}
          {uploadMethod === 'upload' && (
            <div>
              {isPro ? (
                <>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/png,image/jpeg,image/jpg,image/gif,image/webp"
                    onChange={handleFileSelect}
                    className="hidden"
                  />
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full py-12 border-2 border-dashed border-gray-300 rounded-xl hover:border-[#7C85ED] hover:bg-[#7C85ED]/5 transition-all"
                  >
                    <Upload className="w-12 h-12 mx-auto mb-3 text-[#7C85ED]" />
                    <p className="text-sm font-medium text-gray-700" style={{ fontFamily: 'Inter, sans-serif' }}>
                      Click to upload or drag and drop
                    </p>
                    <p className="text-xs text-gray-500 mt-1" style={{ fontFamily: 'Inter, sans-serif' }}>
                      PNG, JPG, GIF, WebP • Max 5MB • Up to 4096×4096px
                    </p>
                  </button>

                  {/* Alt text input for PRO upload */}
                  <div className="mt-4">
                    <label className="text-sm font-medium text-gray-700 mb-2 block" style={{ fontFamily: 'Inter, sans-serif' }}>
                      Alt Text <span className="text-gray-400 font-normal">(Optional)</span>
                    </label>
                    <input
                      type="text"
                      value={altText}
                      onChange={(e) => setAltText(e.target.value)}
                      placeholder="Describe the image for accessibility"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#7C85ED]"
                      style={{ fontFamily: 'Inter, sans-serif' }}
                    />
                  </div>
                </>
              ) : (
                // PRO Upgrade Prompt
                <div className="text-center py-8">
                  <div className="w-16 h-16 mx-auto mb-4 bg-[#7C85ED]/10 rounded-2xl flex items-center justify-center">
                    <Crown className="w-8 h-8 text-[#7C85ED]" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>
                    Direct Upload is a PRO Feature
                  </h3>
                  <p className="text-sm text-gray-600 mb-4 max-w-sm mx-auto" style={{ fontFamily: 'Inter, sans-serif' }}>
                    Upload images directly to VSPEC servers with automatic optimization and CDN delivery.
                  </p>
                  <ul className="text-left max-w-xs mx-auto space-y-2 mb-6">
                    <li className="flex items-center gap-2 text-sm text-gray-600">
                      <span className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center text-xs">✓</span>
                      Upload up to 5MB per image
                    </li>
                    <li className="flex items-center gap-2 text-sm text-gray-600">
                      <span className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center text-xs">✓</span>
                      Automatic image optimization
                    </li>
                    <li className="flex items-center gap-2 text-sm text-gray-600">
                      <span className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center text-xs">✓</span>
                      Global CDN for fast loading
                    </li>
                  </ul>
                  <Button
                    onClick={handleUpgradeToPro}
                    className="bg-[#7C85ED] hover:bg-[#6B74DC]"
                  >
                    <Crown className="w-4 h-4 mr-2" />
                    Upgrade to PRO
                  </Button>
                </div>
              )}
            </div>
          )}

          {/* My Gallery - PRO Only */}
          {uploadMethod === 'gallery' && (
            <div>
              {isPro ? (
                <div className="space-y-4">
                  <div className="grid grid-cols-3 gap-3 max-h-64 overflow-y-auto p-1">
                    {/* Gallery items would be loaded from user's media library */}
                    <div className="aspect-square bg-gray-100 rounded-lg flex items-center justify-center border-2 border-dashed border-gray-300 hover:border-[#7C85ED] cursor-pointer transition-all">
                      <div className="text-center">
                        <Upload className="w-6 h-6 mx-auto mb-1 text-gray-400" />
                        <p className="text-xs text-gray-500">Upload</p>
                      </div>
                    </div>
                    {/* Placeholder for empty gallery */}
                    <div className="col-span-2 aspect-video bg-gray-50 rounded-lg flex items-center justify-center">
                      <div className="text-center">
                        <ImageIcon className="w-8 h-8 mx-auto mb-2 text-gray-300" />
                        <p className="text-sm text-gray-400">Your gallery is empty</p>
                        <p className="text-xs text-gray-400 mt-1">Upload images to build your media library</p>
                      </div>
                    </div>
                  </div>
                  <p className="text-xs text-gray-500 text-center" style={{ fontFamily: 'Inter, sans-serif' }}>
                    Select an image from your gallery or upload a new one
                  </p>
                </div>
              ) : (
                // PRO Upgrade Prompt
                <div className="text-center py-8">
                  <div className="w-16 h-16 mx-auto mb-4 bg-[#7C85ED]/10 rounded-2xl flex items-center justify-center">
                    <FolderOpen className="w-8 h-8 text-[#7C85ED]" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>
                    My Gallery is a PRO Feature
                  </h3>
                  <p className="text-sm text-gray-600 mb-4 max-w-sm mx-auto" style={{ fontFamily: 'Inter, sans-serif' }}>
                    Build your personal media library and reuse images across all your documents.
                  </p>
                  <ul className="text-left max-w-xs mx-auto space-y-2 mb-6">
                    <li className="flex items-center gap-2 text-sm text-gray-600">
                      <span className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center text-xs">✓</span>
                      Personal media library
                    </li>
                    <li className="flex items-center gap-2 text-sm text-gray-600">
                      <span className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center text-xs">✓</span>
                      Organize with folders and tags
                    </li>
                    <li className="flex items-center gap-2 text-sm text-gray-600">
                      <span className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center text-xs">✓</span>
                      Reuse across documents
                    </li>
                    <li className="flex items-center gap-2 text-sm text-gray-600">
                      <span className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center text-xs">✓</span>
                      Permanent cloud storage
                    </li>
                  </ul>
                  <Button
                    onClick={handleUpgradeToPro}
                    className="bg-[#7C85ED] hover:bg-[#6B74DC]"
                  >
                    <Crown className="w-4 h-4 mr-2" />
                    Upgrade to PRO
                  </Button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}