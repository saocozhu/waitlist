"use client";

import { useMemo, useState } from "react";

type Status = "idle" | "loading" | "success" | "error";

export function WaitlistForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState<string | null>(null);

  const disabled = useMemo(
    () => status === "loading" || email.trim().length === 0,
    [status, email]
  );

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("loading");
    setMessage(null);

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(data?.message || "提交失败");
      }

      setStatus("success");
      setMessage(data?.message || "加入成功");
      setEmail("");
    } catch (error) {
      setStatus("error");
      setMessage(
        error instanceof Error ? error.message : "服务器暂时不可用，请稍后再试。"
      );
    }
  };

  return (
    <div className="w-full max-w-xl rounded-2xl border border-zinc-200/60 bg-white/70 p-6 shadow-[0_15px_60px_-30px_rgba(0,0,0,0.35)] backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-900/70">
      <form className="flex flex-col gap-3 sm:flex-row sm:items-center" onSubmit={handleSubmit}>
        <label className="sr-only" htmlFor="email">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="输入你的邮箱"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className="h-12 flex-1 rounded-xl border border-zinc-200 bg-white px-4 text-base text-zinc-900 shadow-sm outline-none transition focus:border-zinc-500 focus:ring-2 focus:ring-zinc-200 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:focus:border-zinc-300"
        />
        <button
          type="submit"
          disabled={disabled}
          className="h-12 min-w-[140px] rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 px-5 text-sm font-semibold uppercase tracking-wide text-white shadow-lg transition hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "loading" ? "加入中..." : "Join Waitlist"}
        </button>
      </form>
      {message && (
        <p
          className={`mt-3 text-sm ${status === "success" ? "text-emerald-600" : "text-red-600"}`}
          role={status === "success" ? "status" : "alert"}
        >
          {message}
        </p>
      )}
      <p className="mt-4 text-xs text-zinc-500 dark:text-zinc-400">
        加入后我们会在产品上线第一时间通知你。
      </p>
    </div>
  );
}

