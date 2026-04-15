
# X悩み分析ツール

X（旧Twitter）の悩み投稿をGroq AIで高速に分析・分類・解決策を提示するWebアプリ。

## 機能

- X投稿テキストの貼り付けによる手動入力
- Groq AI（llama-3.3-70b-versatile）による高速分析
  - カテゴリ分類（人間関係/仕事/健康/お金/恋愛/その他）
  - 深刻度スコア（1〜5）
  - 悩みの要約・キーワード抽出
  - 解決策3つの提案
  - 返信文案の自動生成（140字以内）
- カテゴリ別フィルタリング・深刻度ソート
- 統計ダッシュボード
- ローカルストレージによるデータ永続化

## セットアップ

### 1. 依存パッケージのインストール

```bash
npm install
```

### 2. Groq APIキーの取得（無料）

1. [console.groq.com](https://console.groq.com) にアクセス
2. アカウント登録（無料）
3. 「API Keys」からAPIキーを発行

### 3. 環境変数の設定

`.env.local` ファイルを作成し、APIキーを設定：

```bash
cp .env.local.example .env.local
```

`.env.local` を編集：

```
GROQ_API_KEY=your_groq_api_key_here
```

### 4. 開発サーバーの起動

```bash
npm run dev
```

ブラウザで [http://localhost:3000](http://localhost:3000) を開く。

## 技術スタック

- **Next.js 14** (App Router) + TypeScript
- **Tailwind CSS** - スタイリング
- **Groq SDK** - AI推論（超高速）
- **localStorage** - データ永続化

## ディレクトリ構成

```
app/
  page.tsx              # メイン画面
  layout.tsx            # レイアウト
  globals.css           # グローバルスタイル
  api/analyze/
    route.ts            # Groq API呼び出し
components/
  PostInput.tsx         # 投稿入力フォーム
  PostCard.tsx          # 投稿カード
  Dashboard.tsx         # ダッシュボード
  DetailModal.tsx       # 詳細モーダル
lib/
  types.ts              # 型定義
  storage.ts            # ローカルストレージ操作
```

