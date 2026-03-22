import { suggestionChips } from '@/lib/suggestions';

interface SuggestionChipsProps {
  isVisible: boolean;
  onSelect: (prompt: string) => void;
}

export default function SuggestionChips({ isVisible, onSelect }: SuggestionChipsProps) {
  if (!isVisible) return null;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-2xl mx-auto w-full px-4 mt-2 transition-all duration-300">
      {suggestionChips.map((chip) => (
        <button
          key={chip.id}
          onClick={() => onSelect(chip.prompt)}
          className="flex flex-col items-start p-4 bg-transparent border border-[var(--color-border)] rounded-xl hover:border-[var(--color-border-strong)] hover:bg-[var(--color-accent-dim)] hover:scale-[1.02] hover:shadow-[0_4px_20px_var(--color-accent-dim)] transition-all duration-300 ease-out text-left font-geist group active:scale-95 cursor-pointer"
        >
          <span className="text-[10px] uppercase tracking-widest text-[var(--color-text-muted)] mb-1.5 font-geist-mono transition-colors group-hover:text-[var(--color-accent)]">
            {chip.category}
          </span>
          <span className="text-[14px] text-[var(--color-text-primary)] leading-snug">
            {chip.label}
          </span>
        </button>
      ))}
    </div>
  );
}
