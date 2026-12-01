import React, { useCallback, useState } from 'react';
import { Upload, X, Loader2, Image as ImageIcon, ChevronUp, ChevronDown } from 'lucide-react';
import { mediaService } from '../../services/mediaService';
import { optimizeImageForUpload } from '../../../utils/imageProcessor';
import type { UploadedFile } from '../../types/admin';
import toast from 'react-hot-toast';

interface ImageUploaderProps {
  multiple?: boolean;
  value: UploadedFile[];
  onChange: (files: UploadedFile[]) => void;
  maxFiles?: number;
  label?: string;
  hasError?: boolean;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({
  multiple = false,
  value,
  onChange,
  maxFiles = 10,
  label = 'Unggah Gambar',
  hasError = false,
}) => {
  const [dragging, setDragging] = useState(false);

  const processFiles = useCallback(
    async (files: FileList) => {
      const toAdd = Array.from(files).slice(0, maxFiles - value.length);
      if (!toAdd.length) return;

      const previews: UploadedFile[] = toAdd.map((f, i) => ({
        file: f,
        preview: URL.createObjectURL(f),
        name: f.name,
        alt_text: '',
        is_main: value.length === 0 && i === 0,
        uploaded: false,
        progress: 0,
      }));

      let current = [...value, ...previews];
      onChange(current);

      // Upload each file
      for (let i = 0; i < previews.length; i++) {
        const idx = value.length + i;
        try {
          const optimizedFile = await optimizeImageForUpload(previews[i].file!);
          const media = await mediaService.upload(optimizedFile, previews[i].alt_text, (pct) => {
            current = current.map((item, j) => (j === idx ? { ...item, progress: pct } : item));
            onChange(current);
          });
          current = current.map((item, j) =>
            j === idx
              ? {
                  ...item,
                  id: media.id,
                  uploaded: true,
                  progress: 100,
                  r2_key: media.r2_key,
                  public_url: media.public_url,
                }
              : item
          );
          onChange(current);
        } catch {
          current = current.map((item, j) => (j === idx ? { ...item, error: 'Gagal upload' } : item));
          onChange(current);
          toast.error(`Gagal upload: ${previews[i].name}`);
        }
      }
    },
    [value, onChange, maxFiles]
  );

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    processFiles(e.dataTransfer.files);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) processFiles(e.target.files);
    e.target.value = '';
  };

  const syncMainFirst = (list: UploadedFile[]) =>
    list.map((f, i) => ({ ...f, is_main: i === 0 }));

  const removeFile = (idx: number) => {
    const copy = [...value];
    const target = copy[idx];
    if (target.id) {
      mediaService.delete(target.id).catch(() => {});
    }
    URL.revokeObjectURL(target.preview);
    copy.splice(idx, 1);
    onChange(syncMainFirst(copy));
  };

  const updateAlt = (idx: number, alt: string) => {
    const copy = [...value];
    copy[idx] = { ...copy[idx], alt_text: alt };
    onChange(copy);
  };

  const moveFile = (idx: number, direction: 'up' | 'down') => {
    const targetIdx = direction === 'up' ? idx - 1 : idx + 1;
    if (targetIdx < 0 || targetIdx >= value.length) return;
    const copy = [...value];
    const [moved] = copy.splice(idx, 1);
    copy.splice(targetIdx, 0, moved);
    onChange(syncMainFirst(copy));
  };

  const canAdd = value.length < maxFiles && (multiple || value.length === 0);

  return (
    <div className="space-y-3">
      {/* Preview grid (di atas kotak upload) */}
      {value.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          {value.map((file, idx) => (
            <div
              key={`${file.name}-${idx}`}
              className={`relative group rounded-xl overflow-hidden border-2 transition-colors ${
                idx === 0 ? 'border-blue-500' : 'border-slate-200'
              }`}
            >
              {/* Image */}
              <div className="aspect-video bg-slate-100 relative">
                {file.preview ? (
                  <img
                    src={file.preview}
                    alt={file.alt_text || file.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <ImageIcon size={24} className="text-slate-400" />
                  </div>
                )}

                {/* Sequence badge */}
                <div className="absolute top-1.5 left-1.5">
                  <span className="bg-slate-900/70 text-white text-[10px] font-semibold px-1.5 py-0.5 rounded-md">
                    #{idx + 1}
                  </span>
                </div>

                {/* Upload progress overlay */}
                {!file.uploaded && !file.error && (
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                    <div className="text-center">
                      <Loader2 size={20} className="text-white animate-spin mx-auto" />
                      <p className="text-white text-xs mt-1">{file.progress ?? 0}%</p>
                    </div>
                  </div>
                )}

                {/* Error overlay */}
                {file.error && (
                  <div className="absolute inset-0 bg-red-500/60 flex items-center justify-center">
                    <p className="text-white text-xs font-medium text-center px-2">{file.error}</p>
                  </div>
                )}

                {/* Actions */}
                <div className="absolute top-1.5 right-1.5 flex gap-1 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                  {value.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() => moveFile(idx, 'up')}
                        disabled={idx === 0}
                        title="Geser ke atas"
                        className="p-1 rounded-lg bg-white/90 text-slate-600 hover:bg-blue-50 hover:text-blue-600 shadow-sm disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-white/90 disabled:hover:text-slate-600"
                      >
                        <ChevronUp size={12} />
                      </button>
                      <button
                        type="button"
                        onClick={() => moveFile(idx, 'down')}
                        disabled={idx === value.length - 1}
                        title="Geser ke bawah"
                        className="p-1 rounded-lg bg-white/90 text-slate-600 hover:bg-blue-50 hover:text-blue-600 shadow-sm disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-white/90 disabled:hover:text-slate-600"
                      >
                        <ChevronDown size={12} />
                      </button>
                    </>
                  )}
                  <button
                    type="button"
                    onClick={() => removeFile(idx)}
                    title="Hapus gambar"
                    className="p-1 rounded-lg bg-white/90 text-slate-600 hover:bg-red-50 hover:text-red-600 shadow-sm"
                  >
                    <X size={12} />
                  </button>
                </div>

                {idx === 0 && (
                  <div className="absolute bottom-1.5 left-1.5">
                    <span className="bg-blue-600 text-white text-[10px] font-semibold px-1.5 py-0.5 rounded-md">
                      Utama
                    </span>
                  </div>
                )}
              </div>

              {/* Alt text input */}
              <div className="p-2 bg-white">
                <input
                  type="text"
                  value={file.alt_text}
                  onChange={(e) => updateAlt(idx, e.target.value)}
                  placeholder="Alt text gambar"
                  className="w-full text-xs px-2 py-1 rounded-lg border border-slate-200 text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-blue-400"
                />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Drop zone (di bawah preview gambar) */}
      {canAdd && (
        <div
          onDrop={handleDrop}
          onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
          onDragLeave={() => setDragging(false)}
          className={`relative border-2 border-dashed rounded-xl p-6 text-center transition-colors cursor-pointer ${
            dragging
              ? 'border-blue-400 bg-blue-50'
              : hasError
              ? 'border-red-400 bg-red-50/30'
              : 'border-slate-200 hover:border-blue-300 hover:bg-slate-50'
          }`}
        >
          <input
            type="file"
            accept="image/*"
            multiple={multiple}
            onChange={handleChange}
            className="absolute inset-0 opacity-0 cursor-pointer"
          />
          <div className="flex flex-col items-center gap-2 pointer-events-none">
            <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center">
              <Upload size={18} className="text-slate-500" />
            </div>
            <div>
              <p className="text-xs sm:text-sm font-medium text-slate-700">{label}</p>
              <p className="text-[11px] sm:text-xs text-slate-400 mt-0.5">
                {dragging ? 'Lepaskan untuk upload' : 'Seret & lepas atau klik untuk pilih'}
              </p>
              {multiple && (
                <p className="text-[11px] text-slate-400 mt-1">
                  Minimal 1 gambar, maksimal {maxFiles} gambar
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
