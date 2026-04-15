"use client";

import { Post } from "@/lib/types";

const categoryColors: Record<string, string> = {
  人間関係: "bg-purple-500/20 text-purple-300 border-purple-500/40",
  仕事: "bg-blue-500/20 text-blue-300 border-blue-500/40",
  健康: "bg-green-500/20 text-green-300 border-green-500/40",
  お金: "bg-yellow-500/20 text-yellow-300 border-yellow-500/40",
  恋愛: "bg-pink-500/20 text-pink-300 border-pink-500/40",
  その他: "bg-zinc-500/20 text-zinc-300 border-zinc-500/40",
};

const severityColor = (s: number) => {
  if (s <= 1) return "text-green-400";
  if (s <= 2) return "text-lime-400";
  if (s <= 3) return "text-yellow-400";
  if (s <= 4) return "text-orange-400";
  return "text-red-400";
};

interface Props {
  post: Post;
  onClick: () => void;
  onDelete: () => void;
}

export default function PostCard({ post, onClick, onDelete }: Props) {
  const { analysis } = post;
  const badgeClass = categoryColors[analysis.category] ?? categoryColors["その他"];

  return (
    <div
      className="bg-zinc-900 border border-zinc-700 hover:border-zinc-500 rounded-2xl p-4 cursor-pointer transition-colors"
      onClick={onClick}
    >
      <div className="flex items-start justify-between gap-2 mb-2">
        <div className="flex items-center gap-2 flex-wrap">
          <span className={`text-xs px-2 py-0.5 rounded-full border ${badgeClass}`}>
            {analysis.category}
          </span>
          <span className={`text-xs font-bold ${severityColor(analysis.severity)}`}>
            深刻度 {analysis.severity}/5
          </span>
        </div>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onDelete();
          }}
          className="text-zinc-600 hover:text-red-400 text-xs transition-colors shrink-0"
          title="削除"
        >
          ✕
        </button>
      </div>

      <p className="text-zinc-300 text-sm line-clamp-3 mb-2">{post.text}</p>

      <p className="text-zinc-400 text-xs italic mb-3">{analysis.summary}</p>

      <div className="flex flex-wrap gap-1 mb-2">
        {analysis.keywords.map((kw) => (
          <span key={kw} className="text-xs bg-zinc-800 text-zinc-400 px-2 py-0.5 rounded-full">
            #{kw}
          </span>
        ))}
      </div>

      <p className="text-zinc-600 text-xs">
        {post.postedAt ? `投稿日: ${post.postedAt} · ` : ""}分析: {new Date(post.analyzedAt).toLocaleString("ja-JP")}
      </p>
    </div>
  );
}
