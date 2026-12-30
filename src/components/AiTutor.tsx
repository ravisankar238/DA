import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  Bot,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Eye,
  EyeOff,
  KeyRound,
  Loader2,
  RefreshCw,
  RotateCcw,
  Send,
  Settings2,
  ShieldCheck,
  Sparkles,
  Trash2,
  User,
} from 'lucide-react';
import { ALL_LESSONS, getLessonById } from '../data';
import {
  AI_PROVIDERS,
  clearAllApiKeys,
  fetchAvailableModels,
  getActiveBaseUrl,
  getActiveKey,
  getActiveModel,
  getProviderSpec,
  loadAiConfig,
  loadChatHistory,
  saveAiConfig,
  saveChatHistory,
  sendTutorMessage,
} from '../services/aiClient';
import type { AiConfig, AiProviderId, ChatMessage, LessonContextInfo } from '../services/aiClient';
import { CodeBlock } from './CodeBlock';
import { MathText } from './MathText';

interface AiTutorProps {
  initialLessonId?: string;
  onSelectLesson: (lessonId: string) => void;
}

const QUICK_PROMPTS = [
  'Explain this topic from intuition to formal GATE formulas.',
  'Give me a 2-mark GATE-style numerical question and solve it step-by-step.',
  'List the top 5 exam traps students fall for in this topic.',
  'Quiz me with 1 MCQ and 1 MSQ (hide the answers until I reply).',
  'Derive the main formula cleanly and show a shortcut.',
  'Compare the key algorithms/methods here in a quick summary.',
];

/** Renders assistant Markdown + fenced code blocks + KaTeX math cleanly */
const AiMessageBody: React.FC<{ content: string }> = ({ content }) => {
  const segments = useMemo(() => {
    const out: ({ kind: 'code'; lang: string; code: string } | { kind: 'text'; text: string })[] = [];
    const fenceRe = /```(\w+)?\n([\s\S]*?)```/g;
    let last = 0;
    let m: RegExpExecArray | null;
    while ((m = fenceRe.exec(content)) !== null) {
      if (m.index > last) out.push({ kind: 'text', text: content.slice(last, m.index) });
      out.push({ kind: 'code', lang: m[1] || 'text', code: m[2].replace(/\n$/, '') });
      last = m.index + m[0].length;
    }
    if (last < content.length) out.push({ kind: 'text', text: content.slice(last) });
    return out;
  }, [content]);

  return (
    <div style={{ fontSize: 14.5, lineHeight: 1.7 }}>
      {segments.map((seg, si) => {
        if (seg.kind === 'code') {
          return <CodeBlock key={si} code={seg.code} language={seg.lang} />;
        }
        const lines = seg.text.split('\n');
        return (
          <div key={si}>
            {lines.map((line, li) => {
              const trimmed = line.trim();
              if (!trimmed) return <div key={li} style={{ height: 8 }} />;
              if (trimmed.startsWith('### ')) {
                return (
                  <h4 key={li} style={{ margin: '12px 0 4px', fontSize: 15, fontWeight: 700 }}>
                    <MathText text={trimmed.slice(4)} />
                  </h4>
                );
              }
              if (trimmed.startsWith('## ')) {
                return (
                  <h3 key={li} style={{ margin: '14px 0 6px', fontSize: 16.5, fontWeight: 800 }}>
                    <MathText text={trimmed.slice(3)} />
                  </h3>
                );
              }
              if (trimmed.startsWith('# ')) {
                return (
                  <h3 key={li} style={{ margin: '14px 0 6px', fontSize: 17.5, fontWeight: 800 }}>
                    <MathText text={trimmed.slice(2)} />
                  </h3>
                );
              }
              if (/^[-*]\s+/.test(trimmed)) {
                return (
                  <div key={li} style={{ display: 'flex', gap: 8, paddingLeft: 6, marginBottom: 4 }}>
                    <span style={{ color: 'var(--accent)', fontWeight: 700 }}>•</span>
                    <div style={{ flex: 1 }}>
                      <MathText text={trimmed.replace(/^[-*]\s+/, '')} />
                    </div>
                  </div>
                );
              }
              if (/^\d+\.\s+/.test(trimmed)) {
                const matchNum = trimmed.match(/^(\d+\.)\s+(.*)$/)!;
                return (
                  <div key={li} style={{ display: 'flex', gap: 8, paddingLeft: 6, marginBottom: 4 }}>
                    <span style={{ color: 'var(--accent)', fontWeight: 700, minWidth: 20 }}>
                      {matchNum[1]}
                    </span>
                    <div style={{ flex: 1 }}>
                      <MathText text={matchNum[2]} />
                    </div>
                  </div>
                );
              }
              return (
                <p key={li} style={{ margin: '0 0 6px' }}>
                  <MathText text={line} />
                </p>
              );
            })}
          </div>
        );
      })}
    </div>
  );
};

export const AiTutor: React.FC<AiTutorProps> = ({ initialLessonId, onSelectLesson }) => {
  const [config, setConfig] = useState<AiConfig>(() => loadAiConfig());
  const [messages, setMessages] = useState<ChatMessage[]>(() => loadChatHistory());
  const [contextLessonId, setContextLessonId] = useState<string>(initialLessonId || '');
  const [useContext, setUseContext] = useState(Boolean(initialLessonId));
  const [showSettings, setShowSettings] = useState(() => {
    const c = loadAiConfig();
    const spec = getProviderSpec(c.provider);
    return spec.requiresKey && !getActiveKey(c);
  });
  const [showKey, setShowKey] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [testStatus, setTestStatus] = useState<{ ok: boolean; msg: string } | null>(null);
  const [testing, setTesting] = useState(false);
  const [fetchedModels, setFetchedModels] = useState<string[]>([]);
  const [fetchingModels, setFetchingModels] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    saveAiConfig(config);
  }, [config]);

  useEffect(() => {
    saveChatHistory(messages);
  }, [messages]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const spec = getProviderSpec(config.provider);
  const activeKey = getActiveKey(config);
  const activeModel = getActiveModel(config);
  const isReady = !spec.requiresKey || Boolean(activeKey);

  const lessonInfo = contextLessonId ? getLessonById(contextLessonId) : undefined;
  const lessonCtx: LessonContextInfo | undefined =
    useContext && lessonInfo
      ? {
          number: lessonInfo.lesson.number,
          title: lessonInfo.lesson.title,
          sectionTitle: lessonInfo.section.title,
          summary: lessonInfo.lesson.summary,
          syllabusTags: lessonInfo.lesson.syllabusTags,
        }
      : undefined;

  const modelOptions = useMemo(() => {
    const set = new Set<string>(spec.suggestedModels.map((m) => m.id));
    fetchedModels.forEach((m) => set.add(m));
    return Array.from(set);
  }, [spec, fetchedModels]);

  const updateProvider = (provider: AiProviderId) => {
    setConfig((prev) => ({ ...prev, provider }));
    setFetchedModels([]);
    setTestStatus(null);
    setError(null);
  };

  const updateKey = (val: string) => {
    setConfig((prev) => ({
      ...prev,
      apiKeys: { ...prev.apiKeys, [prev.provider]: val },
    }));
    setTestStatus(null);
  };

  const updateModel = (val: string) => {
    setConfig((prev) => ({
      ...prev,
      models: { ...prev.models, [prev.provider]: val },
    }));
    setTestStatus(null);
  };

  const updateBaseUrl = (val: string) => {
    setConfig((prev) => ({
      ...prev,
      baseUrls: { ...(prev.baseUrls || {}), [prev.provider]: val },
      customBaseUrl: prev.provider === 'custom' ? val : prev.customBaseUrl,
    }));
    setFetchedModels([]);
    setTestStatus(null);
  };

  const handleFetchModels = async () => {
    setFetchingModels(true);
    setTestStatus(null);
    try {
      const list = await fetchAvailableModels(config);
      setFetchedModels(list);
      setTestStatus({ ok: true, msg: `Loaded ${list.length} models from ${spec.shortLabel}.` });
    } catch (e) {
      setTestStatus({ ok: false, msg: e instanceof Error ? e.message : String(e) });
    } finally {
      setFetchingModels(false);
    }
  };

  const handleTestConnection = async () => {
    setTesting(true);
    setTestStatus(null);
    try {
      const reply = await sendTutorMessage(config, [
        {
          id: 'test',
          role: 'user',
          content: 'Reply with strictly: Connected! Ready for GATE DA.',
          timestamp: Date.now(),
        },
      ]);
      setTestStatus({
        ok: true,
        msg: `${spec.shortLabel} (${activeModel}) works! Reply: "${reply.slice(0, 60)}"`,
      });
    } catch (e) {
      setTestStatus({ ok: false, msg: e instanceof Error ? e.message : String(e) });
    } finally {
      setTesting(false);
    }
  };

  const handleClearKeys = () => {
    setConfig((prev) => clearAllApiKeys(prev));
    setFetchedModels([]);
    setTestStatus({ ok: true, msg: 'All stored API keys cleared from this browser.' });
  };

  const handleSend = async (overrideText?: string) => {
    const text = (overrideText ?? input).trim();
    if (!text || loading) return;
    if (!isReady) {
      setShowSettings(true);
      setError(`Add your ${spec.shortLabel} API key in Settings below (or switch to a Custom local server).`);
      return;
    }

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: text,
      timestamp: Date.now(),
    };
    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    if (!overrideText) setInput('');
    setError(null);
    setLoading(true);

    try {
      const reply = await sendTutorMessage(config, nextHistory, lessonCtx);
      const botMsg: ChatMessage = {
        id: `a-${Date.now()}`,
        role: 'assistant',
        content: reply,
        timestamp: Date.now(),
        provider: config.provider,
        model: activeModel,
      };
      setMessages((prev) => [...prev, botMsg]);
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setLoading(false);
    }
  };

  const handleRegenerate = async () => {
    if (loading || messages.length === 0) return;
    const trimmed = [...messages];
    if (trimmed[trimmed.length - 1].role === 'assistant') trimmed.pop();
    if (trimmed.length === 0) return;
    setMessages(trimmed);
    setError(null);
    setLoading(true);
    try {
      const reply = await sendTutorMessage(config, trimmed, lessonCtx);
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          content: reply,
          timestamp: Date.now(),
          provider: config.provider,
          model: activeModel,
        },
      ]);
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard?.writeText(text).then(() => {
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1400);
    });
  };

  return (
    <div className="page-container" style={{ maxWidth: 960 }}>
      {/* Header */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          gap: 14,
          flexWrap: 'wrap',
          marginBottom: 16,
        }}
      >
        <div>
          <span
            className="badge"
            style={{
              background: 'var(--accent-soft)',
              color: 'var(--accent)',
              borderColor: 'var(--accent-border)',
              marginBottom: 8,
            }}
          >
            <Sparkles size={13} /> Bring Your Own API Key (BYOK)
          </span>
          <h1 style={{ margin: 0, fontSize: 28, fontWeight: 800, letterSpacing: '-0.025em' }}>
            GATE DA AI Tutor
          </h1>
          <p style={{ margin: '5px 0 0', color: 'var(--text-secondary)', fontSize: 14 }}>
            Ask doubts, generate GATE numericals, or drill concepts with <strong>Gemini</strong>,{' '}
            <strong>AgentRouter (DeepSeek)</strong>, <strong>DeepSeek</strong>, <strong>Groq</strong>,{' '}
            <strong>OpenRouter</strong>, <strong>OpenAI</strong>, <strong>Claude</strong>, or local{' '}
            <strong>Ollama</strong>.
          </p>
        </div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`btn btn-sm ${showSettings ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setShowSettings((s) => !s)}
          >
            <Settings2 size={14} /> API Settings ({spec.shortLabel})
          </button>
          {messages.length > 0 && (
            <button
              type="button"
              className="btn btn-sm btn-secondary"
              onClick={() => {
                setMessages([]);
                setError(null);
              }}
            >
              <Trash2 size={14} /> Clear Chat
            </button>
          )}
        </div>
      </div>

      {/* Status Bar */}
      <div
        className="card"
        style={{
          padding: '10px 14px',
          marginBottom: 14,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
          flexWrap: 'wrap',
          background: 'var(--bg-subtle)',
          fontSize: 12.5,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          <span
            style={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              background: isReady ? 'var(--success)' : 'var(--warning)',
              display: 'inline-block',
            }}
          />
          <span style={{ fontWeight: 700 }}>
            {isReady ? `${spec.shortLabel} · ${activeModel}` : `${spec.shortLabel} key needed`}
          </span>
          <span style={{ color: 'var(--text-muted)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
            <ShieldCheck size={13} style={{ color: 'var(--success)' }} />
            Keys stay strictly in your browser ({config.persistMode === 'session' ? 'session only' : 'localStorage'})
          </span>
        </div>

        {/* Lesson Context Toggle */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          <label style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontWeight: 600, cursor: 'pointer' }}>
            <input
              type="checkbox"
              checked={useContext}
              onChange={(e) => setUseContext(e.target.checked)}
            />
            Lesson context:
          </label>
          <select
            value={contextLessonId}
            onChange={(e) => {
              setContextLessonId(e.target.value);
              if (e.target.value) setUseContext(true);
            }}
            style={{
              padding: '4px 8px',
              borderRadius: 7,
              border: '1px solid var(--border-strong)',
              background: 'var(--surface)',
              fontSize: 12.5,
              maxWidth: 260,
            }}
          >
            <option value="">General GATE DA (All Sections)</option>
            {ALL_LESSONS.map((l) => (
              <option key={l.id} value={l.id}>
                {l.number} {l.title}
              </option>
            ))}
          </select>
          {useContext && lessonInfo && (
            <button
              type="button"
              className="btn btn-sm btn-ghost"
              style={{ padding: '4px 8px' }}
              onClick={() => onSelectLesson(lessonInfo.lesson.id)}
              title="Open this lesson"
            >
              <BookOpen size={13} />
            </button>
          )}
        </div>
      </div>

      {/* Collapsible API Settings Panel */}
      {showSettings && (
        <section
          className="card"
          style={{
            padding: 18,
            marginBottom: 16,
            borderColor: 'var(--accent-border)',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 10,
              flexWrap: 'wrap',
              marginBottom: 12,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 7, fontWeight: 700, fontSize: 14.5 }}>
              <KeyRound size={16} style={{ color: 'var(--accent)' }} />
              Configure AI Provider &amp; API Key
            </div>
            {spec.keyUrl && (
              <a
                href={spec.keyUrl}
                target="_blank"
                rel="noreferrer"
                style={{ fontSize: 12.5, fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: 4 }}
              >
                {spec.keyUrlLabel} <ExternalLink size={12} />
              </a>
            )}
          </div>

          {/* Provider pills */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 14 }}>
            {AI_PROVIDERS.map((p) => {
              const hasKey = Boolean(config.apiKeys[p.id]?.trim());
              return (
                <button
                  key={p.id}
                  type="button"
                  className={`btn btn-sm ${config.provider === p.id ? 'btn-primary' : 'btn-secondary'}`}
                  onClick={() => updateProvider(p.id)}
                >
                  {p.shortLabel}
                  {hasKey && (
                    <span
                      style={{
                        width: 6,
                        height: 6,
                        borderRadius: '50%',
                        background: config.provider === p.id ? '#fff' : 'var(--success)',
                      }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div style={{ fontSize: 12.5, color: 'var(--text-muted)', marginBottom: 12 }}>{spec.note}</div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
              gap: 12,
            }}
          >
            {/* API Key */}
            <div className="control-group">
              <label>
                {spec.shortLabel} API Key {spec.requiresKey ? '(required)' : '(optional)'}
              </label>
              <div style={{ display: 'flex', gap: 6 }}>
                <input
                  type={showKey ? 'text' : 'password'}
                  value={config.apiKeys[config.provider] || ''}
                  onChange={(e) => updateKey(e.target.value)}
                  placeholder={spec.keyPlaceholder}
                  autoComplete="off"
                  style={{ flex: 1, fontFamily: 'var(--font-mono)', fontSize: 12.5 }}
                />
                <button
                  type="button"
                  className="icon-btn"
                  style={{ width: 34, height: 34 }}
                  onClick={() => setShowKey((s) => !s)}
                  aria-label="Toggle API key visibility"
                >
                  {showKey ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            {/* Model */}
            <div className="control-group">
              <label>Model ID (pick or type custom)</label>
              <div style={{ display: 'flex', gap: 6 }}>
                <input
                  list={`models-${config.provider}`}
                  type="text"
                  value={config.models[config.provider] ?? spec.defaultModel}
                  onChange={(e) => updateModel(e.target.value)}
                  placeholder={spec.defaultModel}
                  style={{ flex: 1, fontFamily: 'var(--font-mono)', fontSize: 12.5 }}
                />
                <datalist id={`models-${config.provider}`}>
                  {modelOptions.map((m) => (
                    <option key={m} value={m} />
                  ))}
                </datalist>
                {config.provider !== 'anthropic' && (
                  <button
                    type="button"
                    className="btn btn-sm btn-secondary"
                    onClick={handleFetchModels}
                    disabled={fetchingModels}
                    title="Fetch live models from API"
                  >
                    {fetchingModels ? <Loader2 size={13} className="spin" /> : <RefreshCw size={13} />}
                  </button>
                )}
              </div>
            </div>

            {/* Custom Base URL (AgentRouter / Custom) */}
            {spec.supportsCustomUrl && (
              <div className="control-group" style={{ gridColumn: '1 / -1' }}>
                <label>Base URL (OpenAI-compatible endpoint)</label>
                <input
                  type="text"
                  value={getActiveBaseUrl(config)}
                  onChange={(e) => updateBaseUrl(e.target.value)}
                  placeholder={spec.defaultBaseUrl}
                  style={{ fontFamily: 'var(--font-mono)', fontSize: 12.5 }}
                />
                {spec.baseUrlPresets && spec.baseUrlPresets.length > 0 && (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 6 }}>
                    {spec.baseUrlPresets.map((preset) => (
                      <button
                        key={preset.url}
                        type="button"
                        className={`btn btn-sm ${getActiveBaseUrl(config) === preset.url ? 'btn-primary' : 'btn-secondary'}`}
                        style={{ padding: '3px 8px', fontSize: 11, fontFamily: 'var(--font-mono)' }}
                        onClick={() => updateBaseUrl(preset.url)}
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Temperature */}
            <div className="control-group">
              <label>Creativity (Temperature): {config.temperature.toFixed(1)}</label>
              <input
                type="range"
                min={0}
                max={1.2}
                step={0.1}
                value={config.temperature}
                onChange={(e) => setConfig((prev) => ({ ...prev, temperature: +e.target.value }))}
              />
            </div>
          </div>

          {/* Persistence & Actions */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 10,
              flexWrap: 'wrap',
              marginTop: 14,
              paddingTop: 12,
              borderTop: '1px solid var(--border)',
            }}
          >
            <label style={{ display: 'inline-flex', alignItems: 'center', gap: 7, fontSize: 12.5, cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={config.persistMode === 'local'}
                onChange={(e) =>
                  setConfig((prev) => ({ ...prev, persistMode: e.target.checked ? 'local' : 'session' }))
                }
              />
              Remember key in this browser&apos;s <code className="inline-code">localStorage</code> (uncheck for session-only)
            </label>

            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <button
                type="button"
                className="btn btn-sm btn-secondary"
                onClick={handleTestConnection}
                disabled={testing || !isReady}
              >
                {testing ? <Loader2 size={14} className="spin" /> : <CheckCircle2 size={14} />}
                Test Connection
              </button>
              <button type="button" className="btn btn-sm btn-ghost" onClick={handleClearKeys} style={{ color: 'var(--danger)' }}>
                Clear All Keys
              </button>
            </div>
          </div>

          {testStatus && (
            <div
              className={`callout ${testStatus.ok ? 'callout-tip' : 'callout-trap'}`}
              style={{ marginTop: 12, marginBottom: 0, padding: '10px 14px', fontSize: 13 }}
            >
              {testStatus.msg}
            </div>
          )}
        </section>
      )}

      {/* Quick Prompts */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 14 }}>
        {QUICK_PROMPTS.map((p) => (
          <button
            key={p}
            type="button"
            className="btn btn-sm btn-secondary"
            style={{ fontSize: 12, fontWeight: 500 }}
            onClick={() => handleSend(p)}
            disabled={loading}
          >
            {p}
          </button>
        ))}
      </div>

      {/* Chat Transcript */}
      <div
        className="card"
        style={{
          minHeight: 340,
          maxHeight: 540,
          overflowY: 'auto',
          padding: 18,
          display: 'flex',
          flexDirection: 'column',
          gap: 14,
          marginBottom: 12,
        }}
      >
        {messages.length === 0 ? (
          <div style={{ margin: 'auto', textAlign: 'center', maxWidth: 480, padding: '24px 12px' }}>
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: 14,
                background: 'var(--accent-soft)',
                color: 'var(--accent)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 12,
              }}
            >
              <Bot size={26} />
            </div>
            <h2 style={{ margin: '0 0 6px', fontSize: 19, fontWeight: 800 }}>
              Your Personal GATE DA Tutor
            </h2>
            <p style={{ margin: 0, fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              {isReady
                ? 'Ask any question from Probability, Linear Algebra, ML, AI, DSA, DBMS, Calculus, or GA — math renders live with KaTeX!'
                : 'Paste a Gemini, AgentRouter (DeepSeek), DeepSeek, Groq, or OpenRouter API key in API Settings above to start chatting. Your key never leaves your browser.'}
            </p>
          </div>
        ) : (
          messages.map((m) => {
            const isUser = m.role === 'user';
            return (
              <div
                key={m.id}
                style={{
                  display: 'flex',
                  gap: 10,
                  alignItems: 'flex-start',
                  justifyContent: isUser ? 'flex-end' : 'flex-start',
                }}
              >
                {!isUser && (
                  <div
                    style={{
                      width: 30,
                      height: 30,
                      borderRadius: 9,
                      background: 'var(--accent-soft)',
                      color: 'var(--accent)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      marginTop: 2,
                    }}
                  >
                    <Bot size={16} />
                  </div>
                )}

                <div
                  style={{
                    maxWidth: '86%',
                    padding: isUser ? '10px 14px' : '12px 16px',
                    borderRadius: 12,
                    background: isUser ? 'var(--accent)' : 'var(--bg-subtle)',
                    color: isUser ? '#fff' : 'var(--text)',
                    border: isUser ? 'none' : '1px solid var(--border)',
                  }}
                >
                  {isUser ? (
                    <div style={{ fontSize: 14.5, whiteSpace: 'pre-wrap' }}>{m.content}</div>
                  ) : (
                    <>
                      <AiMessageBody content={m.content} />
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          gap: 10,
                          marginTop: 10,
                          paddingTop: 8,
                          borderTop: '1px solid var(--border)',
                          fontSize: 11,
                          color: 'var(--text-muted)',
                        }}
                      >
                        <span>
                          {m.provider ? getProviderSpec(m.provider).shortLabel : ''}
                          {m.model ? ` · ${m.model}` : ''}
                        </span>
                        <button
                          type="button"
                          className="btn btn-sm btn-ghost"
                          style={{ padding: '2px 7px', fontSize: 11 }}
                          onClick={() => handleCopy(m.id, m.content)}
                        >
                          {copiedId === m.id ? <Check size={12} /> : <Copy size={12} />}
                          {copiedId === m.id ? 'Copied' : 'Copy'}
                        </button>
                      </div>
                    </>
                  )}
                </div>

                {isUser && (
                  <div
                    style={{
                      width: 30,
                      height: 30,
                      borderRadius: 9,
                      background: 'var(--bg-subtle)',
                      border: '1px solid var(--border)',
                      color: 'var(--text-secondary)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      marginTop: 2,
                    }}
                  >
                    <User size={15} />
                  </div>
                )}
              </div>
            );
          })
        )}

        {loading && (
          <div style={{ display: 'flex', gap: 10, alignItems: 'center', color: 'var(--text-muted)', fontSize: 13.5 }}>
            <Loader2 size={16} className="spin" />
            <span>Thinking with {spec.shortLabel} ({activeModel})...</span>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {error && (
        <div className="callout callout-trap" style={{ margin: '0 0 12px', padding: '10px 14px', fontSize: 13 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 700 }}>
            <AlertCircle size={15} /> Error
          </div>
          {error}
        </div>
      )}

      {/* Composer */}
      <div
        className="card"
        style={{
          padding: 10,
          display: 'flex',
          gap: 10,
          alignItems: 'flex-end',
        }}
      >
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              handleSend();
            }
          }}
          rows={2}
          placeholder={
            lessonCtx
              ? `Ask about ${lessonCtx.number} ${lessonCtx.title}... (Enter to send, Shift+Enter for newline)`
              : 'Ask any GATE DA doubt, derivation, code snippet, or practice problem...'
          }
          style={{
            flex: 1,
            border: 'none',
            background: 'transparent',
            outline: 'none',
            resize: 'vertical',
            fontSize: 14.5,
            padding: '6px 8px',
          }}
        />
        <div style={{ display: 'flex', gap: 6 }}>
          {messages.length > 0 && !loading && (
            <button
              type="button"
              className="btn btn-sm btn-secondary"
              onClick={handleRegenerate}
              title="Regenerate last reply"
            >
              <RotateCcw size={14} />
            </button>
          )}
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => handleSend()}
            disabled={loading || !input.trim()}
          >
            {loading ? <Loader2 size={15} className="spin" /> : <Send size={15} />}
            Send
          </button>
        </div>
      </div>
    </div>
  );
};
