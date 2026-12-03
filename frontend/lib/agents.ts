
import {
  Bot,
  type LucideIcon,
} from "lucide-react";

export interface Agent {
  slug: string;
  name: string;
  description: string;
  category: string;
  icon: LucideIcon;
  available: boolean;
}

export const agents: Agent[] = [
  {
    slug: "general-assistant",
    name: "General Assistant",
    description: "Assistente inteligente para tarefas e dúvidas gerais.",
    category: "Assistente geral",
    icon: Bot,
    available: true,
  }
];
