# CLAUDE.md

このファイルは、このリポジトリで作業する Claude Code (claude.ai/code) へのガイダンスを提供します。

## プロジェクト構成

タスク管理アプリで、2つの独立したパッケージに分かれています。

- `backend/` — Express 5 + TypeScript REST API（ポート 4000）
- `frontend/` — Next.js 16 + TypeScript + shadcn/ui（ポート 3000 または空きポート）

各パッケージは独自の `node_modules` を持ち、それぞれ別々に起動する必要があります。ルートレベルの package.json やモノレポツールはありません。

## 開発コマンド

**バックエンド起動（`backend/` ディレクトリで実行）:**
```bash
npm run dev        # ts-node-dev によるホットリロード
```

**フロントエンド起動（`frontend/` ディレクトリで実行）:**
```bash
npm run dev        # Next.js 開発サーバー
```

**型チェック:**
```bash
# backend/
npx tsc --noEmit

# frontend/
npx tsc --noEmit
```

**バックエンドのプロダクションビルド:**
```bash
npm run build      # dist/ に出力
npm start
```

**フロントエンドの lint:**
```bash
npm run lint
```

両パッケージともテストはありません。

## アーキテクチャ

### データフロー

```
frontend/app/page.tsx      （状態オーナー）
  → frontend/lib/api.ts   （fetch ラッパー。ベース URL は NEXT_PUBLIC_API_URL）
    → backend :4000/api/tasks  （Express ルーター）
      → backend/src/taskStore.ts  （インメモリ Map — 再起動でデータ消失）
```

`page.tsx` がすべてのタスク状態を管理し、子コンポーネントへ props とコールバックで渡します。`lib/api.ts` が `fetch` を呼び出す唯一の場所です。

バックエンドは `src/routes/tasks.ts` の単一ルーターを `/api/tasks` にマウントし、データは `taskStore.ts` のインメモリ `Map` に保持します（データベースなし）。

`Task`・`CreateTaskDto`・`UpdateTaskDto` は `backend/src/types.ts` と `frontend/types/task.ts` の**両方**に定義されており、手動で同期が必要です。

## ルール

詳細な規約は `.claude/rules/` を参照してください。

| ファイル | 内容 |
|----------|------|
| `typescript.md` | 型定義方針・Express 5 パラメータ型・共有型の同期手順 |
| `backend-api.md` | REST設計・レスポンス規約・バリデーション・taskStore の制約 |
| `frontend-components.md` | 状態管理・api.ts 経由ルール・shadcn 編集禁止・Next.js 16 注意点 |
| `git.md` | コミットプレフィックス・ブランチ命名・コミット単位 |
