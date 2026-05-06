---
description: フロントエンドのコンポーネント・状態管理規約
---

# フロントエンド規約

## 状態管理

- タスクの状態（`tasks`・`editingTask`・`error`）はすべて `app/page.tsx` で管理する。
- 子コンポーネントはデータを props で受け取り、操作はコールバック経由で親に委譲する（prop drilling）。
- グローバル状態ライブラリ（Zustand、Redux など）は導入しない。

## API 呼び出し

- `fetch` を直接呼び出さず、必ず `lib/api.ts` の `api.*` 関数を使う。
- バックエンドの URL は `NEXT_PUBLIC_API_URL` 環境変数で切り替える（デフォルト: `http://localhost:4000`）。

## shadcn/ui コンポーネント

- `components/ui/` 以下のファイルは shadcn が生成したもの。直接編集しない。
- 新しいプリミティブが必要な場合: `npx shadcn add <コンポーネント名>`
- カスタムコンポーネントは `components/`（`ui/` 以外）に配置する。

## Next.js 16 の注意点

このプロジェクトは **Next.js 16** を使用しており、以前のバージョンから破壊的変更がある。
ルーティング・レイアウト・データフェッチのパターンを変更する前に
`frontend/node_modules/next/dist/docs/` で現在の仕様を確認すること。

## クライアントコンポーネント

`useState` / `useEffect` などのフックを使うファイルには先頭に `"use client"` を付ける。

```tsx
"use client";

import { useState } from "react";
```
