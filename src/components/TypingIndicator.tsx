import { Bot } from 'lucide-react';

export default function TypingIndicator() {
  return (
    <div className="flex flex-col items-start w-full px-4 py-2 mb-6 sm:mb-8 animate-[messageEntry_300ms_ease-out]">
      <div className="flex items-center gap-2 mb-1.5">
        <div className="flex items-center justify-center w-5 h-5 rounded-full bg-[var(--color-surface-2)] border border-[var(--color-border)] text-[var(--color-accent)] shadow-[0_0_8px_var(--color-accent-dim)]">
          <Bot size={12} />
        </div>
        <div className="text-[9px] uppercase tracking-[0.2em] font-geist text-[var(--color-accent)]">
          ANTRIKSHA
        </div>
      </div>
      <div className="w-full pl-4 py-0 border-l-2 border-[var(--color-accent)]">
        <div className="flex items-center gap-2 text-[13px] font-geist-mono text-[var(--color-text-muted)] italic animate-pulse">
          Analyzing mission data...
        </div>
      </div>
    </div>
  );
}
