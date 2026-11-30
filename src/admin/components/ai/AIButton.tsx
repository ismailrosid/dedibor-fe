import React, { useState } from 'react';
import { Bot, Loader2 } from 'lucide-react';
import { aiService } from '../../services/aiService';
import { useLocation } from 'react-router-dom';
import toast from 'react-hot-toast';

interface AIButtonProps {
  fieldLabel: string;
  prompt: string;
  params?: Record<string, string>;
  onBeforeClick?: () => boolean;
  onResult: (text: string) => void;
  className?: string;
}

export const AIButton: React.FC<AIButtonProps> = ({ fieldLabel, prompt, params, onBeforeClick, onResult, className = '' }) => {
  const { pathname } = useLocation();
  const [loading, setLoading] = useState(false);

  const handleClick = async () => {
    if (onBeforeClick && !onBeforeClick()) return;
    setLoading(true);
    try {
      const raw = await aiService.assist({ prompt, page: pathname, mode: 'inline', params });
      const cleaned = raw.trim().replace(/^["'«»]|["'«»]$/g, '').trim();
      onResult(cleaned);
      toast.success(`AI berhasil membuat ${fieldLabel}`);
    } catch {
      toast.error('Gagal menghubungi AI. Coba lagi.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={loading}
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors ${className}`}
      title={`Bantu buat ${fieldLabel} dengan AI`}
    >
      {loading ? <Loader2 size={12} className="animate-spin" /> : <Bot size={12} />}
      {loading ? 'Membuat...' : 'Bantu AI'}
    </button>
  );
};
