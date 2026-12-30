export type AiProviderId =
  | 'gemini'
  | 'agentrouter'
  | 'deepseek'
  | 'groq'
  | 'openrouter'
  | 'openai'
  | 'anthropic'
  | 'custom';

export interface ProviderSpec {
  id: AiProviderId;
  label: string;
  shortLabel: string;
  keyPlaceholder: string;
  keyUrl?: string;
  keyUrlLabel?: string;
  defaultBaseUrl: string;
  baseUrlPresets?: { label: string; url: string }[];
  defaultModel: string;
  suggestedModels: { id: string; label: string }[];
  requiresKey: boolean;
  supportsCustomUrl?: boolean;
  note: string;
}

export const AI_PROVIDERS: ProviderSpec[] = [
  {
    id: 'gemini',
    label: 'Google Gemini (Direct API)',
    shortLabel: 'Gemini',
    keyPlaceholder: 'AIzaSy...',
    keyUrl: 'https://aistudio.google.com/apikey',
    keyUrlLabel: 'Get Gemini key (Google AI Studio)',
    defaultBaseUrl: 'https://generativelanguage.googleapis.com/v1beta',
    defaultModel: 'gemini-2.5-flash',
    suggestedModels: [
      { id: 'gemini-2.5-flash', label: 'gemini-2.5-flash (Fast & free tier)' },
      { id: 'gemini-2.5-pro', label: 'gemini-2.5-pro (Deep reasoning)' },
      { id: 'gemini-helium', label: 'gemini-helium' },
      { id: 'gemini-3.5-flash-lite', label: 'gemini-3.5-flash-lite' },
    ],
    requiresKey: true,
    note: 'Direct browser call via x-goog-api-key header. Click "Fetch Models" to list every model active on your key.',
  },
  {
    id: 'agentrouter',
    label: 'AgentRouter (DeepSeek & Multi-Model)',
    shortLabel: 'AgentRouter',
    keyPlaceholder: 'sk-...',
    keyUrl: 'https://agentrouter.org',
    keyUrlLabel: 'Get AgentRouter API key',
    defaultBaseUrl: 'https://agentrouter.org/v1',
    baseUrlPresets: [
      { label: 'agentrouter.org/v1', url: 'https://agentrouter.org/v1' },
      { label: 'co.agentrouter.org/v1', url: 'https://co.agentrouter.org/v1' },
      { label: 'agent-router.net/aggregate/openai/v1', url: 'https://agent-router.net/aggregate/openai/v1' },
    ],
    defaultModel: 'deepseek-v4-flash',
    suggestedModels: [
      { id: 'deepseek-v4-flash', label: 'deepseek-v4-flash (Fast)' },
      { id: 'deepseek-v4-pro', label: 'deepseek-v4-pro (Deep reasoning)' },
      { id: 'deepseek-flash', label: 'deepseek-flash' },
      { id: 'agentrouter/deepseek-v4-flash', label: 'agentrouter/deepseek-v4-flash' },
    ],
    requiresKey: true,
    supportsCustomUrl: true,
    note: 'Paste your AgentRouter API key for DeepSeek models. Switch Base URL preset if your key uses agent-router.net, and click refresh to load your live model list.',
  },
  {
    id: 'deepseek',
    label: 'DeepSeek (Official API)',
    shortLabel: 'DeepSeek',
    keyPlaceholder: 'sk-...',
    keyUrl: 'https://platform.deepseek.com/api_keys',
    keyUrlLabel: 'Get DeepSeek API key',
    defaultBaseUrl: 'https://api.deepseek.com',
    defaultModel: 'deepseek-flash',
    suggestedModels: [
      { id: 'deepseek-flash', label: 'deepseek-flash (Fast, thinking + non-thinking)' },
      { id: 'deepseek-v4-pro', label: 'deepseek-v4-pro (Complex math & reasoning)' },
    ],
    requiresKey: true,
    note: 'Uses DeepSeek’s official OpenAI-compatible API. Note: legacy deepseek-chat / deepseek-reasoner IDs were retired in favor of deepseek-flash and deepseek-v4-pro.',
  },
  {
    id: 'groq',
    label: 'Groq (Ultra-Fast, Free Tier)',
    shortLabel: 'Groq',
    keyPlaceholder: 'gsk_...',
    keyUrl: 'https://console.groq.com/keys',
    keyUrlLabel: 'Get Groq key',
    defaultBaseUrl: 'https://api.groq.com/openai/v1',
    defaultModel: 'llama-3.3-70b-versatile',
    suggestedModels: [
      { id: 'llama-3.3-70b-versatile', label: 'llama-3.3-70b-versatile' },
      { id: 'llama-3.1-8b-instant', label: 'llama-3.1-8b-instant' },
      { id: 'qwen/qwen3-32b', label: 'qwen3-32b' },
    ],
    requiresKey: true,
    note: 'OpenAI-compatible endpoint with very fast token speeds.',
  },
  {
    id: 'openrouter',
    label: 'OpenRouter (Any Model, One Key)',
    shortLabel: 'OpenRouter',
    keyPlaceholder: 'sk-or-v1-...',
    keyUrl: 'https://openrouter.ai/keys',
    keyUrlLabel: 'Get OpenRouter key',
    defaultBaseUrl: 'https://openrouter.ai/api/v1',
    defaultModel: 'google/gemini-2.5-flash',
    suggestedModels: [
      { id: 'google/gemini-2.5-flash', label: 'google/gemini-2.5-flash' },
      { id: 'openai/gpt-4o-mini', label: 'openai/gpt-4o-mini' },
      { id: 'anthropic/claude-3.5-sonnet', label: 'anthropic/claude-3.5-sonnet' },
      { id: 'deepseek/deepseek-r1', label: 'deepseek/deepseek-r1' },
    ],
    requiresKey: true,
    note: 'Switch between Gemini, GPT, Claude, DeepSeek, Llama & free models using one API key.',
  },
  {
    id: 'openai',
    label: 'OpenAI (GPT)',
    shortLabel: 'OpenAI',
    keyPlaceholder: 'sk-...',
    keyUrl: 'https://platform.openai.com/api-keys',
    keyUrlLabel: 'Get OpenAI key',
    defaultBaseUrl: 'https://api.openai.com/v1',
    defaultModel: 'gpt-4o-mini',
    suggestedModels: [
      { id: 'gpt-4o-mini', label: 'gpt-4o-mini (Fast & affordable)' },
      { id: 'gpt-4o', label: 'gpt-4o' },
      { id: 'o3-mini', label: 'o3-mini (Math reasoning)' },
    ],
    requiresKey: true,
    note: 'Uses standard OpenAI Chat Completions API.',
  },
  {
    id: 'anthropic',
    label: 'Anthropic Claude',
    shortLabel: 'Claude',
    keyPlaceholder: 'sk-ant-...',
    keyUrl: 'https://console.anthropic.com/settings/keys',
    keyUrlLabel: 'Get Anthropic key',
    defaultBaseUrl: 'https://api.anthropic.com/v1',
    defaultModel: 'claude-3-5-sonnet-latest',
    suggestedModels: [
      { id: 'claude-3-5-sonnet-latest', label: 'claude-3-5-sonnet-latest' },
      { id: 'claude-3-5-haiku-latest', label: 'claude-3-5-haiku-latest' },
    ],
    requiresKey: true,
    note: 'Direct browser access enabled with anthropic-dangerous-direct-browser-access header.',
  },
  {
    id: 'custom',
    label: 'Custom OpenAI-Compatible (Ollama / DeepSeek / Mistral / Together)',
    shortLabel: 'Custom API',
    keyPlaceholder: 'Optional for local Ollama (sk-...)',
    defaultBaseUrl: 'http://localhost:11434/v1',
    defaultModel: 'llama3.2',
    suggestedModels: [
      { id: 'llama3.2', label: 'llama3.2 (Ollama)' },
      { id: 'deepseek-flash', label: 'deepseek-flash' },
      { id: 'deepseek-v4-pro', label: 'deepseek-v4-pro' },
      { id: 'mistral-small-latest', label: 'mistral-small-latest' },
    ],
    requiresKey: false,
    supportsCustomUrl: true,
    note: 'Works with any OpenAI-compatible /v1/chat/completions server (Ollama, LM Studio, DeepSeek, Mistral, Together, etc.).',
  },
];

export interface AiConfig {
  provider: AiProviderId;
  apiKeys: Partial<Record<AiProviderId, string>>;
  models: Partial<Record<AiProviderId, string>>;
  baseUrls?: Partial<Record<AiProviderId, string>>;
  customBaseUrl: string;
  temperature: number;
  persistMode: 'local' | 'session';
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
  provider?: AiProviderId;
  model?: string;
}

const CONFIG_LOCAL_KEY = 'gate_da_studio_ai_config_v1';
const CONFIG_SESSION_KEY = 'gate_da_studio_ai_config_session_v1';
const CHAT_STORAGE_KEY = 'gate_da_studio_ai_chat_v1';

export const defaultAiConfig: AiConfig = {
  provider: 'gemini',
  apiKeys: {},
  models: {},
  baseUrls: {},
  customBaseUrl: 'http://localhost:11434/v1',
  temperature: 0.4,
  persistMode: 'local',
};

export function getProviderSpec(id: AiProviderId): ProviderSpec {
  return AI_PROVIDERS.find((p) => p.id === id) ?? AI_PROVIDERS[0];
}

export function getActiveModel(config: AiConfig): string {
  const custom = config.models[config.provider]?.trim();
  return custom || getProviderSpec(config.provider).defaultModel;
}

export function getActiveBaseUrl(config: AiConfig): string {
  const spec = getProviderSpec(config.provider);
  const override = config.baseUrls?.[config.provider]?.trim();
  if (override) return override.replace(/\/+$/, '');
  if (config.provider === 'custom' && config.customBaseUrl.trim()) {
    return config.customBaseUrl.trim().replace(/\/+$/, '');
  }
  return spec.defaultBaseUrl.replace(/\/+$/, '');
}

export function getActiveKey(config: AiConfig): string {
  return (config.apiKeys[config.provider] || '').trim();
}

export function loadAiConfig(): AiConfig {
  try {
    const rawSession = sessionStorage.getItem(CONFIG_SESSION_KEY);
    if (rawSession) {
      return { ...defaultAiConfig, ...JSON.parse(rawSession), persistMode: 'session' };
    }
    const rawLocal = localStorage.getItem(CONFIG_LOCAL_KEY);
    if (rawLocal) {
      return { ...defaultAiConfig, ...JSON.parse(rawLocal), persistMode: 'local' };
    }
  } catch {
    // ignore storage errors
  }
  return defaultAiConfig;
}

export function saveAiConfig(config: AiConfig): void {
  try {
    if (config.persistMode === 'session') {
      sessionStorage.setItem(CONFIG_SESSION_KEY, JSON.stringify(config));
      localStorage.removeItem(CONFIG_LOCAL_KEY);
    } else {
      localStorage.setItem(CONFIG_LOCAL_KEY, JSON.stringify(config));
      sessionStorage.removeItem(CONFIG_SESSION_KEY);
    }
  } catch {
    // ignore storage errors
  }
}

export function clearAllApiKeys(config: AiConfig): AiConfig {
  const next: AiConfig = { ...config, apiKeys: {} };
  try {
    localStorage.removeItem(CONFIG_LOCAL_KEY);
    sessionStorage.removeItem(CONFIG_SESSION_KEY);
  } catch {
    // ignore
  }
  saveAiConfig(next);
  return next;
}

export function loadChatHistory(): ChatMessage[] {
  try {
    const raw = localStorage.getItem(CHAT_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.slice(-60) : [];
  } catch {
    return [];
  }
}

export function saveChatHistory(messages: ChatMessage[]): void {
  try {
    localStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(messages.slice(-60)));
  } catch {
    // ignore
  }
}

export interface LessonContextInfo {
  number: string;
  title: string;
  sectionTitle: string;
  summary: string;
  syllabusTags: string[];
}

export function buildSystemPrompt(lessonCtx?: LessonContextInfo): string {
  const base = [
    'You are **GATE DA Studio AI Tutor**, an expert instructor for the official Indian **GATE Data Science and Artificial Intelligence (DA)** exam.',
    'Style & formatting rules:',
    '- Always render mathematical expressions in clean LaTeX: inline `$...$` and display `$$...$$` (on their own lines).',
    '- Explain clearly: intuition first, formal formula/definition next, then a crisp exam shortcut or common negative-marking trap.',
    '- When giving practice questions, match official GATE types (MCQ with +1/+2 marks & −1/3 or −2/3 negative marking, MSQ or NAT with 0 negative marking).',
    '- Use clear Markdown headings, bullet lists, and fenced code blocks (e.g. ```python or ```sql) when helpful.',
    '- Be concise, accurate, and encouraging. Never fabricate citations.',
  ];
  if (lessonCtx) {
    base.push(
      '',
      'Active lesson context from the student:',
      `- Section: ${lessonCtx.sectionTitle}`,
      `- Lesson: ${lessonCtx.number} ${lessonCtx.title}`,
      `- Summary: ${lessonCtx.summary}`,
      `- Syllabus tags: ${lessonCtx.syllabusTags.join(', ')}`,
      'Ground explanations and examples in this topic unless the student asks about something else.'
    );
  }
  return base.join('\n');
}

function humanizeApiError(status: number, bodyText: string, providerLabel: string): string {
  let detail = '';
  try {
    const json = JSON.parse(bodyText);
    detail =
      json?.error?.message ||
      json?.message ||
      (typeof json?.error === 'string' ? json.error : '');
  } catch {
    detail = bodyText.slice(0, 220);
  }

  if (status === 401 || status === 403) {
    return `${providerLabel} rejected the API key (HTTP ${status}). Please double-check your key and permissions.${detail ? ` Details: ${detail}` : ''}`;
  }
  if (status === 404) {
    return `Model or endpoint not found on ${providerLabel} (HTTP 404). Try clicking "Fetch Models" or switching the model name.${detail ? ` Details: ${detail}` : ''}`;
  }
  if (status === 429) {
    return `${providerLabel} rate limit or quota exceeded (HTTP 429). Wait a moment or try a lighter model.${detail ? ` Details: ${detail}` : ''}`;
  }
  return `${providerLabel} returned HTTP ${status}.${detail ? ` ${detail}` : ''}`;
}

export async function fetchAvailableModels(config: AiConfig): Promise<string[]> {
  const spec = getProviderSpec(config.provider);
  const apiKey = getActiveKey(config);

  if (config.provider === 'gemini') {
    if (!apiKey) throw new Error('Enter your Gemini API key first to fetch available models.');
    const res = await fetch(`${spec.defaultBaseUrl}/models`, {
      headers: { 'x-goog-api-key': apiKey },
    });
    if (!res.ok) throw new Error(humanizeApiError(res.status, await res.text(), spec.shortLabel));
    const data = (await res.json()) as {
      models?: { name?: string; supportedGenerationMethods?: string[] }[];
    };
    const list = (data.models || [])
      .filter((m) => (m.supportedGenerationMethods || []).includes('generateContent'))
      .map((m) => (m.name || '').replace(/^models\//, ''))
      .filter(Boolean);
    return Array.from(new Set(list)).sort();
  }

  if (config.provider === 'anthropic') {
    return spec.suggestedModels.map((m) => m.id);
  }

  // OpenAI-compatible /models
  const baseUrl = getActiveBaseUrl(config);
  const headers: Record<string, string> = {};
  if (apiKey) headers.Authorization = `Bearer ${apiKey}`;
  const res = await fetch(`${baseUrl}/models`, { headers });
  if (!res.ok) throw new Error(humanizeApiError(res.status, await res.text(), spec.shortLabel));
  const data = (await res.json()) as { data?: { id?: string }[] };
  return (data.data || [])
    .map((m) => m.id || '')
    .filter(Boolean)
    .sort()
    .slice(0, 80);
}

export async function sendTutorMessage(
  config: AiConfig,
  messages: ChatMessage[],
  lessonCtx?: LessonContextInfo
): Promise<string> {
  const spec = getProviderSpec(config.provider);
  const apiKey = getActiveKey(config);
  const model = getActiveModel(config);
  const systemPrompt = buildSystemPrompt(lessonCtx);

  if (spec.requiresKey && !apiKey) {
    throw new Error(`Please add your ${spec.shortLabel} API key in the API Settings panel first.`);
  }

  const recent = messages.slice(-14);

  try {
    if (config.provider === 'gemini') {
      const url = `${spec.defaultBaseUrl}/models/${encodeURIComponent(model)}:generateContent`;
      const contents = recent.map((m) => ({
        role: m.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: m.content }],
      }));
      const res = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': apiKey,
        },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemPrompt }] },
          contents,
          generationConfig: {
            temperature: config.temperature,
            maxOutputTokens: 2048,
          },
        }),
      });
      if (!res.ok) throw new Error(humanizeApiError(res.status, await res.text(), spec.shortLabel));
      const data = (await res.json()) as {
        candidates?: { content?: { parts?: { text?: string }[] }; finishReason?: string }[];
      };
      const text = data.candidates?.[0]?.content?.parts
        ?.map((p) => p.text || '')
        .join('')
        .trim();
      if (!text) {
        throw new Error('Gemini returned an empty response. Try rephrasing or selecting another model.');
      }
      return text;
    }

    if (config.provider === 'anthropic') {
      const res = await fetch(`${spec.defaultBaseUrl}/messages`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': apiKey,
          'anthropic-version': '2023-06-01',
          'anthropic-dangerous-direct-browser-access': 'true',
        },
        body: JSON.stringify({
          model,
          max_tokens: 2048,
          temperature: config.temperature,
          system: systemPrompt,
          messages: recent.map((m) => ({ role: m.role, content: m.content })),
        }),
      });
      if (!res.ok) throw new Error(humanizeApiError(res.status, await res.text(), spec.shortLabel));
      const data = (await res.json()) as { content?: { type: string; text?: string }[] };
      const text = (data.content || [])
        .filter((c) => c.type === 'text')
        .map((c) => c.text || '')
        .join('\n')
        .trim();
      if (!text) throw new Error('Anthropic returned an empty response.');
      return text;
    }

    // OpenAI / AgentRouter / DeepSeek / OpenRouter / Groq / Custom OpenAI-compatible
    const baseUrl = getActiveBaseUrl(config);
    const headers: Record<string, string> = { 'Content-Type': 'application/json' };
    if (apiKey) headers.Authorization = `Bearer ${apiKey}`;
    if (config.provider === 'openrouter') {
      headers['HTTP-Referer'] = window.location.origin;
      headers['X-Title'] = 'GATE DA Studio';
    }

    const res = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        model,
        temperature: config.temperature,
        max_tokens: 2048,
        messages: [
          { role: 'system', content: systemPrompt },
          ...recent.map((m) => ({ role: m.role, content: m.content })),
        ],
      }),
    });
    if (!res.ok) throw new Error(humanizeApiError(res.status, await res.text(), spec.shortLabel));
    const data = (await res.json()) as {
      choices?: { message?: { content?: string } }[];
    };
    const text = data.choices?.[0]?.message?.content?.trim();
    if (!text) throw new Error(`${spec.shortLabel} returned an empty response.`);
    return text;
  } catch (err) {
    if (err instanceof TypeError && err.message.toLowerCase().includes('fetch')) {
      throw new Error(
        `Network or CORS error calling ${spec.shortLabel}. Verify your internet connection and endpoint URL (local servers like Ollama may need OLLAMA_ORIGINS=* enabled).`
      );
    }
    throw err;
  }
}
