---
description: バックエンド API の設計規約
---

# バックエンド API 規約

## REST エンドポイント設計

| 操作 | メソッド | パス |
|------|----------|------|
| 一覧取得 | GET | `/api/tasks` |
| 個別取得 | GET | `/api/tasks/:id` |
| 作成 | POST | `/api/tasks` |
| 部分更新 | PATCH | `/api/tasks/:id` |
| 削除 | DELETE | `/api/tasks/:id` |

- 部分更新は `PATCH` を使う（`PUT` は全フィールド置換のため使用しない）。
- 削除成功時は `204 No Content`（ボディなし）を返す。
- 存在しない ID へのアクセスは `404` + `{ error: "..." }` を返す。
- バリデーションエラーは `400` + `{ error: "..." }` を返す。

## バリデーション

ルートハンドラー内でバリデーションを行い、不正な入力は早期リターンする。

```ts
if (!dto.title || dto.title.trim() === "") {
  res.status(400).json({ error: "title is required" });
  return;
}
```

## taskStore の制約

- データはプロセスのライフタイムに紐づくインメモリ `Map` に保持される。
- データベースは存在しない。永続化が必要になった場合はストア層のみを差し替える。
- `taskStore.ts` の関数はすべて同期関数。非同期化する場合は呼び出し元も変更すること。
