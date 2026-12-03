
import { Bot, User, AlertCircle } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export type MessageRole = "user" | "assistant" | "error";

interface MessageBubbleProps {
  role: MessageRole;
  content: string;
}

export default function MessageBubble({
  role,
  content,
}: MessageBubbleProps) {
  const isUser = role === "user";
  const isError = role === "error";

  return (
    <div className={`flex gap-3 ${isUser ? "flex-row-reverse" : ""}`}>
      <div
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
          isUser
            ? "bg-blue-500/20 text-blue-300"
            : isError
              ? "bg-red-500/10 text-red-400"
              : "bg-violet-500/20 text-violet-300"
        }`}
      >
        {isUser ? (
          <User size={18} />
        ) : isError ? (
          <AlertCircle size={18} />
        ) : (
          <Bot size={18} />
        )}
      </div>

      <div
        className={`min-w-0 max-w-[80%] rounded-2xl px-4 py-3 ${
          isUser
            ? "rounded-tr-sm bg-violet-600 text-white"
            : isError
              ? "rounded-tl-sm border border-red-500/20 bg-red-500/10 text-red-300"
              : "rounded-tl-sm border border-[#252b3d] bg-[#171c2b] text-[#e5e7eb]"
        }`}
      >
        <p className="mb-2 text-xs font-semibold opacity-70">
          {isUser ? "Você" : isError ? "Erro" : "General Assistant"}
        </p>

        {role === "assistant" ? (
          <div className="break-words text-sm leading-relaxed">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                h1: ({ children }) => (
                  <h1 className="mb-3 mt-4 text-xl font-bold text-white">
                    {children}
                  </h1>
                ),
                h2: ({ children }) => (
                  <h2 className="mb-2 mt-4 text-lg font-bold text-white">
                    {children}
                  </h2>
                ),
                h3: ({ children }) => (
                  <h3 className="mb-2 mt-3 text-base font-semibold text-white">
                    {children}
                  </h3>
                ),
                p: ({ children }) => (
                  <p className="mb-3 last:mb-0">{children}</p>
                ),
                strong: ({ children }) => (
                  <strong className="font-bold text-white">
                    {children}
                  </strong>
                ),
                em: ({ children }) => (
                  <em className="italic text-violet-200">
                    {children}
                  </em>
                ),
                ul: ({ children }) => (
                  <ul className="mb-3 ml-5 list-disc space-y-1">
                    {children}
                  </ul>
                ),
                ol: ({ children }) => (
                  <ol className="mb-3 ml-5 list-decimal space-y-1">
                    {children}
                  </ol>
                ),
                li: ({ children }) => (
                  <li className="pl-1">{children}</li>
                ),
                blockquote: ({ children }) => (
                  <blockquote className="my-3 border-l-2 border-violet-400 pl-3 text-[#aeb7cc]">
                    {children}
                  </blockquote>
                ),
                hr: () => (
                  <hr className="my-4 border-[#343b52]" />
                ),
                a: ({ href, children }) => (
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-violet-300 underline hover:text-violet-200"
                  >
                    {children}
                  </a>
                ),
                pre: ({ children }) => (
                  <pre className="my-3 overflow-x-auto rounded-xl border border-[#343b52] bg-[#090b12] p-4 text-xs leading-relaxed">
                    {children}
                  </pre>
                ),
                code: ({ className, children }) => (
                  <code
                    className={
                      className
                        ? `${className} font-mono text-[#c4b5fd]`
                        : "rounded bg-[#252b3d] px-1.5 py-0.5 font-mono text-xs text-violet-200"
                    }
                  >
                    {children}
                  </code>
                ),
                table: ({ children }) => (
                  <div className="my-3 overflow-x-auto rounded-lg border border-[#343b52]">
                    <table className="w-full border-collapse text-left text-xs">
                      {children}
                    </table>
                  </div>
                ),
                th: ({ children }) => (
                  <th className="border-b border-[#343b52] bg-[#252b3d] px-3 py-2 font-semibold text-white">
                    {children}
                  </th>
                ),
                td: ({ children }) => (
                  <td className="border-b border-[#343b52] px-3 py-2">
                    {children}
                  </td>
                ),
              }}
            >
              {content}
            </ReactMarkdown>
          </div>
        ) : (
          <p className="whitespace-pre-wrap break-words text-sm leading-relaxed">
            {content}
          </p>
        )}
      </div>
    </div>
  );
}
