import React from 'react';
import { Copy, Trash2 } from 'lucide-react';

interface EditorProps {
  title: React.ReactNode;
  value: string;
  onChange?: (value: string) => void;
  readOnly?: boolean;
  error?: string | null;
  onClear?: () => void;
  className?: string;
}

export const Editor: React.FC<EditorProps> = ({ 
  title, 
  value, 
  onChange, 
  readOnly = false, 
  error, 
  onClear,
  className = "" 
}) => {
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      // Could add a toast notification here
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  return (
    <div className={`flex flex-col h-full bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden ${className}`}>
      <div className="flex items-center justify-between px-4 py-3 bg-slate-50 border-b border-slate-200">
        <h3 className="font-semibold text-slate-700 flex items-center gap-2">
          {title}
        </h3>
        <div className="flex gap-2">
          <button
            onClick={handleCopy}
            className="p-1.5 text-slate-500 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors"
            title="Copy to clipboard"
          >
            <Copy size={16} />
          </button>
          {!readOnly && onClear && (
            <button
              onClick={onClear}
              className="p-1.5 text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors"
              title="Clear"
            >
              <Trash2 size={16} />
            </button>
          )}
        </div>
      </div>
      
      <div className="relative flex-1">
        <textarea
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
          readOnly={readOnly}
          className={`w-full h-full p-4 font-mono text-sm resize-none focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500/20 ${
            readOnly ? 'bg-slate-50 text-slate-600' : 'bg-white text-slate-800'
          }`}
          spellCheck={false}
          placeholder={readOnly ? "Output will appear here..." : "Paste your JSON here..."}
        />
      </div>

      {error && (
        <div className="px-4 py-2 bg-red-50 border-t border-red-100 text-red-600 text-xs font-mono">
          {error}
        </div>
      )}
    </div>
  );
};