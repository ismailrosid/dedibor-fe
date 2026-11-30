import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Check, Search, Loader2 } from 'lucide-react';

export interface SelectOption {
  value: string;
  label: string;
}

export interface CustomSelectProps {
  id?: string;
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
  placeholder?: string;
  theme?: 'light' | 'dark';
  className?: string;
  buttonClassName?: string;
  searchable?: boolean;
  searchPlaceholder?: string;
  disabled?: boolean;
  loading?: boolean;
}

export const CustomSelect: React.FC<CustomSelectProps> = ({
  id,
  value,
  onChange,
  options,
  placeholder = 'Pilih opsi...',
  theme = 'light',
  className = '',
  buttonClassName = '',
  searchable = false,
  searchPlaceholder = 'Cari...',
  disabled = false,
  loading = false,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const selectedOption = options.find((opt) => opt.value === value);

  const filteredOptions = searchable && search.trim()
    ? options.filter((opt) =>
        opt.label.toLowerCase().includes(search.toLowerCase())
      )
    : options;

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent | TouchEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('touchstart', handleClickOutside);
      if (searchable) {
        setTimeout(() => searchInputRef.current?.focus(), 20);
      }
    } else {
      setSearch('');
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, [isOpen, searchable]);

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const isLight = theme === 'light';

  return (
    <div
      ref={containerRef}
      className={`relative w-full ${isOpen ? 'z-50' : 'z-10'} ${className}`}
    >
      {/* Trigger Button */}
      <button
        id={id}
        type="button"
        disabled={disabled || loading}
        onClick={() => !disabled && !loading && setIsOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        className={`w-full flex items-center justify-between text-left rounded-lg sm:rounded-xl px-3 py-2 sm:px-4 sm:py-2.5 text-xs sm:text-sm transition-all duration-150 outline-none select-none font-medium disabled:opacity-60 disabled:cursor-not-allowed ${
          isLight
            ? `bg-white border ${
                isOpen
                  ? 'border-brand-blue ring-2 ring-sky-500/20'
                  : 'border-slate-300 hover:border-slate-400'
              } ${selectedOption ? 'text-slate-800' : 'text-slate-400'}`
            : `bg-slate-800 border ${
                isOpen
                  ? 'border-sky-400 ring-2 ring-sky-400/20'
                  : 'border-slate-700 hover:border-slate-600'
              } text-white`
        } ${buttonClassName}`}
      >
        <span className="truncate">
          {loading ? 'Memuat...' : selectedOption ? selectedOption.label : placeholder}
        </span>
        {loading ? (
          <Loader2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 ml-1.5 sm:ml-2 shrink-0 animate-spin text-slate-400" />
        ) : (
          <ChevronDown
            className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ml-1.5 sm:ml-2 shrink-0 transition-transform duration-200 ${
              isOpen ? 'rotate-180 text-brand-blue' : 'text-slate-400'
            }`}
          />
        )}
      </button>

      {/* Styled Dropdown Menu Popup - 100% Solid & Crisp */}
      {isOpen && (
        <div
          role="listbox"
          tabIndex={-1}
          style={{ backgroundColor: isLight ? '#ffffff' : '#1e293b' }}
          className={`absolute top-full left-0 right-0 mt-1 z-50 rounded-xl shadow-2xl border overflow-hidden ${
            isLight
              ? 'border-slate-200 shadow-slate-900/20'
              : 'border-slate-700 shadow-black/80'
          }`}
        >
          {searchable && (
            <div className={`p-2 border-b ${isLight ? 'border-slate-100 bg-slate-50/70' : 'border-slate-700'}`}>
              <div className="relative">
                <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                <input
                  ref={searchInputRef}
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder={searchPlaceholder}
                  className={`w-full pl-8 pr-2.5 py-1.5 rounded-lg text-xs outline-none ${
                    isLight
                      ? 'bg-white border border-slate-200 text-slate-800 placeholder-slate-400 focus:border-blue-500'
                      : 'bg-slate-900 border border-slate-700 text-white placeholder-slate-400 focus:border-sky-400'
                  }`}
                />
              </div>
            </div>
          )}

          <div className="max-h-56 sm:max-h-60 overflow-y-auto divide-y divide-slate-100 sm:divide-slate-100/60 custom-scrollbar">
            {filteredOptions.length === 0 ? (
              <div className="px-3.5 py-4 text-center text-xs text-slate-400">
                Tidak ada hasil ditemukan
              </div>
            ) : (
              filteredOptions.map((option) => {
                const isSelected = option.value === value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => {
                      onChange(option.value);
                      setIsOpen(false);
                    }}
                    className={`w-full flex items-center justify-between text-left px-3.5 py-2.5 text-xs sm:text-sm transition-colors duration-100 ${
                      isSelected
                        ? isLight
                          ? 'bg-sky-50 text-brand-blue font-bold'
                          : 'bg-sky-950/60 text-sky-300 font-bold'
                        : isLight
                        ? 'text-slate-800 hover:bg-slate-50 font-normal'
                        : 'text-slate-300 hover:bg-slate-700/60 font-normal'
                    }`}
                  >
                    <span className="truncate">{option.label}</span>
                    {isSelected && (
                      <Check
                        className={`w-4 h-4 ml-2 shrink-0 ${
                          isLight ? 'text-brand-blue' : 'text-sky-400'
                        }`}
                      />
                    )}
                  </button>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default CustomSelect;
