import type { Metadata } from "next";
import { GeistPixelSquare } from "geist/font/pixel";
import Link from "next/link";
import { ChatPanel } from "@/components/protocol-builder/chat-panel";
import { PreviewPanel } from "@/components/protocol-builder/preview-panel";
import { PlaybackBar } from "@/components/protocol-builder/playback-bar";

export const metadata: Metadata = {
  title: "Protocol Builder | webreel",
  description: "AI-powered DataMiner protocol connector builder by webreel.",
};

function BuilderHeader() {
  return (
    <header className="h-12 flex items-center justify-between px-5 border-b border-[var(--border)] shrink-0 bg-[var(--bg-primary)]">
      <div className="flex items-center gap-2.5">
        {/* webreel wordmark */}
        <Link href="/" className="flex items-center gap-2 group" aria-label="Back to webreel docs">
          <svg
            height="16"
            strokeLinejoin="round"
            viewBox="0 0 16 16"
            width="16"
            className="text-[var(--fg-primary)]"
            aria-hidden="true"
          >
            <path fillRule="evenodd" clipRule="evenodd" d="M8 1L16 15H0L8 1Z" fill="currentColor" />
          </svg>
          <span className="text-[var(--border)] text-sm" aria-hidden="true">/</span>
          <span className={`${GeistPixelSquare.className} text-sm text-[var(--fg-secondary)] group-hover:text-[var(--fg-primary)] transition-colors`}>
            webreel
          </span>
        </Link>
        <span className="text-[var(--border)]" aria-hidden="true">/</span>
        <span className="text-sm font-medium text-[var(--fg-primary)]">Protocol Builder</span>
      </div>

      <nav className="flex items-center gap-3" aria-label="Builder actions">
        <a
          href="https://github.com/vercel-labs/webreel"
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs text-[var(--fg-muted)] hover:text-[var(--fg-primary)] transition-colors flex items-center gap-1.5"
        >
          <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="currentColor" aria-hidden="true">
            <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
          </svg>
          GitHub
        </a>
        <a
          href="https://www.npmjs.com/package/webreel"
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs text-[var(--fg-muted)] hover:text-[var(--fg-primary)] transition-colors"
        >
          npm
        </a>
        <div className="w-px h-4 bg-[var(--border)]" aria-hidden="true" />
        <a
          href="/"
          className="text-xs px-3 py-1.5 rounded-md bg-[var(--fg-primary)] text-[var(--bg-primary)] font-medium hover:opacity-80 transition-opacity"
        >
          Docs
        </a>
      </nav>
    </header>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="h-9 flex items-center px-5 border-b border-[var(--border)] shrink-0">
      <span className="text-[10px] font-medium tracking-widest uppercase text-[var(--fg-muted)]">
        {children}
      </span>
    </div>
  );
}

export default function ProtocolBuilderPage() {
  return (
    <div className="h-screen flex flex-col bg-[var(--bg-primary)] text-[var(--fg-primary)] overflow-hidden">
      <BuilderHeader />

      <div className="flex flex-1 min-h-0">
        {/* Left: Chat */}
        <div className="w-[360px] shrink-0 flex flex-col border-r border-[var(--border)] min-h-0">
          <SectionLabel>Chat</SectionLabel>
          <div className="flex-1 min-h-0 overflow-hidden">
            <ChatPanel />
          </div>
        </div>

        {/* Right: Preview */}
        <div className="flex-1 flex flex-col min-h-0">
          <div className="flex-1 min-h-0 overflow-hidden">
            <PreviewPanel />
          </div>
          <PlaybackBar />
        </div>
      </div>
    </div>
  );
}
