interface ErrorBannerProps {
  message: string;
  onRetry: () => void;
}

export default function ErrorBanner({ message, onRetry }: ErrorBannerProps) {
  return (
    <div className="flex items-center justify-between mx-4 mt-4 border-l-2 border-[var(--color-error)] bg-[rgba(224,90,90,0.06)] rounded-r-xl p-4 shadow-[0_0_15px_rgba(224,90,90,0.1)] animate-[messageEntry_300ms_ease-out]">
      <div className="flex flex-col gap-1">
        <span className="text-[10px] uppercase tracking-widest text-[var(--color-error)] font-geist">
          SYSTEM ERROR
        </span>
        <span className="text-[13px] text-[var(--color-text-primary)] font-geist">
          Mission failed. {message}
        </span>
      </div>
      <button
        onClick={onRetry}
        className="ml-4 px-3 py-1.5 rounded-lg text-sm font-geist text-[var(--color-error)] border border-[rgba(224,90,90,0.3)] hover:border-[var(--color-error)] hover:bg-[rgba(224,90,90,0.1)] transition-colors active:scale-95 cursor-pointer"
      >
        Retry
      </button>
    </div>
  );
}
