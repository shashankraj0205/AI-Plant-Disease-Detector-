import { FormEvent, useEffect, useRef, useState } from 'react';
import { MessageSquare, Send, Trash2, X, Loader2 } from 'lucide-react';
import { formatClassLabel, ScanRecord } from '../utils/diagnostics';

export interface ChatMessageItem {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

interface LeafliyAssistantProps {
  messages: ChatMessageItem[];
  latestScan: ScanRecord | null;
  onAddMessage: (role: 'user' | 'assistant', content: string) => void;
  onClearMessages: () => void;
}

const STARTER_PROMPTS = [
  'Analyze my most recent leaf scan and suggest treatment.',
  'What organic options help control early blight on tomatoes?',
  'How often should I space follow-up leaf comparisons?',
];

export function LeafliyAssistant({
  messages,
  latestScan,
  onAddMessage,
  onClearMessages,
}: LeafliyAssistantProps) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (open && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [open, messages, sending]);

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || sending) return;

    setError('');
    setInput('');
    onAddMessage('user', trimmed);
    setSending(true);

    try {
      const latestScanContext = latestScan
        ? `${formatClassLabel(latestScan.className)} (${Math.round(
            latestScan.confidence * 100
          )}% confidence)${latestScan.observations ? ` — ${latestScan.observations}` : ''}`
        : undefined;

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          history: messages.slice(-8).map((m) => ({ role: m.role, content: m.content })),
          latestScanContext,
        }),
      });

      const data = (await response.json()) as { reply?: string; error?: string };
      if (!response.ok || !data.reply) {
        throw new Error(data.error || 'Could not reach Leafliy right now.');
      }
      onAddMessage('assistant', data.reply);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to send message.';
      setError(msg);
    } finally {
      setSending(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  return (
    <div className="no-print fixed bottom-5 right-5 z-40">
      {open ? (
        <section
          aria-label="Leafliy Botanical Assistant"
          className="w-[calc(100vw-2.5rem)] sm:w-[380px] h-[500px] max-h-[calc(100vh-6rem)] bg-white border border-slate-200 rounded-lg shadow-xl flex flex-col overflow-hidden"
        >
          <div className="flex items-center justify-between px-4 py-3 bg-forest-900 text-white">
            <div>
              <h2 className="font-display text-sm font-semibold">Leafliy Assistant</h2>
              <p className="text-xs text-white/75">Crop care &amp; pathology guidance</p>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={onClearMessages}
                aria-label="Clear chat history"
                title="Clear chat history"
                className="p-1.5 text-white/80 hover:text-white hover:bg-white/10 rounded cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close Leafliy assistant"
                className="p-1.5 text-white/80 hover:text-white hover:bg-white/10 rounded cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50">
            {messages.length === 0 && (
              <div className="space-y-3">
                <div className="bg-white border border-slate-200 rounded-lg p-3.5 text-sm text-slate-700 leading-relaxed">
                  Ask about symptoms, organic or conventional treatments, pruning hygiene, or
                  follow-up recovery timing for your latest scan.
                </div>
                <div className="space-y-2">
                  {STARTER_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => void sendMessage(prompt)}
                      className="w-full text-left text-xs text-forest-900 bg-white border border-slate-200 hover:border-forest-700 rounded-md px-3 py-2 transition-colors cursor-pointer"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-lg px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-wrap ${
                    msg.role === 'user'
                      ? 'bg-forest-900 text-white'
                      : 'bg-white border border-slate-200 text-slate-800'
                  }`}
                >
                  {msg.content}
                </div>
              </div>
            ))}

            {sending && (
              <div className="flex justify-start">
                <div className="bg-white border border-slate-200 rounded-lg px-3.5 py-2.5 text-sm text-slate-600 inline-flex items-center gap-2">
                  <Loader2 className="w-4 h-4 animate-spin text-forest-700" aria-hidden="true" />
                  Thinking...
                </div>
              </div>
            )}

            {error && (
              <div className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-md px-3 py-2">
                {error}
              </div>
            )}
          </div>

          <form
            onSubmit={handleSubmit}
            className="p-3 bg-white border-t border-slate-200 flex items-center gap-2"
          >
            <label htmlFor="leafliy-input" className="sr-only">
              Ask Leafliy a question
            </label>
            <input
              id="leafliy-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about a scan or treatment..."
              disabled={sending}
              className="flex-1 px-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-forest-700 focus:border-forest-700"
            />
            <button
              type="submit"
              disabled={sending || !input.trim()}
              aria-label="Send message"
              className="p-2 bg-forest-900 text-white rounded-md hover:bg-forest-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </section>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-forest-900 text-white text-sm font-medium shadow-md hover:bg-forest-800 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-700"
        >
          <MessageSquare className="w-4 h-4" aria-hidden="true" />
          Ask Leafliy
        </button>
      )}
    </div>
  );
}
