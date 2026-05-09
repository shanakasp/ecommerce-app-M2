import { useRef, useState } from 'react';
import { adminUploadImage } from '../../api/client';

interface ImageUploadFieldProps {
  label?: string;
  value: string;
  onChange: (url: string) => void;
  onError?: (message: string) => void;
  placeholder?: string;
  disabled?: boolean;
}

/**
 * Reusable image field: upload from computer (saved to server local storage) or enter URL.
 * Use everywhere an image URL is needed (product, category, etc.).
 */
export default function ImageUploadField({
  label = 'Image',
  value,
  onChange,
  onError,
  placeholder = 'https://… or upload from computer',
  disabled = false,
}: ImageUploadFieldProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    onError?.('');
    try {
      const { url } = await adminUploadImage(file);
      onChange(url);
    } catch (err) {
      onError?.((err as Error).message);
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  return (
    <div>
      <label className="block text-sm font-medium text-surface-700">{label}</label>
      <div className="mt-1 space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          <input
            type="file"
            ref={inputRef}
            accept="image/jpeg,image/png,image/gif,image/webp"
            className="hidden"
            onChange={handleFileChange}
            disabled={disabled}
          />
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            disabled={disabled || uploading}
            className="rounded-xl border border-surface-200 bg-white px-4 py-2.5 text-sm font-medium text-surface-700 hover:bg-surface-50 disabled:opacity-60"
          >
            {uploading ? 'Uploading…' : 'Upload from computer'}
          </button>
          <span className="text-xs text-surface-500">or enter URL below</span>
        </div>
        <input
          type="url"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="input w-full"
          disabled={disabled}
        />
        {value && (
          <div className="mt-2">
            <p className="mb-1 text-xs font-medium text-surface-500">Preview</p>
            <img src={value} alt="Preview" className="h-24 w-24 rounded-lg border border-surface-200 object-cover" />
          </div>
        )}
      </div>
    </div>
  );
}
