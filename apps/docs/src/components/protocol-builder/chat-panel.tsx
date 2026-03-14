"use client";

import { useState, useRef, useEffect } from "react";
import { cn } from "@/lib/utils";

type Message = {
  id: string;
  role: "user" | "assistant";
  content: string;
  subagent?: string;
  table?: { headers: string[]; rows: string[][] };
};

const INITIAL_MESSAGES: Message[] = [
  {
    id: "1",
    role: "assistant",
    content: `Hello! I'm ready to help you build a webreel protocol connector. You can:

• **Upload files** (MIB files, Postman collections, API docs) to start a new build

• **Tell me about a device** you'd like to create a connector for

• **Ask me to continue** or modify an existing project

What would you like to work on today?`,
  },
];

const SUGGESTIONS = [
  "Build a form-filling demo",
  "Create a drag-and-drop example",
  "Add keyboard shortcut overlays",
  "Check my linear issues",
];

function renderMarkdown(text: string) {
  const lines = text.split("\n");
  return lines.map((line, i) => {
    if (line.startsWith("• ")) {
      const rest = line.slice(2);
      const parts = rest.split(/\*\*(.*?)\*\*/g);
      return (
        <div key={i} className="flex gap-2 leading-relaxed">
          <span className="text-[var(--accent)] mt-px shrink-0">•</span>
          <span>
            {parts.map((p, j) =>
              j % 2 === 1 ? (
                <span key={j} className="font-medium text-[var(--fg-primary)]">
                  {p}
                </span>
              ) : (
                p
              ),
            )}
          </span>
        </div>
      );
    }
    const parts = line.split(/\*\*(.*?)\*\*/g);
    const hasContent = line.trim().length > 0;
    return (
      <span key={i}>
        {parts.map((p, j) =>
          j % 2 === 1 ? (
            <span key={j} className="font-medium text-[var(--fg-primary)]">
              {p}
            </span>
          ) : (
            p
          ),
        )}
        {hasContent && i < lines.length - 1 && <br />}
        {!hasContent && i < lines.length - 1 && <br />}
      </span>
    );
  });
}

export function ChatPanel() {
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = (text?: string) => {
    const content = text ?? input.trim();
    if (!content) return;
    setInput("");

    const userMsg: Message = { id: Date.now().toString(), role: "user", content };
    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      const assistantMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        subagent: content.toLowerCase().includes("linear") ? "mcp-worker: List all Line…" : undefined,
        content: content.toLowerCase().includes("linear")
          ? `Let me check your Linear issues now. Here's a summary of your **9 Linear issues**:`
          : `I'll start working on **"${content}"**. Let me analyze the requirements and generate a protocol configuration for you.\n\n• Parsing your request\n• Setting up browser context\n• Generating webreel config`,
        table: content.toLowerCase().includes("linear")
          ? {
              headers: ["#", "ID", "Title", "Status"],
              rows: [
                ["1", "TES-15", "Issue 2", "Backlog"],
                ["2", "TES-14", "Issue 1", "In Progress"],
                ["3", "TES-13", "Fix nav bug", "Done"],
              ],
            }
          : undefined,
      };
      setMessages((prev) => [...prev, assistantMsg]);
    }, 1400);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-full">
      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-5 py-5 space-y-5 scrollbar-thin">
        {messages.map((msg) => (
          <div key={msg.id}>
            {msg.role === "user" ? (
              <div className="flex justify-end">
                <div className="bg-[var(--bubble-user)] border border-[var(--border)] text-[var(--fg-primary)] text-sm px-4 py-2.5 rounded-xl max-w-xs leading-relaxed">
                  {msg.content}
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                {msg.subagent && (
                  <div className="flex items-center gap-2 text-xs text-[var(--fg-muted)]">
                    <span className="inline-block w-2 h-2 rounded-sm bg-[var(--accent)]" />
                    <span className="font-medium text-[var(--fg-secondary)]">Subagent</span>
                    <span className="font-mono text-[var(--fg-muted)]">{msg.subagent}</span>
                  </div>
                )}
                <div className="text-sm text-[var(--fg-secondary)] leading-relaxed space-y-1">
                  {renderMarkdown(msg.content)}
                </div>
                {msg.table && (
                  <div className="rounded-lg border border-[var(--border)] overflow-hidden text-xs">
                    <div className="flex justify-end gap-2 px-3 py-2 border-b border-[var(--border)] bg-[var(--surface-elevated)]">
                      <button className="text-[var(--fg-muted)] hover:text-[var(--fg-primary)] transition-colors" aria-label="Copy table">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                          <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                        </svg>
                      </button>
                      <button className="text-[var(--fg-muted)] hover:text-[var(--fg-primary)] transition-colors" aria-label="Download table">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                          <polyline points="7 10 12 15 17 10" />
                          <line x1="12" y1="15" x2="12" y2="3" />
                        </svg>
                      </button>
                    </div>
                    <table className="w-full">
                      <thead>
                        <tr className="bg-[var(--surface-elevated)]">
                          {msg.table.headers.map((h) => (
                            <th key={h} className="px-3 py-2 text-left text-[var(--fg-muted)] font-medium uppercase tracking-wider text-[10px]">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {msg.table.rows.map((row, ri) => (
                          <tr key={ri} className="border-t border-[var(--border)]">
                            {row.map((cell, ci) => (
                              <td key={ci} className="px-3 py-2.5 text-[var(--fg-secondary)]">
                                {ci === 3 ? (
                                  <span className="inline-flex items-center gap-1.5">
                                    <span className="text-base leading-none">
                                      {cell === "Backlog" ? "📋" : cell === "In Progress" ? "🔄" : "✅"}
                                    </span>
                                    {cell}
                                  </span>
                                ) : (
                                  cell
                                )}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
        {isTyping && (
          <div className="flex items-center gap-1.5 text-[var(--fg-muted)]">
            <span className="w-1.5 h-1.5 rounded-full bg-current animate-bounce [animation-delay:0ms]" />
            <span className="w-1.5 h-1.5 rounded-full bg-current animate-bounce [animation-delay:150ms]" />
            <span className="w-1.5 h-1.5 rounded-full bg-current animate-bounce [animation-delay:300ms]" />
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Suggestions */}
      {messages.length <= 2 && (
        <div className="px-5 pb-3 flex flex-wrap gap-2">
          {SUGGESTIONS.map((s) => (
            <button
              key={s}
              onClick={() => handleSend(s)}
              className="text-xs px-3 py-1.5 rounded-lg border border-[var(--border)] text-[var(--fg-secondary)] hover:border-[var(--accent)] hover:text-[var(--fg-primary)] transition-all bg-[var(--surface-elevated)]"
            >
              {s}
            </button>
          ))}
        </div>
      )}

      {/* Input */}
      <div className="px-4 pb-4">
        <div className="flex items-end gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)] px-4 py-3 focus-within:border-[var(--border-focus)] transition-colors">
          <textarea
            ref={textareaRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Describe your demo or upload files..."
            rows={1}
            className="flex-1 resize-none bg-transparent text-sm text-[var(--fg-primary)] placeholder:text-[var(--fg-muted)] outline-none leading-relaxed max-h-32 overflow-y-auto"
          />
          <button
            onClick={() => handleSend()}
            disabled={!input.trim()}
            className={cn(
              "shrink-0 w-7 h-7 rounded-lg flex items-center justify-center transition-all",
              input.trim()
                ? "bg-[var(--fg-primary)] text-[var(--bg-primary)] hover:opacity-80"
                : "bg-[var(--surface-muted)] text-[var(--fg-muted)]",
            )}
            aria-label="Send message"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="22" y1="2" x2="11" y2="13" />
              <polygon points="22 2 15 22 11 13 2 9 22 2" />
            </svg>
          </button>
        </div>
        <p className="text-[10px] text-[var(--fg-muted)] text-center mt-2">
          Press <kbd className="font-mono bg-[var(--surface-muted)] px-1 py-0.5 rounded text-[9px]">Enter</kbd> to send &middot; <kbd className="font-mono bg-[var(--surface-muted)] px-1 py-0.5 rounded text-[9px]">Shift+Enter</kbd> for new line
        </p>
      </div>
    </div>
  );
}
