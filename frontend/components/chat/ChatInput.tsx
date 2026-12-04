"use client";

import { ArrowUp } from "lucide-react";
import type { FormEvent, KeyboardEvent } from "react";

interface ChatInputProps {
  value: string;
  loading: boolean;
  onChange: (value: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
}

export default function ChatInput({
  value,
  loading,
  onChange,
  onSubmit,
}: ChatInputProps) {
  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      event.currentTarget.form?.requestSubmit();
    }
  }

  return (
    <form onSubmit={onSubmit} className="border-t border-[#252b3d] p-5">
      <div className="flex items-end gap-3 rounded-xl border border-[#343b52] bg-[#090b12] p-2 transition focus-within:border-violet-500/60">
        <textarea
          value={value}
          onChange={(event) => onChange(event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Digite sua mensagem..."
          rows={1}
          disabled={loading}
          className="max-h-32 min-h-10 flex-1 resize-y bg-transparent px-3 py-2 text-sm text-white outline-none placeholder:text-[#68728a] disabled:opacity-50"
        />

        <button
          type="submit"
          disabled={loading || !value.trim()}
          aria-label="Enviar mensagem"
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-violet-600 to-blue-600 text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ArrowUp size={21} />
        </button>
      </div>

      <p className="mt-3 text-center text-sm text-white">
        A inteligência artificial pode cometer erros. Verifique informações importantes.
      </p>
      <p className="mt-3 text-center text-xs text-[#A90000]">
        O sistema pode não estar disponível em horários de manutenção ou de alta demanda.
      </p>
    </form>
  );
}