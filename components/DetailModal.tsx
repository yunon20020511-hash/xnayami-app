"use client";

import { useState } from "react";
import { Post } from "@/lib/types";

const categoryColors: Record<string, string> = {
  人間関係: "bg-purple-500/20 text-purple-300 border-purple-500/40",
  仕事: "bg-blue-500/20 text-blue-300 border-blue-500/40",
  健康: "bg-green-500/20 text-green-300 border-green-500/40",
  お金: "bg-yellow-500/20 text-yellow-300 border-yellow-500/40",
  恋愛: "bg-pink-500/20 text-pink-300 border-pink-500/40",
  その他: "bg-zinc-500/20 text-zinc-300 border-zinc-500/40",
};

const severityLabel = (s: number) => {
  if (s <= 1) return { label: "低", color: "text-green-400" };
  if (s <= 2) return { label: "やや低", color: "text-lime-400" };
  if (s <= 3) return { label: "中", color: "text-yellow-400" };
  if (s <= 4) return { label: "高", color: "text-orange-400" };
  return { label: "最高", color: "text-red-400" };
};

interface Props {
  post: Post;
  onClose: () => void;
}

export default function DetailModal({ post, onClose }: Props) {
  const [copied, setCopied] = useState(false);
  const { analysis } = post;
  const badgeClass = categoryColors[analysis.category] ?? categoryColors["その他"];
  const sev = severityLabel(analysis.severity);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(analysis.reply_draft);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-zinc-900 border border-zinc-700 rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-zinc-700">
          <h2 className="text-lg font-bold text-white">分析結果</h2>
          <button
            onClick={onClose}
            className="text-zinc-400 hover:text-white text-xl leading-none"
          >
            ✕
          </button>
        </div>

        <div className="p-5 space-y-5">
          {/* Original post */}
          <div>
            <p className="text-zinc-300 text-sm bg-zinc-800 rounded-xl p-3">{post.text}</p>
            {post.postedAt && (
              <p className="text-zinc-500 text-xs mt-1">投稿日: {post.postedAt}</p>
            )}
          </div>

          {/* Category & Severity */}
          <div className="flex gap-3 flex-wrap">
            <span className={`text-sm px-3 py-1 rounded-full border ${badgeClass}`}>
              {analysis.category}
            </span>
            <span className={`text-sm font-bold ${sev.color}`}>
              深刻度 {analysis.severity}/5（{sev.label}）
            </span>
          </div>

          {/* Summary */}
          <div>
            <h3 className="text-xs text-zinc-500 uppercase tracking-wide mb-1">要約</h3>
            <p className="text-white text-sm">{analysis.summary}</p>
          </div>

          {/* Keywords */}
          <div>
            <h3 className="text-xs text-zinc-500 uppercase tracking-wide mb-2">キーワード</h3>
            <div className="flex flex-wrap gap-2">
              {analysis.keywords.map((kw) => (
                <span key={kw} className="text-xs bg-zinc-800 text-zinc-300 px-2 py-0.5 rounded-full">
                  #{kw}
                </span>
              ))}
            </div>
          </div>

          {/* Solutions */}
          <div>
            <h3 className="text-xs text-zinc-500 uppercase tracking-wide mb-2">解決策の提案</h3>
            <ol className="space-y-2">
              {analysis.solutions.map((sol, i) => (
                <li key={i} className="flex gap-2 text-sm text-zinc-200">
                  <span className="bg-sky-500/20 text-sky-400 rounded-full w-5 h-5 flex items-center justify-center text-xs shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  <span>{sol}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Reply Draft */}
          <div>
            <h3 className="text-xs text-zinc-500 uppercase tracking-wide mb-2">返信文案</h3>
            <div className="bg-zinc-800 rounded-xl p-3 relative">
              <p className="text-zinc-200 text-sm pr-16">{analysis.reply_draft}</p>
              <p className="text-zinc-500 text-xs mt-1">{analysis.reply_draft.length}字</p>
              <button
                onClick={handleCopy}
                className={`absolute top-3 right-3 text-xs px-3 py-1 rounded-full transition-colors ${
                  copied
                    ? "bg-green-500/20 text-green-400"
                    : "bg-sky-500/20 text-sky-400 hover:bg-sky-500/30"
                }`}
              >
                {copied ? "コピー済" : "コピー"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
