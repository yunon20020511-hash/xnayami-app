"use client";

import { useEffect, useState } from "react";
import PostInput from "@/components/PostInput";
import PostCard from "@/components/PostCard";
import Dashboard from "@/components/Dashboard";
import DetailModal from "@/components/DetailModal";
import { AnalysisResult, Category, Post } from "@/lib/types";
import { deletePost, getPosts, savePost } from "@/lib/storage";

export default function Home() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [filter, setFilter] = useState<Category | "all">("all");
  const [sort, setSort] = useState<"date" | "severity">("date");
  const [selected, setSelected] = useState<Post | null>(null);

  useEffect(() => {
    setPosts(getPosts());
  }, []);

  const handleAnalyzed = (
    text: string,
    postedAt: string,
    result: AnalysisResult
  ) => {
    const post: Post = {
      id: crypto.randomUUID(),
      text,
      postedAt: postedAt || undefined,
      analyzedAt: new Date().toISOString(),
      analysis: result,
    };
    savePost(post);
    setPosts(getPosts());
  };

  const handleDelete = (id: string) => {
    deletePost(id);
    setPosts(getPosts());
    if (selected?.id === id) setSelected(null);
  };

  const filtered = posts.filter(
    (p) => filter === "all" || p.analysis.category === filter
  );

  const sorted = [...filtered].sort((a, b) => {
    if (sort === "severity") return b.analysis.severity - a.analysis.severity;
    return new Date(b.analyzedAt).getTime() - new Date(a.analyzedAt).getTime();
  });

  return (
    <div className="min-h-screen bg-black">
      <header className="border-b border-zinc-800 sticky top-0 z-10 bg-black/80 backdrop-blur-sm">
        <div className="max-w-2xl mx-auto px-4 py-3 flex items-center gap-3">
          <span className="text-xl">𝕏</span>
          <h1 className="text-base font-bold text-white">悩み分析ツール</h1>
          <span className="text-xs text-zinc-500 ml-auto">Powered by Groq AI</span>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-6">
        <PostInput onAnalyzed={handleAnalyzed} />

        {posts.length > 0 && (
          <Dashboard
            posts={posts}
            filter={filter}
            sort={sort}
            onFilterChange={setFilter}
            onSortChange={setSort}
          />
        )}

        {sorted.length === 0 ? (
          <div className="text-center py-16 text-zinc-600">
            <p className="text-4xl mb-3">🔍</p>
            <p className="text-sm">
              {posts.length === 0
                ? "X投稿を貼り付けて分析してみましょう"
                : "該当する投稿がありません"}
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {sorted.map((post) => (
              <PostCard
                key={post.id}
                post={post}
                onClick={() => setSelected(post)}
                onDelete={() => handleDelete(post.id)}
              />
            ))}
          </div>
        )}
      </main>

      {selected && (
        <DetailModal post={selected} onClose={() => setSelected(null)} />
      )}
    </div>
  );
}
