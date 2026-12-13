"use client";

import { useState, type FormEvent } from "react";

type Message = { role: "user" | "assistant"; text: string };

const SUGGESTIONS = [
  "Summarize this video in 5 bullet points",
  "What are the main arguments?",
  "At what timestamp does the demo start?",
];

export function ChatBox({ videoUrl }: { videoUrl: string }) {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      text: "I've queued this video for analysis. Once processing finishes you'll be able to ask me anything about it — timestamps, summaries, key moments.",
    },
  ]);
  const [input, setInput] = useState("");

  function send(text: string) {
    const trimmed = text.trim();
    if (!trimmed) return;
    setMessages((prev) => [
      ...prev,
      { role: "user", text: trimmed },
      {
        role: "assistant",
        text: "Q-Tube's analysis engine isn't connected yet — this is the chat shell. Your question has been noted and will be answered once video processing is wired up.",
      },
    ]);
    setInput("");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    send(input);
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="flex-1 space-y-4 overflow-y-auto px-1 py-4">
        {messages.map((message, index) => (
          <div
            key={index}
            className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-6 ${
                message.role === "user"
                  ? "bg-[#2f7cf6] text-white"
                  : "bg-slate-100 text-slate-700"
              }`}
            >
              {message.text}
            </div>
          </div>
        ))}
      </div>

      {messages.length === 1 && (
        <div className="flex flex-wrap gap-2 pb-3">
          {SUGGESTIONS.map((suggestion) => (
            <button
              key={suggestion}
              type="button"
              onClick={() => send(suggestion)}
              className="rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:border-[#2f7cf6] hover:text-[#2f7cf6]"
            >
              {suggestion}
            </button>
          ))}
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex items-center gap-2">
        <input
          type="text"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="Ask anything about this video…"
          aria-label="Ask a question about the video"
          className="min-w-0 flex-1 rounded-full border border-slate-200 bg-white px-5 py-3 text-sm text-[#0b1220] outline-none placeholder:text-slate-400 focus:border-[#2f7cf6] focus:ring-2 focus:ring-[#2f7cf6]/20"
        />
        <button
          type="submit"
          aria-label="Send question"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#2f7cf6] text-white transition-colors hover:bg-[#1f68e8]"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12 19V5" />
            <path d="m5 12 7-7 7 7" />
          </svg>
        </button>
      </form>
      <p className="sr-only">Analyzing: {videoUrl}</p>
    </div>
  );
}
