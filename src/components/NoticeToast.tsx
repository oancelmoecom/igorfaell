import { X } from 'lucide-react';

interface NoticeToastProps {
  message: string | null;
  onDismiss: () => void;
}

export function NoticeToast({ message, onDismiss }: NoticeToastProps) {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed inset-x-0 bottom-5 z-50 flex justify-center px-5"
    >
      <div className="animate-toast flex w-full max-w-[360px] items-start gap-3 rounded-2xl border border-[#E9B83F]/35 bg-[#12100a]/95 px-4 py-3.5 text-left shadow-[0_18px_40px_rgba(0,0,0,0.75),0_0_24px_-8px_rgba(233,184,63,0.3)] backdrop-blur-md">
        <p className="flex-1 text-[13px] leading-[1.45] text-white/90">{message}</p>
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Fechar aviso"
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-white/55 transition hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9B83F]"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
