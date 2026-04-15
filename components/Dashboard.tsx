"use client";

import { Category, Post } from "@/lib/types";

const ALL_CATEGORIES: Category[] = ["人間関係", "仕事", "健康", "お金", "恋愛", "その他"];

const categoryColors: Record<string, string> = {
  人間関係: "bg-purple-500/20 text-purple-300",
  仕事: "bg-blue-500/20 text-blue-300",
  健康: "bg-green-500/20 text-green-300",
  お金: "bg-yellow-500/20 text-yellow-300",
  恋愛: "bg-pink-500/20 text-pink-300",
  その他: "bg-zinc-500/20 text-zinc-300",
};

interface Props {
  posts: Post[];
  filter: Category | "all";
  sort: "date" | "severity";
  onFilterChange: (f: Category | "all") => void;
  onSortChange: (s: "date" | "severity") => void;
}

export default function Dashboard({ posts, filter, sort, onFilterChange, onSortChange }: Props) {
  const countByCategory = ALL_CATEGORIES.map((cat) => ({
    cat,
    count: posts.filter((p) => p.analysis.category === cat).length,
  }));

  const avgSeverity =
    posts.length > 0
      ? (posts.reduce((sum, p) => sum + p.analysis.severity, 0) / posts.length).toFixed(1)
      : "—";

  return (
    <div className="bg-zinc-900 border border-zinc-700 rounded-2xl p-5 mb-6">
      <h2 className="text-lg font-bold mb-4 text-white">ダッシュボード</h2>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
        <div className="bg-zinc-800 rounded-xl p-3 text-center">
          <p className="text-2xl font-bold text-white">{posts.length}</p>
          <p className="text-xs text-zinc-400">総分析件数</p>
        </div>
        <div className="bg-zinc-800 rounded-xl p-3 text-center">
          <p className="text-2xl font-bold text-orange-400">{avgSeverity}</p>
          <p className="text-xs text-zinc-400">平均深刻度</p>
        </div>
        {countByCategory
          .filter((c) => c.count > 0)
          .slice(0, 2)
          .map(({ cat, count }) => (
            <div key={cat} className="bg-zinc-800 rounded-xl p-3 text-center">
              <p className={`text-2xl font-bold`}>{count}</p>
              <p className="text-xs text-zinc-400">{cat}</p>
            </div>
          ))}
      </div>

      {/* Category breakdown */}
      <div className="flex flex-wrap gap-2 mb-5">
        {countByCategory.map(({ cat, count }) => (
          <div key={cat} className={`text-xs px-2 py-1 rounded-full ${categoryColors[cat]}`}>
            {cat}: {count}件
          </div>
        ))}
      </div>

      {/* Filter & Sort */}
      <div className="flex flex-wrap gap-3 items-center">
        <div className="flex flex-wrap gap-1">
          <button
            onClick={() => onFilterChange("all")}
            className={`text-xs px-3 py-1 rounded-full border transition-colors ${
              filter === "all"
                ? "bg-sky-500 border-sky-500 text-white"
                : "border-zinc-600 text-zinc-400 hover:border-zinc-400"
            }`}
          >
            すべて
          </button>
          {ALL_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => onFilterChange(cat)}
              className={`text-xs px-3 py-1 rounded-full border transition-colors ${
                filter === cat
                  ? "bg-sky-500 border-sky-500 text-white"
                  : "border-zinc-600 text-zinc-400 hover:border-zinc-400"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="ml-auto flex gap-2">
          <button
            onClick={() => onSortChange("date")}
            className={`text-xs px-3 py-1 rounded-full border transition-colors ${
              sort === "date"
                ? "bg-zinc-700 border-zinc-500 text-white"
                : "border-zinc-700 text-zinc-500 hover:border-zinc-500"
            }`}
          >
            日時順
          </button>
          <button
            onClick={() => onSortChange("severity")}
            className={`text-xs px-3 py-1 rounded-full border transition-colors ${
              sort === "severity"
                ? "bg-zinc-700 border-zinc-500 text-white"
                : "border-zinc-700 text-zinc-500 hover:border-zinc-500"
            }`}
          >
            深刻度順
          </button>
        </div>
      </div>
    </div>
  );
}
