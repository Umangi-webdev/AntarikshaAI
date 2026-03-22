import { useEffect, useRef } from 'react';

interface NewMissionModalProps {
  onLaunch: () => void;
  onCancel: () => void;
  isLaunching: boolean;
}

export default function NewMissionModal({ onLaunch, onCancel, isLaunching }: NewMissionModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const launchBtnRef = useRef<HTMLButtonElement>(null);
  const cancelBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onCancel();
      } else if (e.key === 'Tab') {
        if (document.activeElement === cancelBtnRef.current) {
          e.preventDefault();
          launchBtnRef.current?.focus();
        } else if (document.activeElement === launchBtnRef.current) {
          e.preventDefault();
          cancelBtnRef.current?.focus();
        } else {
          e.preventDefault();
          cancelBtnRef.current?.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    cancelBtnRef.current?.focus();

    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onCancel]);

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onCancel();
    }
  };

  return (
    <div 
      className="fixed inset-0 bg-[var(--color-modal-overlay)] backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-[modalEntry_180ms_ease-out]"
      onClick={handleBackdropClick}
    >
      <div 
        ref={modalRef} 
        className="w-full max-w-sm bg-[#121626]/80 backdrop-blur-2xl border border-[var(--color-border-strong)] rounded-2xl p-6 shadow-[0_8px_32px_rgba(0,0,0,0.8)] relative overflow-hidden"
      >
        {/* Subtle accent top border glow */}
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[var(--color-accent)] to-transparent opacity-50" />
        
        <h2 className="font-space-grotesk font-semibold text-xl text-[var(--color-text-primary)]">
          Start a new mission?
        </h2>
        
        <p className="font-geist text-[14px] text-[var(--color-text-secondary)] mt-1.5 leading-relaxed">
          Your current conversation will drift into the void.
        </p>
        
        <div className="flex gap-3 mt-8">
          <button
            ref={cancelBtnRef}
            onClick={onCancel}
            disabled={isLaunching}
            className="flex-1 h-10 border border-[var(--color-border-strong)] bg-transparent rounded-lg text-[12px] uppercase tracking-widest text-[var(--color-text-muted)] font-geist hover:text-[var(--color-text-primary)] hover:border-[var(--color-text-muted)] transition-colors active:scale-95 cursor-pointer focus:outline-none disabled:opacity-30 flex items-center justify-center"
          >
            Abort
          </button>
          <button
            ref={launchBtnRef}
            onClick={onLaunch}
            disabled={isLaunching}
            className="flex-1 h-10 bg-[var(--color-accent)] rounded-lg text-[#07090f] text-[12px] font-bold uppercase tracking-widest font-geist hover:scale-[1.02] hover:shadow-[0_0_15px_var(--color-accent-dim)] transition-all active:scale-95 cursor-pointer focus:outline-none disabled:opacity-80 flex items-center justify-center gap-2"
          >
            {isLaunching ? (
              <>
                <div className="w-4 h-4 border-2 border-[#07090f] border-t-transparent rounded-full animate-spin" />
                Launching...
              </>
            ) : "Launch"}
          </button>
        </div>
      </div>
    </div>
  );
}
