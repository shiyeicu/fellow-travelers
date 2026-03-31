'use client';

import { useState, useCallback } from 'react';
import { createClient } from '@/lib/supabase/client';
import { useToast } from '@/components/ui/Toast';

interface UploadResult {
  url: string;
  error: string | null;
}

interface UseUploadOptions {
  bucket: string;
  folder?: string;
}

export function useUpload({ bucket, folder = 'uploads' }: UseUploadOptions) {
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const supabase = createClient();
  const { showToast } = useToast();

  const uploadFile = useCallback(
    async (file: File): Promise<UploadResult> => {
      setUploading(true);
      setProgress(0);

      try {
        const fileExt = file.name.split('.').pop();
        const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`;
        const filePath = `${folder}/${fileName}`;

        const { data, error } = await supabase.storage
          .from(bucket)
          .upload(filePath, file, {
            cacheControl: '3600',
            upsert: false,
          });

        if (error) {
          throw error;
        }

        setProgress(100);

        // Get public URL
        const { data: urlData } = supabase.storage
          .from(bucket)
          .getPublicUrl(filePath);

        return { url: urlData.publicUrl, error: null };
      } catch (error: any) {
        console.error('Upload error:', error);
        return { url: '', error: error.message || '上传失败' };
      } finally {
        setUploading(false);
        setProgress(0);
      }
    },
    [bucket, folder, supabase]
  );

  const uploadMultiple = useCallback(
    async (files: File[]): Promise<UploadResult[]> => {
      setUploading(true);
      const results: UploadResult[] = [];

      try {
        for (let i = 0; i < files.length; i++) {
          setProgress(Math.round((i / files.length) * 100));
          const result = await uploadFile(files[i]);
          results.push(result);
        }
        setProgress(100);
      } finally {
        setUploading(false);
        setProgress(0);
      }

      return results;
    },
    [uploadFile]
  );

  const deleteFile = useCallback(
    async (url: string): Promise<boolean> => {
      try {
        const path = url.split(`${bucket}/`)[1];
        if (!path) return false;

        const { error } = await supabase.storage.from(bucket).remove([path]);

        if (error) {
          throw error;
        }

        return true;
      } catch (error) {
        console.error('Delete error:', error);
        return false;
      }
    },
    [bucket, supabase]
  );

  return {
    uploadFile,
    uploadMultiple,
    deleteFile,
    uploading,
    progress,
  };
}

// Simple file input component helper
export function validateFile(file: File, options: {
  maxSize?: number; // in MB
  accept?: string[];
}): { valid: boolean; error?: string } {
  const { maxSize = 10, accept = ['image/*', 'video/*'] } = options;

  // Check file size
  if (file.size > maxSize * 1024 * 1024) {
    return { valid: false, error: `文件大小不能超过 ${maxSize}MB` };
  }

  // Check file type
  const isValidType = accept.some((type) => {
    if (type.endsWith('/*')) {
      const category = type.split('/')[0];
      return file.type.startsWith(category + '/');
    }
    return file.type === type;
  });

  if (!isValidType) {
    return { valid: false, error: '不支持的文件类型' };
  }

  return { valid: true };
}
