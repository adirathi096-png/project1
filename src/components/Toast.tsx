import { useEffect } from 'react';
import { CheckCircle, X } from 'lucide-react';

type ToastProps = {
  message: string;
  show: boolean;
  onClose: () => void;
};

export function Toast({ message, show, onClose }: ToastProps) {
  useEffect(() => {
    if (show) {
      const timer = setTimeout(onClose, 2500);
      return () => clearTimeout(timer);
    }
  }, [show, onClose]);

  return (
    <div
      className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-[80] transition-all duration-300 ${
        show ? 'translate-y-0 opacity-100' : 'translate-y-16 opacity-0 pointer-events-none'
      }`}
    >
      <div className="flex items-center gap-3 px-5 py-3 rounded-full bg-[#2a2a2a] border border-amber-500/30 shadow-xl">
        <CheckCircle className="w-5 h-5 text-green-400" />
        <span className="text-white text-sm font-medium">{message}</span>
        <button onClick={onClose} className="ml-2 text-gray-500 hover:text-white">
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
