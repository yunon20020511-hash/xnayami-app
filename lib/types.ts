export type Category = "人間関係" | "仕事" | "健康" | "お金" | "恋愛" | "その他";

export interface AnalysisResult {
  category: Category;
  severity: number;
  summary: string;
  keywords: string[];
  solutions: string[];
  reply_draft: string;
}

export interface Post {
  id: string;
  text: string;
  postedAt?: string;
  analyzedAt: string;
  analysis: AnalysisResult;
}
