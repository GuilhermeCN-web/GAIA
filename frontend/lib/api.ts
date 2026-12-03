const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

interface ChatResponse {
  response: string;
  session_id: string;
}

export async function sendMessage(
  message: string,
  sessionId: string | null
): Promise<ChatResponse> {
  const response = await fetch(`${API_URL}/chat`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      message,
      session_id: sessionId,
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.detail || "Não foi possível obter uma resposta do agente."
    );
  }

  return data as ChatResponse;
}