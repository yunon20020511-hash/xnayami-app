import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "X悩み分析ツール",
  description: "X（旧Twitter）の悩み投稿をGroq AIで高速分析",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja" className="dark">
      <body className="bg-black text-white min-h-screen">{children}</body>
    </html>
  );
}
