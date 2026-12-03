import { Bot } from "lucide-react";

interface ChatHeaderProps {
  agentName: string;
}

export default function ChatHeader({
  agentName,
}: ChatHeaderProps) {
  return (
    <div className="flex items-center gap-4 border-b border-[#252b3d] p-5">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-blue-600">
        <Bot size={26} className="text-white" />
      </div>

      <div>
        <h2 className="text-lg font-semibold text-white">
          {agentName}
        </h2>

        <p className="text-sm text-[#929bb2]">
          General Artificial Inteligence Assistant
        </p>
      </div>

      <div className="ml-auto flex items-center gap-2 text-sm text-[#929bb2]">
        <span className="h-2.5 w-2.5 rounded-full bg-violet-400" />
        Chat
      </div>
    </div>
  );
}