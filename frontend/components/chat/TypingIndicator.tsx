import { Bot, LoaderCircle } from "lucide-react";

export default function TypingIndicator() {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-500/20 text-violet-300">
        <Bot size={18} />
      </div>

      <div className="flex items-center gap-2 rounded-2xl rounded-tl-sm border border-[#252b3d] bg-[#171c2b] px-4 py-3 text-sm text-[#929bb2]">
        <LoaderCircle size={16} className="animate-spin text-violet-400" />
        GAIA está pensando...
      </div>
    </div>
  );
}