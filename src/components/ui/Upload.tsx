'use client';

import { useState, useRef, useCallback } from 'react';
import { useUpload, validateFile } from '@/hooks/useUpload';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';
import { Upload, X, Image, Film, Loader2 } from 'lucide-react';

interface PreviewFile {
  preview: string;
}

interface FileUploadProps {
  value?: string[];
  onChange?: (urls: string[]) => void;
  accept?: string[];
  maxSize?: number;
  maxFiles?: number;
  bucket?: string;
  disabled?: boolean;
}

export function FileUpload({
  value = [],
  onChange,
  accept = ['image/*'],
  maxSize = 10,
  maxFiles = 5,
  bucket = 'media',
  disabled = false,
}: FileUploadProps) {
  const [files, setFiles] = useState<PreviewFile[]>([]);
  const [uploadingUrls, setUploadingUrls] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const { uploadFile, uploading, progress } = useUpload({ bucket });

  const handleFileSelect = useCallback(
    async (e: React.ChangeEvent<HTMLInputElement>) => {
      const selectedFiles = Array.from(e.target.files || []);
      setError(null);

      // Validate files
      for (const file of selectedFiles) {
        const validation = validateFile(file, { maxSize, accept });
        if (!validation.valid) {
          setError(validation.error || '文件验证失败');
          return;
        }
      }

      // Check max files
      if (value.length + selectedFiles.length > maxFiles) {
        setError(`最多只能上传 ${maxFiles} 个文件`);
        return;
      }

      // Create previews
      const newFiles = selectedFiles.map((file) => ({
        preview: URL.createObjectURL(file),
      }));
      setFiles((prev) => [...prev, ...newFiles]);

      // Upload files
      const urls: string[] = [];
      for (const file of selectedFiles) {
        const result = await uploadFile(file);
        if (result.url) {
          urls.push(result.url);
        } else {
          setError(result.error || '上传失败');
        }
      }

      if (urls.length > 0) {
        onChange?.([...value, ...urls]);
        setUploadingUrls((prev) => [...prev, ...urls]);
        setTimeout(() => {
          setUploadingUrls((prev) => prev.filter((u) => !urls.includes(u)));
        }, 1000);
      }

      // Reset input
      if (inputRef.current) {
        inputRef.current.value = '';
      }
    },
    [value, maxFiles, maxSize, accept, onChange, uploadFile]
  );

  const handleRemove = (index: number) => {
    const newFiles = files.filter((_, i) => i !== index);
    setFiles(newFiles);
    const newUrls = value.filter((_, i) => i !== index);
    onChange?.(newUrls);
  };

  const isImage = accept.some((t) => t.startsWith('image/'));
  const isVideo = accept.some((t) => t.startsWith('video/'));

  return (
    <div className="space-y-4">
      {/* Upload Area */}
      <div
        className={cn(
          'border-2 border-dashed border-[#E5E7EB] rounded-xl p-8 text-center transition-colors',
          !disabled && 'hover:border-[#1A1A2E] cursor-pointer',
          disabled && 'opacity-50 cursor-not-allowed'
        )}
        onClick={() => !disabled && inputRef.current?.click()}
      >
        <input
          ref={inputRef}
          type="file"
          accept={accept.join(',')}
          multiple={maxFiles > 1}
          onChange={handleFileSelect}
          disabled={disabled}
          className="hidden"
        />
        <div className="flex flex-col items-center gap-3">
          {uploading ? (
            <>
              <Loader2 className="w-10 h-10 text-[#6B7280] animate-spin" />
              <p className="text-sm text-[#6B7280]">上传中... {progress}%</p>
            </>
          ) : (
            <>
              <Upload className="w-10 h-10 text-[#6B7280]" />
              <div>
                <p className="text-sm font-medium text-[#1A1A2E]">
                  点击上传{isImage ? '图片' : isVideo ? '视频' : '文件'}
                </p>
                <p className="text-xs text-[#6B7280] mt-1">
                  支持 {isImage ? 'JPG、PNG、GIF' : isVideo ? 'MP4、MOV' : ''} 格式，
                  单个文件不超过 {maxSize}MB
                </p>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Error */}
      {error && (
        <p className="text-sm text-[#E94560]">{error}</p>
      )}

      {/* Preview */}
      {files.length > 0 && (
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-4">
          {files.map((file, index) => (
            <div
              key={index}
              className="relative aspect-square rounded-lg overflow-hidden bg-gray-100 group"
            >
              {isImage && (
                <img
                  src={file.preview}
                  alt={`Preview ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              )}
              {isVideo && (
                <div className="w-full h-full flex items-center justify-center bg-gray-200">
                  <Film className="w-8 h-8 text-[#6B7280]" />
                </div>
              )}
              {!isImage && !isVideo && (
                <div className="w-full h-full flex items-center justify-center">
                  <Image className="w-8 h-8 text-[#6B7280]" />
                </div>
              )}
              <button
                type="button"
                onClick={() => handleRemove(index)}
                className="absolute top-2 right-2 w-6 h-6 bg-black/50 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
