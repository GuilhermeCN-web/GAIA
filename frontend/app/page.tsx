import ChatWindow from "@/components/chat/ChatWindow";

export default function Home() {
  return (
    <div className="mx-auto w-full h-19/20">
      <ChatWindow agentName="GAIA" />
    </div>
  );
}