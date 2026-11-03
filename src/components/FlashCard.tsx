import { useState, type ReactNode } from "react";
import { ArrowDownRight, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

type FlashCardProps = {
  front: ReactNode;
  back: ReactNode;
  className?: string;
};

/**
 * Tap-to-flip onboarding flashcard.
 * Cream question face on the front, warm gradient answer face on the back.
 */
export function FlashCard({ front, back, className }: FlashCardProps) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div
      role="button"
      tabIndex={0}
      aria-pressed={flipped}
      aria-label="Flashcard, tap to flip"
      onClick={() => setFlipped((current) => !current)}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          setFlipped((current) => !current);
        }
      }}
      data-flipped={flipped}
      className={cn(
        "flashcard relative w-full cursor-pointer select-none rounded-3xl outline-none transition-transform duration-500 hover:-translate-y-1 active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-ring",
        className,
      )}
    >
      <div className="flashcard-inner h-full w-full">
        <div className="flashcard-face card rounded-3xl border border-border p-6">
          <div className="flex h-full flex-col">{front}</div>
          <span className="absolute bottom-4 left-6 text-[10px] uppercase tracking-[0.2em] text-muted-foreground/60">
            Tap to flip
          </span>
          <ArrowDownRight className="absolute bottom-4 right-4 size-4 text-muted-foreground/70" />
        </div>
        <div className="flashcard-face flashcard-back gradient-flash rounded-3xl border border-border/40 p-6">
          <div className="flex h-full flex-col">{back}</div>
          <span className="absolute bottom-4 left-6 text-[10px] uppercase tracking-[0.2em] text-foreground/50">
            Flip back
          </span>
          <RotateCcw className="absolute bottom-4 right-4 size-3.5 text-foreground/50" />
        </div>
      </div>
    </div>
  );
}
