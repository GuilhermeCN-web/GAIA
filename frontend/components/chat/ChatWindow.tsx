"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { Sparkles } from "lucide-react";

import ChatHeader from "./ChatHeader";
import MessageBubble, { type MessageRole } from "./MessageBubble";
import ChatInput from "./ChatInput";
import TypingIndicator from "./TypingIndicator";

import { sendMessage } from "@/lib/api";

interface Message {
  id: string;
  role: MessageRole;
  content: string;
}

interface ChatWindowProps {
  agentName: string;
}

export default function ChatWindow({ agentName }: ChatWindowProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, loading]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const message = input.trim();

    if (!message || loading) return;

    setMessages((previous) => [
      ...previous,
      {
        id: crypto.randomUUID(),
        role: "user",
        content: message,
      },
    ]);

    setInput("");
    setLoading(true);

    try {
      const result = await sendMessage(message, sessionId);

      setSessionId(result.session_id);

      setMessages((previous) => [
        ...previous,
        {
          id: crypto.randomUUID(),
          role: "assistant",
          content: result.response,
        },
      ]);
    } catch (error) {
      const errorMessage =
        error instanceof Error
          ? error.message
          : "Não foi possível conectar ao agente.";

      setMessages((previous) => [
        ...previous,
        {
          id: crypto.randomUUID(),
          role: "error",
          content: errorMessage,
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="flex h-[calc(100dvh-150px)] min-h-[700px] flex-col overflow-hidden rounded-2xl border border-[#252b3d] bg-[#111522]">
      <ChatHeader agentName={agentName} />

      <div className="flex flex-1 flex-col gap-5 overflow-y-auto p-5">
        {messages.length === 0 && (
          <div className="m-auto max-w-md text-center">
            <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-violet-500/10">
              <Sparkles size={36} className="text-violet-400" />
            </div>

            <h3 className="text-2xl font-semibold text-white">
              Como posso ajudar?
            </h3>

            <p className="mt-3 text-base leading-relaxed text-[#929bb2]">
              Envie uma mensagem para começar uma conversa com o{" "}
              {agentName}.
            </p>
          </div>
        )}

        {messages.map((message) => (
          <MessageBubble
            key={message.id}
            role={message.role}
            content={message.content}
          />
        ))}

        {loading && <TypingIndicator />}

        <div ref={messagesEndRef} />
      </div>

      <ChatInput
        value={input}
        loading={loading}
        onChange={setInput}
        onSubmit={handleSubmit}
      />
    </section>
  );
}