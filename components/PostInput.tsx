"use client";

import { useState } from "react";
import { AnalysisResult } from "@/lib/types";

interface Props {
  onAnalyzed: (
    text: string,
    postedAt: string,
    result: AnalysisResult
  ) => void;
}

export default function PostInput({ onAnalyzed }: Props) {
  const [text, setText] = useState("");
  const [postedAt, setPostedAt] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleAnalyze = async () => {
    if (!text.trim()) {
      setError("投稿テキストを入力してください");
      return;
    }
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ postText: text }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "分析に失敗しました");
      }

      const result: AnalysisResult = await res.json();
      onAnalyzed(text, postedAt, result);
      setText("");
      setPostedAt("");
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "エラーが発生しました");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-zinc-900 border border-zinc-700 rounded-2xl p-5 mb-6">
      <h2 className="text-lg font-bold mb-4 text-white">投稿を分析する</h2>

      <div className="mb-3">
        <label className="text-xs text-zinc-500 mb-1 block">投稿日（任意）</label>
        <input
          type="date"
          value={postedAt}
          onChange={(e) => setPostedAt(e.target.value)}
          className="bg-zinc-800 border border-zinc-600 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-sky-500 [color-scheme:dark]"
        />
      </div>

      <textarea
        placeholder="X（旧Twitter）の投稿テキストをここに貼り付けてください..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={4}
        className="w-full bg-zinc-800 border border-zinc-600 rounded-lg px-3 py-2 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-sky-500 resize-none mb-3"
      />

      {error && <p className="text-red-400 text-sm mb-3">{error}</p>}

      <div className="flex justify-end">
        <button
          onClick={handleAnalyze}
          disabled={loading}
          className="bg-sky-500 hover:bg-sky-400 disabled:bg-zinc-600 disabled:cursor-not-allowed text-white font-bold px-6 py-2 rounded-full text-sm transition-colors"
        >
          {loading ? (
            <span className="flex items-center gap-2">
              <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              分析中...
            </span>
          ) : (
            "分析する"
          )}
        </button>
      </div>
    </div>
  );
}
