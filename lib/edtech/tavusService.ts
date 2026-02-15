const TAVUS_API_URL = 'https://tavusapi.com/v2';

export interface TavusConversationResponse {
  conversation_id: string;
  conversation_name: string;
  conversation_url: string;
  status: string;
  created_at: string;
}

export interface CreateConversationParams {
  apiKey: string;
  replicaId?: string;
  personaId?: string;
  conversationName?: string;
  customGreeting?: string;
  conversationalContext?: string;
}

/**
 * Creates a new Tavus conversation.
 * Returns a conversation_url that can be used to join the video call.
 */
export async function createTavusConversation(
  params: CreateConversationParams
): Promise<TavusConversationResponse> {
  const { apiKey, replicaId, personaId, conversationName, customGreeting, conversationalContext } = params;

  const body: Record<string, string> = {};

  // Either replica_id or persona_id is required
  if (replicaId) {
    body.replica_id = replicaId;
  }
  if (personaId) {
    body.persona_id = personaId;
  }
  if (conversationName) {
    body.conversation_name = conversationName;
  }
  if (customGreeting) {
    body.custom_greeting = customGreeting;
  }
  if (conversationalContext) {
    body.conversational_context = conversationalContext;
  }

  const response = await fetch(`${TAVUS_API_URL}/conversations`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
    },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || `Failed to create conversation: ${response.status}`);
  }

  return response.json();
}

/**
 * Creates a Tavus Persona (optional - for advanced use cases)
 */
export async function createTavusPersona(
  apiKey: string,
  personaConfig: {
    persona_name: string;
    system_prompt: string;
    context?: string;
    default_replica_id?: string;
  }
) {
  const response = await fetch(`${TAVUS_API_URL}/personas`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
    },
    body: JSON.stringify({
      ...personaConfig,
      pipeline_mode: 'full',
    }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || `Failed to create persona: ${response.status}`);
  }

  return response.json();
}
