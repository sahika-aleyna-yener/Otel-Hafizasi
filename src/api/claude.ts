// Client-side API wrapper — routes through the Express proxy at /api/chat
// This keeps the Anthropic API key server-side only

export interface ChatRequest {
  question: string;
  personName: string;
  year: number;
  roomContext: string;
  history?: Array<{ role: 'user' | 'assistant'; content: string }>;
}

export interface ChatResponse {
  answer: string;
  error?: string;
}

export async function sendChatMessage(req: ChatRequest): Promise<ChatResponse> {
  const response = await fetch('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(req),
  });

  if (!response.ok) {
    const errorText = await response.text().catch(() => 'Unknown error');
    throw new Error(`API error ${response.status}: ${errorText}`);
  }

  return response.json() as Promise<ChatResponse>;
}
