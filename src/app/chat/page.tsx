import Link from "next/link";
import { Suspense } from "react";
import { ChatBox } from "@/components/chat-box";

async function ChatContent({
  searchParams,
}: {
  searchParams: Promise<{ url?: string }>;
}) {
  const { url } = await searchParams;
  const videoUrl = typeof url === "string" ? url : "";

  return (
    <>
      {videoUrl && (
        <div className="mb-4 flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-red-50 text-red-600">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M8 5.5v13l11-6.5-11-6.5z" />
            </svg>
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-[#0b1220]">
              {videoUrl}
            </p>
            <p className="text-xs text-slate-400">
              Status: queued for analysis
            </p>
          </div>
        </div>
      )}

      <ChatBox videoUrl={videoUrl} />
    </>
  );
}

export default function ChatPage({
  searchParams,
}: {
  searchParams: Promise<{ url?: string }>;
}) {
  return (
    <div className="flex min-h-svh flex-col bg-[#f4f7fb]">
      <header className="border-b border-slate-200/70 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-5 py-4">
          <Link href="/" className="flex items-center gap-2.5">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <rect width="24" height="24" rx="7" fill="#2f7cf6" />
              <path d="M10 8.5v7l6-3.5-6-3.5z" fill="#ffffff" />
            </svg>
            <span className="text-base font-semibold tracking-tight text-[#0b1220]">
              Q-Tube
            </span>
          </Link>
          <Link
            href="/"
            className="rounded-full px-4 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-[#0b1220]"
          >
            ← New video
          </Link>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col px-5 py-6">
        <Suspense
          fallback={
            <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-500">
              Loading video session…
            </div>
          }
        >
          <ChatContent searchParams={searchParams} />
        </Suspense>
      </main>
    </div>
  );
}
